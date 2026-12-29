/*
 * Optional self-hosted rate server for the Highlight Currency Converter.
 *
 * This is the "scrape once a day and serve it from the edge" version. A
 * Cloudflare cron trigger refreshes the European Central Bank's daily
 * reference rates into KV once per weekday, and the fetch handler serves
 * them as JSON with CORS headers and a long cache lifetime, so Cloudflare's
 * edge does the rest. No financial API account, key, or per-request cost.
 *
 * Response shape matches Frankfurter, which is what the extension expects:
 *   GET /latest?base=CAD&symbols=USD
 *   { "amount": 1, "base": "CAD", "date": "2026-12-28",
 *     "rates": { "USD": 0.7123 } }
 *
 * Deploy notes are in ../README.md. This file is not deployed by anything
 * in this repo; it is ready to deploy when you decide you want it.
 */

const ECB_DAILY_XML =
  "https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml";
const KV_KEY = "ecb-daily-rates";
const MAX_AGE_MS = 26 * 60 * 60 * 1000;

async function refreshRates(env) {
  const response = await fetch(ECB_DAILY_XML, {
    headers: { "User-Agent": "highlight-currency-converter/1.0" }
  });
  if (!response.ok) {
    throw new Error("ECB feed returned HTTP " + response.status);
  }
  const xml = await response.text();
  if (xml.length > 1000000) {
    throw new Error("ECB feed was unexpectedly large");
  }

  const dateMatch = xml.match(/<Cube\s+time=['"](\d{4}-\d{2}-\d{2})['"]/);
  const eurRates = { EUR: 1 };
  const cubePattern =
    /<Cube\s+currency=['"]([A-Z]{3})['"]\s+rate=['"]([0-9.]+)['"]/g;
  let match;
  while ((match = cubePattern.exec(xml)) !== null) {
    const rate = parseFloat(match[2]);
    if (isFinite(rate) && rate > 0) eurRates[match[1]] = rate;
  }

  const required = ["USD", "CAD", "GBP", "JPY"];
  if (!dateMatch || Object.keys(eurRates).length < 25 ||
      !required.every((code) => eurRates[code])) {
    throw new Error("ECB feed did not parse into a usable rate table");
  }

  const record = {
    date: dateMatch[1],
    eurRates: eurRates,
    fetchedAt: new Date().toISOString()
  };
  await env.RATES.put(KV_KEY, JSON.stringify(record));
  return record;
}

// One refresh at a time per isolate, so a stale cache cannot turn
// every public request into an ECB fetch.
let refreshInFlight = null;

async function getRates(env) {
  const stored = await env.RATES.get(KV_KEY, "json");
  if (stored && Date.now() - Date.parse(stored.fetchedAt) < MAX_AGE_MS) {
    return stored;
  }
  try {
    refreshInFlight = refreshInFlight ||
      refreshRates(env).finally(() => { refreshInFlight = null; });
    return await refreshInFlight;
  } catch (error) {
    if (stored) return stored; // Yesterday's rate beats no rate.
    throw error;
  }
}

function jsonResponse(body, status, cacheable) {
  return new Response(JSON.stringify(body), {
    status: status || 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      // Only successful rate responses are cacheable. Errors and health
      // must never be edge-cached.
      "Cache-Control": cacheable
        ? "public, max-age=3600, s-maxage=43200, stale-while-revalidate=86400"
        : "no-store"
    }
  });
}

export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(refreshRates(env));
  },

  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      // 204 is a null-body status; passing a body throws.
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS"
        }
      });
    }
    if (request.method !== "GET") {
      return jsonResponse({ error: "GET only" }, 405);
    }
    if (url.pathname === "/health") {
      const record = await env.RATES.get(KV_KEY, "json");
      return jsonResponse({
        ok: Boolean(record),
        date: record ? record.date : null,
        fetchedAt: record ? record.fetchedAt : null
      });
    }
    if (url.pathname !== "/latest") {
      return jsonResponse({ error: "Use /latest?base=CAD&symbols=USD" }, 404);
    }

    const base = (url.searchParams.get("base") || "EUR").toUpperCase();
    const symbols = (url.searchParams.get("symbols") || "")
      .split(",")
      .map((symbol) => symbol.trim().toUpperCase())
      .filter(Boolean)
      .slice(0, 64);

    const record = await getRates(env);
    if (!record || !record.eurRates || !record.eurRates[base]) {
      return jsonResponse({ error: "Unsupported base currency: " + base }, 422);
    }

    const wanted = symbols.length
      ? symbols
      : Object.keys(record.eurRates).filter((code) => code !== base);
    const rates = {};
    for (const code of wanted) {
      // Skip a retired or unknown symbol instead of failing the
      // whole table; the extension tolerates a missing currency.
      if (!record.eurRates[code]) continue;
      rates[code] = record.eurRates[code] / record.eurRates[base];
    }
    if (!Object.keys(rates).length) {
      return jsonResponse({ error: "No supported symbols" }, 422);
    }

    return jsonResponse({
      amount: 1,
      base: base,
      date: record.date,
      rates: rates
    }, 200, true);
  }
};

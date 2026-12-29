"use strict";

/*
 * Background service worker tests with a stubbed chrome.* surface.
 * The real worker file is loaded in a vm context, so these tests cover
 * the shipped code: menu construction, message validation, rate table
 * validation, cross-rate math, and stale-cache fallback. What they
 * cannot cover is real Chrome behavior (native menus, activeTab
 * injection, the card in a page); that still needs the Chrome harness.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const libSource = fs.readFileSync(path.join(ROOT, "lib.js"), "utf8");
const backgroundSource = fs.readFileSync(
  path.join(ROOT, "background.js"), "utf8");

const RATES = {
  USD: 1.0683, CAD: 1.4995, GBP: 0.83595, AUD: 1.643, NZD: 1.79,
  JPY: 168.2, CHF: 0.941, CNY: 7.72, HKD: 8.31, SGD: 1.435, MXN: 21.5,
  BRL: 6.06, INR: 90.5, KRW: 1470, ZAR: 18.2, SEK: 11.1, NOK: 11.4,
  DKK: 7.46, PLN: 4.31, CZK: 25.1, HUF: 395, ILS: 3.65, TRY: 36.5,
  THB: 36.8, MYR: 4.72, IDR: 16800, PHP: 62.5, ISK: 138, RON: 4.97
};

function frankfurterRows() {
  return Object.entries(RATES).map(([quote, rate]) => ({
    date: "2026-12-28", base: "EUR", quote, rate
  }));
}

function loadBackground(options = {}) {
  const state = {
    sync: { ...(options.sync || {}) },
    local: { ...(options.local || {}) },
    menus: [],
    messageListener: null,
    installedListener: null,
    fetchCalls: [],
    menuUpdates: [],
    menuRefreshes: 0,
    shownListener: null,
    storageListener: null,
    syncGets: 0,
    localGets: 0
  };
  const chrome = {
    storage: {
      onChanged: { addListener: (fn) => { state.storageListener = fn; } },
      sync: {
        get: (defaults) => { state.syncGets += 1; return Promise.resolve({ ...defaults, ...state.sync }); },
        set: (values) => {
          Object.assign(state.sync, values);
          return Promise.resolve();
        }
      },
      local: {
        get: (key) => { state.localGets += 1; return Promise.resolve(
          state.local[key] ? { [key]: state.local[key] } : {}); },
        set: (values) => {
          Object.assign(state.local, values);
          return Promise.resolve();
        }
      }
    },
    contextMenus: {
      removeAll: () => { state.menus = []; return Promise.resolve(); },
      create: (properties, callback) => {
        state.menus.push(properties);
        if (callback) callback();
      },
      onClicked: { addListener: () => {} },
      onShown: { addListener: (fn) => { state.shownListener = fn; } },
      update: (id, properties, callback) => {
        state.menuUpdates.push([id, properties]);
        if (callback) callback();
      },
      refresh: () => { state.menuRefreshes += 1; }
    },
    runtime: {
      id: "test-extension-id",
      lastError: null,
      onInstalled: {
        addListener: (fn) => { state.installedListener = fn; }
      },
      onMessage: {
        addListener: (fn) => { state.messageListener = fn; }
      },
      getURL: (p) => "chrome-extension://test/" + p
    },
    commands: { onCommand: { addListener: () => {} } },
    tabs: Object.assign({
      query: () => Promise.resolve([]),
      get: () => Promise.resolve(null),
      sendMessage: () => Promise.reject(new Error("no tab"))
    }, options.tabs || {}),
    scripting: Object.assign(
      { executeScript: () => Promise.reject(new Error("no tab")) },
      options.scripting || {}),
    windows: { create: () => Promise.resolve({}) },
    action: {},
    i18n: {
      getMessage: () => "",
      getUILanguage: () => "en"
    }
  };
  const fetchStub = options.fetch || ((url) => {
    state.fetchCalls.push(url);
    return Promise.resolve({
      ok: true,
      status: 200,
      text: () => Promise.resolve(JSON.stringify(frankfurterRows()))
    });
  });
  const context = vm.createContext({
    chrome,
    fetch: fetchStub,
    console,
    URLSearchParams,
    URL,
    AbortController,
    setTimeout,
    clearTimeout,
    navigator: { language: "en" },
    importScripts: () => vm.runInContext(libSource, context)
  });
  context.self = context;
  vm.runInContext(backgroundSource, context);
  return { state, context };
}

const POPUP_SENDER = {
  id: "test-extension-id",
  url: "chrome-extension://test/popup.html"
};

function sendMessage(state, message, sender = POPUP_SENDER) {
  return new Promise((resolve) => {
    state.messageListener(message, sender, resolve);
  });
}

async function buildMenusFor(from, to) {
  const { state } = loadBackground({ sync: { from, to } });
  state.installedListener();
  // Menu building is chained on promises; let the microtasks settle.
  for (let i = 0; i < 20; i++) await Promise.resolve();
  return state.menus;
}

test("menu ids are unique for every default pair", async () => {
  const codes = require("../lib.js").CODES;
  for (const from of codes) {
    for (const to of codes) {
      if (from === to) continue;
      const menus = await buildMenusFor(from, to);
      const ids = menus.map((menu) => menu.id);
      assert.equal(new Set(ids).size, ids.length, `${from}->${to}`);
      assert.ok(ids.includes("convert-default"), `${from}->${to}`);
      assert.ok(ids.includes("open-settings"), `${from}->${to}`);
    }
  }
});

test("menu ids are unique when defaults are the same currency", async () => {
  const menus = await buildMenusFor("USD", "USD");
  const ids = menus.map((menu) => menu.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("cross-rate math derives pairs from the EUR table", async () => {
  const { state } = loadBackground();
  const response = await sendMessage(state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, true);
  assert.ok(Math.abs(response.result.rate - RATES.USD / RATES.CAD) < 1e-12);
  assert.equal(response.result.date, "2026-12-28");
  assert.equal(response.result.stale, false);
});

test("same-currency rate is one and needs no fetch", async () => {
  let fetched = false;
  const { state } = loadBackground({
    fetch: () => { fetched = true; return Promise.reject(new Error("x")); }
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "EUR", to: "EUR" });
  assert.equal(response.ok, true);
  assert.equal(response.result.rate, 1);
  assert.equal(fetched, false);
});

test("unknown currencies are rejected with an error", async () => {
  const { state } = loadBackground();
  for (const message of [
    { type: "getRate", from: "XXX", to: "USD" },
    { type: "getRate", from: "USD", to: "BTC" },
    { type: "getRate", from: null, to: "USD" },
    { type: "getRate" }
  ]) {
    const response = await sendMessage(state, message);
    assert.equal(response.ok, false, JSON.stringify(message));
    assert.ok(response.error.length > 0);
  }
});

test("a malformed rate table is rejected, not cached", async () => {
  const { state } = loadBackground({
    fetch: () => Promise.resolve({
      ok: true, status: 200,
      text: () => Promise.resolve(
        JSON.stringify([{ quote: "USD", rate: "lots" }]))
    })
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, false);
  assert.equal(state.local.rateTableV2, undefined);
});

test("stale cache is used when refresh fails", async () => {
  const cached = {
    eurRates: { EUR: 1, ...RATES },
    dates: {},
    date: "2026-12-20",
    source: "test",
    fetchedAt: Date.now() - 48 * 60 * 60 * 1000,
    rateUrl: ""
  };
  const { state } = loadBackground({
    local: { rateTableV2: cached },
    fetch: () => Promise.reject(new Error("offline"))
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, true);
  assert.equal(response.result.stale, true);
  assert.equal(response.result.date, "2026-12-20");
});

test("fresh cache avoids a network request", async () => {
  let fetched = false;
  const cached = {
    eurRates: { EUR: 1, ...RATES },
    dates: {},
    date: "2026-12-28",
    source: "test",
    fetchedAt: Date.now(),
    rateUrl: ""
  };
  const { state } = loadBackground({
    local: { rateTableV2: cached },
    fetch: () => { fetched = true; return Promise.reject(new Error("x")); }
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "EUR", to: "USD" });
  assert.equal(response.ok, true);
  assert.equal(fetched, false);
});

test("setSettings validates currencies and keeps omitted fields", async () => {
  const { state } = loadBackground({
    sync: { from: "CAD", to: "USD", rateUrl: "https://example.com/r" }
  });
  let response = await sendMessage(state,
    { type: "setSettings", from: "EUR", to: "GBP" });
  assert.equal(response.ok, true);
  assert.deepEqual(
    [response.settings.from, response.settings.to,
     response.settings.rateUrl],
    ["EUR", "GBP", "https://example.com/r"]);

  response = await sendMessage(state,
    { type: "setSettings", from: "XXX", to: 42, rateUrl: 7 });
  assert.equal(response.settings.from, "EUR");
  assert.equal(response.settings.to, "GBP");
  assert.equal(response.settings.rateUrl, "https://example.com/r");
});

test("getSettings falls back for corrupt stored values", async () => {
  const { state } = loadBackground({
    sync: { from: "NOPE", to: null, rateUrl: 123 }
  });
  const response = await sendMessage(state, { type: "getSettings" });
  assert.deepEqual(
    [response.settings.from, response.settings.to,
     response.settings.rateUrl],
    ["CAD", "USD", ""]);
});

test("unknown message types are ignored", async () => {
  const { state } = loadBackground();
  assert.equal(
    state.messageListener({ type: "nope" }, POPUP_SENDER, () => {}), false);
  assert.equal(state.messageListener(null, POPUP_SENDER, () => {}), false);
  assert.equal(state.messageListener({}, POPUP_SENDER, () => {}), false);
  // A sender that is not this extension is refused outright.
  assert.equal(state.messageListener(
    { type: "getSettings" }, { id: "someone-else" }, () => {}), false);
});

test("custom rate server URLs are validated", async () => {
  const { state } = loadBackground();
  for (const bad of ["file:///etc/passwd", "data:text/plain,{}",
      "javascript:alert(1)", "https://user:pass@example.com/rates",
      "not a url"]) {
    const response = await sendMessage(state,
      { type: "setSettings", rateUrl: bad });
    assert.equal(response.ok, false, bad);
  }
  const good = await sendMessage(state,
    { type: "setSettings", rateUrl: "https://example.com/rates" });
  assert.equal(good.ok, true);
  assert.equal(good.settings.rateUrl, "https://example.com/rates");
  const cleared = await sendMessage(state,
    { type: "setSettings", rateUrl: "" });
  assert.equal(cleared.ok, true);
  assert.equal(cleared.settings.rateUrl, "");
});

test("oversized rate responses are refused", async () => {
  const { state } = loadBackground({
    fetch: () => Promise.resolve({
      ok: true, status: 200,
      text: () => Promise.resolve("x".repeat(1000001))
    })
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, false);
});

test("a table missing most currencies is rejected", async () => {
  const rows = frankfurterRows().slice(0, 5);
  const { state } = loadBackground({
    fetch: () => Promise.resolve({
      ok: true, status: 200,
      text: () => Promise.resolve(JSON.stringify(rows))
    })
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, false);
});

test("non-date strings from a rate server are not propagated", async () => {
  const rows = frankfurterRows().map((row) => ({
    ...row, date: "<img src=x onerror=alert(1)>"
  }));
  const { state } = loadBackground({
    fetch: () => Promise.resolve({
      ok: true, status: 200,
      text: () => Promise.resolve(JSON.stringify(rows))
    })
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, true);
  assert.equal(response.result.date, null);
});

test("content scripts cannot change the rate server", async () => {
  const { state } = loadBackground();
  const contentSender = {
    id: "test-extension-id",
    url: "https://example.com/page",
    tab: { id: 1 }
  };
  const response = await sendMessage(state,
    { type: "setSettings", rateUrl: "https://evil.example/rates" },
    contentSender);
  assert.equal(response.ok, false);
  const pair = await sendMessage(state,
    { type: "setSettings", from: "EUR", to: "GBP" }, contentSender);
  assert.equal(pair.ok, true);
});

test("a table missing one currency still converts other pairs", async () => {
  // Regression: BGN retired from the ECB list and the all-currencies
  // requirement broke every conversion in 1.4.0.
  const rows = frankfurterRows().filter((row) => row.quote !== "RON");
  const { state } = loadBackground({
    fetch: () => Promise.resolve({
      ok: true, status: 200,
      text: () => Promise.resolve(JSON.stringify(rows))
    })
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, true);
  const missing = await sendMessage(state,
    { type: "getRate", from: "RON", to: "USD" });
  assert.equal(missing.ok, false);
});

test("top menu item names only the target and defaults are forceable", async () => {
  const menus = await buildMenusFor("CAD", "USD");
  const top = menus.find((menu) => menu.id === "convert-default");
  assert.match(top.title, /USD/);
  assert.doesNotMatch(top.title, /CAD/);
  const ids = menus.map((menu) => menu.id);
  assert.ok(ids.includes("from-CAD-USD"), "explicit default from item");
  assert.ok(ids.includes("to-CAD-USD"), "explicit default to item");
});

test("page context menu offers whole-page conversion to the target", async () => {
  const menus = await buildMenusFor("CAD", "EUR");
  const item = menus.find((menu) => menu.id === "convert-page");
  assert.ok(item, "page conversion menu item missing");
  assert.deepEqual(Array.from(item.contexts), ["page"]);
  assert.match(item.title, /EUR/);
  assert.equal(new Set(menus.map((menu) => menu.id)).size, menus.length);
});

test("the conversion card can start whole-page conversion for its tab", async () => {
  const calls = { get: [], sent: [], injected: [] };
  const { state } = loadBackground({
    sync: { from: "CAD", to: "USD" },
    tabs: {
      query: () => { throw new Error("should use the sender tab"); },
      get: (id) => {
        calls.get.push(id);
        return Promise.resolve({ id, url: "https://example.com/" });
      },
      sendMessage: (tabId, message, options) => {
        calls.sent.push([tabId, message.type, options]);
        if (message.type === "annotatePage") {
          return Promise.resolve(
            { ok: true, count: 2, capped: false, top: true });
        }
        return Promise.resolve({ ok: true });
      }
    },
    scripting: {
      executeScript: (options) => {
        calls.injected.push(options);
        return Promise.resolve([{ frameId: 0 }]);
      }
    }
  });
  const contentSender = {
    id: "test-extension-id",
    url: "https://example.com/",
    tab: { id: 7 }
  };
  const response = await sendMessage(state,
    { type: "annotatePage", to: "USD" }, contentSender);
  assert.equal(response.ok, true);
  assert.equal(response.result.count, 2);
  assert.ok(calls.get.length > 0 && calls.get.every((id) => id === 7));
  assert.equal(calls.injected[0].target.tabId, 7);
  assert.equal(calls.injected[0].target.allFrames, true);
  assert.ok(calls.sent.some(([tabId, type]) =>
    tabId === 7 && type === "annotatePage"));
});

test("implausible rates and impossible dates are rejected", async () => {
  const badRate = frankfurterRows().map((row) =>
    row.quote === "USD" ? { ...row, rate: 999999 } : row);
  let loaded = loadBackground({
    fetch: () => Promise.resolve({
      ok: true, status: 200,
      text: () => Promise.resolve(JSON.stringify(badRate))
    })
  });
  let response = await sendMessage(loaded.state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, false);

  const badDate = frankfurterRows().map((row) =>
    ({ ...row, date: "9999-99-99" }));
  loaded = loadBackground({
    fetch: () => Promise.resolve({
      ok: true, status: 200,
      text: () => Promise.resolve(JSON.stringify(badDate))
    })
  });
  response = await sendMessage(loaded.state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, true);
  assert.equal(response.result.date, null);
});

test("corrupt cache shape falls back to a fresh fetch", async () => {
  const { state } = loadBackground({
    local: { rateTableV2: { eurRates: { EUR: 1, ...RATES },
      date: "2026-12-28", fetchedAt: Date.now(), rateUrl: "" } }
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, true);
  assert.equal(response.result.stale, false);
});

test("custom table missing the pair falls back to Frankfurter", async () => {
  const customRates = { ...RATES };
  delete customRates.CAD;
  const { state } = loadBackground({
    sync: { rateUrl: "https://example.com/rates?base=CAD" },
    fetch: (url) => {
      state.fetchCalls.push(url);
      const body = new URL(url).hostname === "example.com"
        ? JSON.stringify({ base: "EUR", date: "2026-12-28",
            rates: customRates })
        : JSON.stringify(frankfurterRows());
      return Promise.resolve({
        ok: true, status: 200, text: () => Promise.resolve(body)
      });
    }
  });
  const response = await sendMessage(state,
    { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(response.ok, true);
  assert.equal(response.result.source, "frankfurter");
  assert.ok(state.fetchCalls[0].includes("base=EUR"),
    "custom URL base is forced to EUR");
});

test("content script senders do not receive the rate server URL", async () => {
  const { state } = loadBackground({
    sync: { rateUrl: "https://example.com/rates?token=secret" }
  });
  const response = await sendMessage(state, { type: "getSettings" },
    { id: "test-extension-id", url: "https://example.com/",
      tab: { id: 1 } });
  assert.equal(response.settings.rateUrl, "");
});

test("repeated rate lookups reuse in-memory settings and table", async () => {
  const { state } = loadBackground();
  await sendMessage(state, { type: "getRate", from: "CAD", to: "USD" });
  await sendMessage(state, { type: "getRate", from: "EUR", to: "GBP" });
  await sendMessage(state, { type: "getSettings" });
  assert.equal(state.syncGets, 1);
  assert.equal(state.localGets, 1);
  assert.equal(state.fetchCalls.length, 1);
});

test("external storage changes invalidate in-memory caches", async () => {
  const { state } = loadBackground();
  await sendMessage(state, { type: "getRate", from: "CAD", to: "USD" });
  state.sync.from = "EUR";
  state.storageListener(
    { from: { oldValue: "CAD", newValue: "EUR" } }, "sync");
  const settings = await sendMessage(state, { type: "getSettings" });
  assert.equal(settings.settings.from, "EUR");
  assert.equal(state.syncGets, 2);
  state.storageListener(
    { rateTableV2: { oldValue: state.local.rateTableV2,
      newValue: undefined } }, "local");
  delete state.local.rateTableV2;
  await sendMessage(state, { type: "getRate", from: "CAD", to: "USD" });
  assert.equal(state.localGets, 2);
});

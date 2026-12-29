// Whole-page annotate-beside checks against the repo manual test page.
// Usage: xvfb-run -a -s "-screen 0 1400x1000x24" node tests/browser/annotate-page.mjs
// Needs Chrome for Testing (CHROME_BIN), puppeteer-core, and python-xlib
// for real X11 input, which is what grants activeTab like a user would.
import puppeteer from "puppeteer-core";
import http from "node:http";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const HERE = path.dirname(new URL(import.meta.url).pathname);
const EXT = path.join(HERE, "..", "..");
const CHROME = process.env.CHROME_BIN || path.join(os.homedir(),
  ".cache/ms-playwright/chromium-1248/chrome-linux64/chrome");
const OUT = process.env.HCC_OUT || os.tmpdir();
const testPage = fs.readFileSync(path.join(EXT, "docs/manual-test.html"), "utf8");
const RATE_TABLE = {
  USD: 1.0683, CAD: 1.4995, GBP: 0.83595, AUD: 1.643, NZD: 1.79,
  JPY: 168.2, CHF: 0.941, CNY: 7.72, HKD: 8.31, SGD: 1.435, MXN: 21.5,
  BRL: 6.06, INR: 90.5, KRW: 1470, ZAR: 18.2, SEK: 11.1, NOK: 11.4,
  DKK: 7.46, PLN: 4.31, CZK: 25.1, HUF: 395, ILS: 3.65, TRY: 36.5,
  THB: 36.8, MYR: 4.72, IDR: 16800, PHP: 62.5, ISK: 138, RON: 4.97
};
const server = http.createServer((req, res) => {
  if (req.url.startsWith("/rates")) {
    res.writeHead(200, { "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*" });
    res.end(JSON.stringify({ base: "EUR", date: new Date().toISOString().slice(0, 10),
      rates: RATE_TABLE }));
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(testPage);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = `http://127.0.0.1:${server.address().port}/`;
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: false,
  userDataDir: fs.mkdtempSync(path.join(os.tmpdir(), "hcc-annotate-")),
  args: [`--disable-extensions-except=${EXT}`, `--load-extension=${EXT}`,
    "--no-sandbox", "--window-size=1280,1000", "--no-first-run",
    "--disable-dev-shm-usage"]
});
const PY = process.env.HCC_PYTHON || "python3";
const XINPUT = path.join(HERE, "xinput.py");
function xinput(...args) {
  execFileSync(PY, [XINPUT, ...args], { stdio: ["ignore", "ignore", "ignore"] });
}
let failed = false;
function check(name, fn) {
  try { const d = fn(); console.log("PASS", name, d ? "- " + d : ""); }
  catch (e) { failed = true; console.log("FAIL", name, "-", e.message); }
}
try {
  const swTarget = await browser.waitForTarget(
    (t) => t.type() === "service_worker" && t.url().includes("background.js"),
    { timeout: 15000 });
  const worker = await swTarget.worker();
  await worker.evaluate((rateUrl) =>
    chrome.storage.sync.set({ rateUrl, from: "CAD", to: "USD" }),
    url + "rates");
  const page = await browser.newPage();
  await page.setViewport({ width: 1180, height: 950 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url, { waitUntil: "networkidle0" });
  await page.bringToFront();
  const originalText = await page.evaluate(() => document.body.innerText);

  // Grant activeTab the way a user does: highlight a price and press
  // the shortcut, then dismiss the card.
  await page.evaluate(() => {
    const el = document.getElementById("adjacent");
    el.scrollIntoView({ block: "center" });
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(range);
    document.body.focus();
  });
  await new Promise((r) => setTimeout(r, 300));
  xinput("key", "ctrl+shift+y");
  await page.waitForFunction(() =>
    document.querySelector('[id^="highlight-currency-converter-host"]'),
    { timeout: 10000 });
  await new Promise((r) => setTimeout(r, 700));
  xinput("key", "Escape");
  await new Promise((r) => setTimeout(r, 300));
  await page.evaluate(() => window.scrollTo(0, 0));

  // Real popup if Chrome exposes it; otherwise drive the same
  // background entry point the popup message calls.
  let popupUsed = false;
  try {
    await worker.evaluate(() => chrome.action.openPopup());
    const popupTarget = await browser.waitForTarget(
      (t) => t.type() === "page" && t.url().endsWith("/popup.html"),
      { timeout: 5000 });
    const cdp = await popupTarget.createCDPSession();
    await cdp.send("Runtime.enable");
    await new Promise((r) => setTimeout(r, 800));
    const { result, exceptionDetails } = await cdp.send(
      "Runtime.evaluate", {
        expression: `(() => { const b = document.getElementById("convert-page"); const label = b && b.textContent; if (b) b.click(); return label; })()`,
        returnByValue: true });
    if (exceptionDetails) throw new Error(exceptionDetails.text);
    console.log("popup button:", result.value);
    if (!result.value) throw new Error("popup button not found");
    popupUsed = true;
  } catch (e) {
    console.log("real popup unavailable, using background entry:", e.message);
    const result = await worker.evaluate(() => annotateActiveTab("USD"));
    console.log("annotateActiveTab:", JSON.stringify(result));
  }
  await page.waitForFunction(() =>
    document.querySelectorAll("[data-hcc-chip]").length > 10,
    { timeout: 10000 });
  await new Promise((r) => setTimeout(r, 600));
  console.log("popup click exercised:", popupUsed);
  assert.ok(popupUsed, "real popup click was not exercised");

  const data = await page.evaluate(() => {
    const chipsIn = (id) => {
      const el = document.getElementById(id);
      return el ? [...el.querySelectorAll("[data-hcc-chip]")]
        .map((c) => c.textContent) : null;
    };
    return {
      total: document.querySelectorAll("[data-hcc-chip]").length,
      all: [...document.querySelectorAll("[data-hcc-chip]")]
        .map((c) => c.textContent),
      split: chipsIn("split-price"),
      splitTotal: chipsIn("split-total"),
      bare: chipsIn("bare-dollar"),
      target: chipsIn("already-target"),
      skipped: chipsIn("skipped"),
      range: chipsIn("range"),
      negative: chipsIn("negative"),
      long: chipsIn("long"),
      lower: chipsIn("cad-lower"),
      feet: chipsIn("feet"),
      bar: Boolean(document.querySelector("[data-hcc-bar]"))
    };
  });
  console.log(JSON.stringify(data, null, 1));
  check("chips carry symbol and code unit", () => {
    assert.ok(data.total >= 18, "only " + data.total + " chips");
    for (const chip of data.all) assert.match(chip, /USD$/);
    return data.total + " chips";
  });
  check("split booking price converts as one amount", () => {
    assert.deepEqual(data.split, ["\u2248 $167.13 USD"]);
    assert.ok(data.splitTotal.length >= 2, JSON.stringify(data.splitTotal));
  });
  check("bare, target, lowercase, feet skipped", () => {
    assert.deepEqual(data.bare, []);
    assert.deepEqual(data.target, []);
    assert.deepEqual(data.lower, []);
    assert.deepEqual(data.feet, []);
  });
  check("inputs/editable/hidden/code skipped", () =>
    assert.deepEqual(data.skipped, []));
  check("range both ends, negative, long power notation", () => {
    assert.equal(data.range.length, 2);
    assert.match(data.negative[0], /^-?\u2248 -?\$/);
    assert.match(data.long[0], /\u00d710\^\d+ USD$/);
    return data.long[0];
  });
  check("floating bar present", () => assert.ok(data.bar));

  const frame = (await (await page.$("iframe")).contentFrame());
  const frameChips = await frame.evaluate(() =>
    [...document.querySelectorAll("[data-hcc-chip]")]
      .map((c) => c.textContent));
  check("iframe prices annotated", () => {
    assert.equal(frameChips.length, 2, JSON.stringify(frameChips));
    return frameChips.join(", ");
  });

  await page.evaluate(() =>
    document.getElementById("booking").scrollIntoView());
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: path.join(OUT,
    "currency-converter-annotate-page.png") });

  // Dynamic content gets chips via the observer.
  await page.evaluate(() =>
    document.getElementById("add-listing").click());
  await page.waitForFunction(() => {
    const el = document.getElementById("dynamic-1");
    return el && el.querySelectorAll("[data-hcc-chip]").length === 1;
  }, { timeout: 5000 });
  check("dynamic listing annotated", () => {});

  // Turn off from the floating bar (closed shadow: click its button
  // area at the bar's right edge).
  const barBox = await page.evaluate(() => {
    const r = document.querySelector("[data-hcc-bar]")
      .getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
  await page.mouse.click(barBox.x + barBox.width - 42,
    barBox.y + barBox.height / 2);
  await page.waitForFunction(() =>
    document.querySelectorAll("[data-hcc-chip]").length === 0 &&
    !document.querySelector("[data-hcc-bar]"), { timeout: 5000 });
  const frameAfter = await frame.evaluate(() =>
    document.querySelectorAll("[data-hcc-chip]").length);
  check("turn off clears all frames", () => assert.equal(frameAfter, 0));
  const restored = await page.evaluate(() => document.body.innerText);
  check("page text restored exactly", () => {
    const expected = originalText.replace(
      "Add a listing", "Add a listing\nNew listing 1: CA$710 total, bare $50 skipped");
    assert.equal(restored.replace(/\s+/g, " ").trim(),
      expected.replace(/\s+/g, " ").trim());
  });

  // The conversion card also offers the whole-page action, using the
  // card's current target currency. Open the card from a selection,
  // click its closed-shadow button through chrome.dom, and verify the
  // page annotates and the card closes.
  await page.evaluate(() => {
    const el = document.getElementById("adjacent");
    el.scrollIntoView({ block: "center" });
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges(); sel.addRange(range);
    document.body.focus();
  });
  await new Promise((r) => setTimeout(r, 300));
  xinput("key", "ctrl+shift+y");
  await page.waitForFunction(() =>
    document.querySelector('[id^="highlight-currency-converter-host"]'),
    { timeout: 10000 });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.join(OUT,
    "currency-converter-card-page-action.png") });
  const cardAction = await worker.evaluate(async () => {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    const results = await chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: () => {
        const host = document.querySelector(
          '[id^="highlight-currency-converter-host"]');
        if (!host) return null;
        const root = chrome.dom.openOrClosedShadowRoot(host);
        const button = root &&
          root.querySelector('[data-action="convert-page"]');
        const card = root && root.querySelector(".card");
        if (!button || !card) return null;
        const rect = button.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();
        const data = {
          label: button.textContent,
          fits: rect.left >= cardRect.left - 0.5 &&
            rect.right <= cardRect.right + 0.5 &&
            rect.bottom <= cardRect.bottom + 0.5,
          clipped: button.scrollWidth > button.clientWidth + 1
        };
        button.click();
        return data;
      }
    });
    return results[0] && results[0].result;
  });
  check("card offers convert-all action with target and no clipping", () => {
    assert.match(cardAction && cardAction.label || "", /USD/);
    assert.equal(cardAction && cardAction.fits, true, "button outside card");
    assert.equal(cardAction && cardAction.clipped, false, "label clipped");
  });
  await page.waitForFunction(() =>
    document.querySelectorAll("[data-hcc-chip]").length > 10,
    { timeout: 10000 });
  await page.waitForFunction(() =>
    !document.querySelector('[id^="highlight-currency-converter-host"]'),
    { timeout: 5000 });
  check("card convert-all annotates page and closes card", () => {});
  const cardBarBox = await page.evaluate(() => {
    const r = document.querySelector("[data-hcc-bar]")
      .getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  });
  await page.mouse.click(cardBarBox.x + cardBarBox.width - 42,
    cardBarBox.y + cardBarBox.height / 2);
  await page.waitForFunction(() =>
    document.querySelectorAll("[data-hcc-chip]").length === 0 &&
    !document.querySelector("[data-hcc-bar]"), { timeout: 5000 });
  const restoredAgain = await page.evaluate(() => document.body.innerText);
  check("turn off after card conversion restores page text", () => {
    assert.equal(restoredAgain.replace(/\s+/g, " ").trim(),
      restored.replace(/\s+/g, " ").trim());
  });
  check("no page errors", () => assert.deepEqual(errors, []));
} finally {
  await browser.close();
  server.close();
}
if (failed) process.exit(1);
console.log("All annotate-page checks passed.");

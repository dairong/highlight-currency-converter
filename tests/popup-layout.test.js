"use strict";

/*
 * Static guards for the popup layout bug David hit in 1.4.1: in a narrow
 * or zoomed popup the From/To dropdowns clipped the currency code to
 * blank and "Enter an amount" broke mid-word. The real rendering checks
 * live in the Chrome harness (popup-layout.mjs in the extension-test
 * tools), which renders popup.html at 340/300/260/220px and at zoom
 * modeled as 227px and 170px layout viewports. These tests keep the CSS
 * properties that fix depends on from being removed unnoticed in CI,
 * where no browser is available.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const css = fs.readFileSync(path.join(ROOT, "popup.css"), "utf8");
const html = fs.readFileSync(path.join(ROOT, "popup.html"), "utf8");

test("popup has no viewport meta tag", () => {
  assert.doesNotMatch(html, /name="viewport"/);
});

test("pair grid columns can shrink below content size", () => {
  assert.match(css, /grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(css, /\.field\s*\{\s*display:\s*block;\s*min-width:\s*0;/);
});

test("selects use a small custom chevron and tight padding", () => {
  assert.match(css, /select\s*\{[^}]*appearance:\s*none;/s);
  assert.match(css, /select\s*\{[^}]*padding-inline:\s*4px 16px;/s);
  assert.match(css, /select\s*\{[^}]*text-align:\s*center;/s);
  assert.match(css, /html\[dir="rtl"\] select/);
});

test("converted text never breaks mid-word", () => {
  const converted = css.match(/\.converted\s*\{([^}]*)\}/s)[1];
  assert.match(converted, /overflow-wrap:\s*normal;/);
  assert.match(converted, /word-break:\s*normal;/);
  assert.doesNotMatch(css, /\.converted[^{]*\{[^}]*break-word/s);
});

test("body declares a fixed comfortable width with no viewport cap", () => {
  // Chrome sizes the popup window to the body. A viewport max-width
  // cap collapsed a zoomed popup into a thin column (David, 1.4.2).
  const body = css.match(/body\s*\{([^}]*)\}/s)[1];
  assert.match(body, /width:\s*390px;/);
  assert.doesNotMatch(body, /max-width/);
  assert.doesNotMatch(css, /100vw/);
});

test("footer items do not wrap internally", () => {
  assert.match(css, /footer > \* \{ white-space: nowrap; \}/);
});

test("settings can open Chrome shortcut settings with a copy fallback", () => {
  const js = fs.readFileSync(path.join(ROOT, "popup.js"), "utf8");
  assert.match(html, /id="change-shortcut"/);
  assert.match(html, /data-i18n="changeShortcut"/);
  assert.match(html, /id="shortcut-value"/);
  assert.match(js, /chrome\.tabs\.create\(\{\s*url:\s*"chrome:\/\/extensions\/shortcuts"/s);
  assert.match(js, /navigator\.clipboard\.writeText\("chrome:\/\/extensions\/shortcuts"\)/);
  assert.match(js, /shortcutAddressCopied/);
  assert.match(js, /shortcutOpenFailed/);
});

test("popup re-reads the assigned shortcut when it regains focus", () => {
  const js = fs.readFileSync(path.join(ROOT, "popup.js"), "utf8");
  assert.match(js, /function refreshShortcut\(\)/);
  assert.match(js, /chrome\.commands\.getAll/);
  assert.match(js, /window\.addEventListener\("focus", refreshShortcut\)/);
  assert.match(js, /document\.addEventListener\("visibilitychange"/);
  assert.match(js, /window\.addEventListener\("pageshow", refreshShortcut\)/);
  assert.match(js, /shortcutNoteUnassigned/);
  assert.match(html, /id="shortcut-status"/);
});

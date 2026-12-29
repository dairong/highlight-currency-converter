"use strict";

/*
 * The manual test page is part of automated coverage too: this test
 * pins its structure (split prices, iframe, skipped cases, dynamic
 * content, pass criteria) so the page the Chrome harness drives
 * cannot silently lose a case, and checks the scanner against the
 * page's own marked prices.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const lib = require("../lib.js");

const page = fs.readFileSync(
  path.join(__dirname, "..", "docs", "manual-test.html"), "utf8");

test("manual test page covers the required cases", () => {
  for (const id of ["split-price", "split-total", "bare-dollar",
      "already-target", "markers", "iframe-section", "skipped",
      "dynamic", "criteria", "add-listing"]) {
    assert.ok(page.includes(`id="${id}"`), id);
  }
  assert.match(page, /<iframe[^>]+srcdoc=/);
  assert.match(page, /contenteditable/);
  assert.match(page, /aria-hidden="true"/);
  assert.match(page, /manual testing/i);
  assert.match(page, /Allow access to file URLs/);
});

test("scanner finds the manual page's marked prices, skips bare ones", () => {
  const text = page.replace(/<[^>]+>/g, " ");
  const codes = lib.scanPrices(text).map((price) => price.code);
  for (const code of ["CAD", "EUR", "GBP", "JPY", "CNY", "AUD",
      "INR", "CHF", "HUF"]) {
    assert.ok(codes.includes(code), code);
  }
  // The bare dollar examples must not scan as USD. The two USD
  // markers are the already-in-target example and the chip example
  // in the pass criteria, which the browser scan skips as code.
  assert.equal(codes.filter((code) => code === "USD").length, 2);
});

test("README points manual testers at the test page", () => {
  const readme = fs.readFileSync(
    path.join(__dirname, "..", "README.md"), "utf8");
  assert.match(readme, /docs\/manual-test\.html/);
  assert.match(readme, /manual testing/i);
});

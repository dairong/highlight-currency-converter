"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const lib = require("../lib.js");

test("parses North American prices", () => {
  assert.equal(lib.parseAmount("$1,234.56"), 1234.56);
  assert.equal(lib.parseAmount("CAD 840"), 840);
  assert.equal(lib.parseAmount("Total: 2,499.00"), 2499);
  assert.equal(lib.parseAmount("89.99 per night"), 89.99);
});

test("parses European formats", () => {
  assert.equal(lib.parseAmount("1.234,56 \u20ac"), 1234.56);
  assert.equal(lib.parseAmount("1 234,56 \u20ac"), 1234.56);
  assert.equal(lib.parseAmount("12,34"), 12.34);
});

test("a comma with three digits is a thousands separator", () => {
  assert.equal(lib.parseAmount("1,234"), 1234);
  assert.equal(lib.parseAmount("12,345,678"), 12345678);
});

test("converts every amount in a highlighted block, de-duplicated", () => {
  assert.deepEqual(
    lib.parseAmounts("$120 per night, $840 total, taxes $96.40"),
    [120, 840, 96.4]
  );
  assert.deepEqual(lib.parseAmounts("$450 $450"), [450]);
});

test("returns nothing when there is no number", () => {
  assert.deepEqual(lib.parseAmounts("Free cancellation"), []);
  assert.equal(lib.parseAmount(""), null);
  assert.equal(lib.parseAmount(null), null);
});

test("detects explicit currencies", () => {
  assert.equal(lib.detectCurrency("C$450"), "CAD");
  assert.equal(lib.detectCurrency("450 CAD"), "CAD");
  assert.equal(lib.detectCurrency("\u20ac525.30"), "EUR");
  assert.equal(lib.detectCurrency("\u00a3120"), "GBP");
  assert.equal(lib.detectCurrency("US$99"), "USD");
  assert.equal(lib.detectCurrency("450 Canadian dollars"), "CAD");
});

test("a bare dollar sign stays ambiguous so the default decides", () => {
  assert.equal(lib.detectCurrency("$450"), null);
  assert.equal(lib.detectCurrency("450"), null);
});

test("formats money with the currency made clear", () => {
  assert.match(lib.formatMoney(1234.5, "USD"), /1,234\.50/);
  assert.equal(lib.formatMoney(1234.5, "CAD"), "C$1,234.50");
  assert.equal(lib.formatMoney(1234.5, "USD"), "$1,234.50");
  assert.equal(lib.formatMoney(15000, "JPY").includes("."), false);
});

test("ordinary words do not become currency codes", () => {
  assert.equal(lib.detectCurrency("try 450"), null);
  assert.equal(lib.detectCurrency("450 TRY"), "TRY");
  assert.equal(lib.detectCurrency("450 cad"), null);
});

test("empty and malformed selections yield nothing", () => {
  assert.deepEqual(lib.parseAmounts(""), []);
  assert.deepEqual(lib.parseAmounts("   "), []);
  assert.deepEqual(lib.parseAmounts(undefined), []);
  assert.deepEqual(lib.parseAmounts(42), []);
  assert.equal(lib.parseAmount("no digits here"), null);
  assert.equal(lib.detectCurrency(""), null);
  assert.equal(lib.detectCurrency(null), null);
});

test("zero and absurd amounts are skipped", () => {
  assert.deepEqual(lib.parseAmounts("$0"), []);
  assert.deepEqual(lib.parseAmounts("0.00 total"), []);
  assert.deepEqual(lib.parseAmounts("9999999999999"), []);
  assert.deepEqual(lib.parseAmounts("$5 and 9999999999999"), [5]);
});

test("negative amounts keep their sign", () => {
  assert.equal(lib.parseAmount("-$25.50 refund"), -25.5);
  assert.equal(lib.parseAmount("−25.50"), -25.5);
});

test("at most eight amounts are converted", () => {
  const text = "1 2 3 4 5 6 7 8 9 10";
  assert.deepEqual(lib.parseAmounts(text), [1, 2, 3, 4, 5, 6, 7, 8]);
});

test("mixed currency markers resolve to the first explicit one", () => {
  assert.equal(lib.detectCurrency("€100 or $120"), "EUR");
  assert.equal(lib.detectCurrency("450 CAD, about 330 USD"), "CAD");
  assert.deepEqual(lib.parseAmounts("€100 or $120"), [100, 120]);
});

test("more explicit symbols and words are detected", () => {
  assert.equal(lib.detectCurrency("A$80"), "AUD");
  assert.equal(lib.detectCurrency("NZ$80"), "NZD");
  assert.equal(lib.detectCurrency("HK$80"), "HKD");
  assert.equal(lib.detectCurrency("R$80"), "BRL");
  assert.equal(lib.detectCurrency("¥15000"), "JPY");
  assert.equal(lib.detectCurrency("\uFFE540,950"), "JPY");
  assert.equal(lib.detectCurrency("JP¥40950"), "JPY");
  assert.equal(lib.detectCurrency("CN¥100"), "CNY");
  assert.equal(lib.detectCurrency("RMB 100"), "CNY");
  assert.equal(lib.detectCurrency("₹500"), "INR");
  assert.equal(lib.detectCurrency("100 Swiss francs"), "CHF");
  assert.equal(lib.detectCurrency("100 euros"), "EUR");
  assert.equal(lib.detectCurrency("100 pounds sterling"), "GBP");
});

test("grouped and apostrophe formats parse", () => {
  assert.equal(lib.parseAmount("1.234.567"), 1234567);
  assert.equal(lib.parseAmount("1'234.56"), 1234.56);
  assert.equal(lib.parseAmount("1 234,56"), 1234.56);
});

test("formatting distinguishes dollar currencies", () => {
  assert.match(lib.formatMoney(10, "AUD"), /A\$/);
  assert.match(lib.formatMoney(10, "NZD"), /NZ\$/);
  assert.match(lib.formatMoney(10, "MXN"), /MX\$/);
  assert.match(lib.formatMoney(10, "EUR"), /€|EUR/);
  assert.equal(typeof lib.formatRate(0.712437), "string");
  assert.ok(lib.formatRate(0.712437).length > 0);
});

test("currency names resolve for every supported code", () => {
  for (const code of lib.CODES) {
    assert.ok(lib.currencyName(code).length > 0, code);
  }
  assert.equal(lib.CODES.length, 30);
});

test("localized string helper falls back to English", () => {
  assert.equal(lib.t("copy", [], "Copy"), "Copy");
  assert.equal(lib.t("menuConvert", ["CAD", "USD"], "Convert $1 → $2"),
    "Convert CAD → USD");
  assert.ok(["ltr", "rtl"].includes(lib.bidiDir()));
});

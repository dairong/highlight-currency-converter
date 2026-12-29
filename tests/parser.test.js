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

test("very long amounts use power notation, copy keeps full value", () => {
  // Normal amounts are unchanged.
  assert.equal(lib.formatMoney(99999999999, "USD"), "$99,999,999,999.00");
  // At and above 10^11 the display switches to three significant
  // digits in power notation so it can never overflow the card.
  assert.equal(lib.formatMoney(123456789012, "USD"), "$1.23×10^11");
  assert.equal(lib.formatMoney(-9876543210987, "EUR"), "-€9.88×10^12");
  assert.ok(lib.formatMoney(1.5e15, "JPY").length <= 14);
  // Copy asks for the full precise value.
  assert.equal(
    lib.formatMoney(123456789012, "USD", true), "$123,456,789,012.00");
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

test("zero converts and absurd amounts are skipped", () => {
  assert.deepEqual(lib.parseAmounts("$0"), [0]);
  assert.deepEqual(lib.parseAmounts("0.00 total"), [0]);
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

test("adjacent currency markers touch a bare number selection", () => {
  const adj = lib.detectAdjacentCurrency;
  assert.deepEqual(adj("¥", ""), { code: "JPY", side: "before", length: 1 });
  assert.deepEqual(adj("", " JPY"), { code: "JPY", side: "after", length: 4 });
  assert.equal(adj("€", "").code, "EUR");
  assert.equal(adj("", " EUR").code, "EUR");
  assert.equal(adj("C$", "").code, "CAD");
  assert.equal(adj("", " CAD").code, "CAD");
  assert.equal(adj("CN¥", "").code, "CNY");
  assert.equal(adj("", " RMB").code, "CNY");
  assert.equal(adj("", " yen").code, "JPY");
  assert.equal(adj("", " Canadian dollars").code, "CAD");
});

test("adjacent markers allow spaces on both sides", () => {
  const adj = lib.detectAdjacentCurrency;
  assert.deepEqual(adj("¥ ", ""), { code: "JPY", side: "before", length: 2 });
  assert.deepEqual(adj("", " ¥"), { code: "JPY", side: "after", length: 2 });
  assert.equal(adj("JPY ", "").code, "JPY");
  assert.equal(adj("", " JPY").code, "JPY");
  assert.equal(adj("€ ", "").code, "EUR");
  assert.equal(adj("", " €").code, "EUR");
  // Non-breaking and narrow no-break spaces count as space.
  assert.equal(adj("¥\u00a0", "").code, "JPY");
  assert.equal(adj("", "\u202f¥").code, "JPY");
  assert.equal(adj("Price: €\u2009", "").code, "EUR");
});

test("adjacent detection does not jump across words or prices", () => {
  const adj = lib.detectAdjacentCurrency;
  // Bare dollar stays ambiguous.
  assert.equal(adj("$", ""), null);
  assert.equal(adj("", " $"), null);
  // Currency mentioned elsewhere in the paragraph.
  assert.equal(adj("Total in EUR: ", ""), null);
  assert.equal(adj("Prices in yen. Total ", ""), null);
  assert.equal(adj("", " (JPY)"), null);
  // Neighboring prices own their markers.
  assert.equal(adj("100 EUR ", ""), null);
  assert.equal(adj("", " ¥22,750"), null);
  // Dates and lowercase codes are not markers.
  assert.equal(adj("Dec 29, ", ""), null);
  assert.equal(adj("", " cad"), null);
  // A marker after a comma belongs to what follows.
  assert.equal(adj("", ", JPY"), null);
});

test("localized string helper falls back to English", () => {
  assert.equal(lib.t("copy", [], "Copy"), "Copy");
  assert.equal(lib.t("menuConvert", ["CAD", "USD"], "Convert $1 → $2"),
    "Convert CAD → USD");
  assert.ok(["ltr", "rtl"].includes(lib.bidiDir()));
});

test("indian grouping, long decimals, and signed prefixes parse", () => {
  assert.equal(lib.parseAmount("\u20b91,00,000"), 100000);
  assert.equal(lib.parseAmount("1,23,456"), 123456);
  assert.equal(lib.parseAmount("0.12345"), 0.12345);
  assert.equal(lib.parseAmount("-C$25"), -25);
  assert.equal(lib.parseAmount("-\u20ac25.50"), -25.5);
});

test("earliest explicit marker wins and glued codes detect", () => {
  assert.equal(lib.detectCurrency("\u20ac100 or 120 USD"), "EUR");
  assert.equal(lib.detectCurrency("\u00a3100 or \u20ac120"), "GBP");
  assert.equal(lib.detectCurrency("450CAD"), "CAD");
  assert.equal(lib.detectCurrency("CAD450"), "CAD");
  assert.equal(lib.detectCurrency("MX$100"), "MXN");
  assert.equal(lib.detectCurrency("xCAD 450"), null);
});

test("adjacent detection rejects feet and spaced neighbor prices", () => {
  const adj = lib.detectAdjacentCurrency;
  assert.equal(adj("", " ft tall"), null);
  assert.equal(adj("", " Ft").code, "HUF");
  assert.equal(adj("", " \u00a5 22,750"), null);
  assert.equal(adj("", " JPY 22750"), null);
  assert.equal(adj("100, EUR ", ""), null);
  assert.equal(adj("\u00e9EUR ", ""), null);
  assert.equal(adj("", " EUR\u00e9"), null);
});

test("duplicate-heavy selections stop scanning after bounded matches", () => {
  const text = "$120 ".repeat(5000) + "$999";
  assert.deepEqual(lib.parseAmounts(text), [120]);
});

test("page scan finds explicit prices with spans, skips bare amounts", () => {
  const text = "Room CA$234.59, total 840 CAD, bare $99, rating 4.8, " +
    "yen \u00a540,950 and 20,000 JPY, euro 1.234,56 \u20ac, code 450 cad";
  const found = lib.scanPrices(text);
  assert.deepEqual(found.map((p) => [p.amount, p.code]), [
    [234.59, "CAD"], [840, "CAD"], [40950, "JPY"], [20000, "JPY"],
    [1234.56, "EUR"]
  ]);
  for (const p of found) {
    assert.equal(text.slice(p.index, p.index + p.length), p.text);
  }
});

test("page scan keeps duplicates and rejects neighboring markers", () => {
  assert.equal(lib.scanPrices("CA$100 CA$100").length, 2);
  assert.deepEqual(lib.scanPrices("100 EUR 200"), [
    { amount: 100, code: "EUR", index: 0, length: 7, text: "100 EUR" }
  ]);
  assert.deepEqual(lib.scanPrices("6 ft tall, 2026-12-29, 50% off"), []);
  assert.equal(lib.scanPrices("450CAD")[0].code, "CAD");
  assert.equal(lib.scanPrices("CN\u00a5100")[0].code, "CNY");
});

test("annotation always includes an unambiguous unit", () => {
  assert.equal(lib.formatAnnotation(166, "USD"), "\u2248 $166.00 USD");
  assert.equal(lib.formatAnnotation(152.59, "EUR"), "\u2248 \u20ac152.59 EUR");
  assert.match(lib.formatAnnotation(1234.5, "CAD"), /CAD$/);
});

test("page scan rejects ranges-as-negative, merges, and truncations", () => {
  assert.deepEqual(
    lib.scanPrices("C$120 - C$840").map((p) => p.amount), [120, 840]);
  assert.deepEqual(
    lib.scanPrices("\u20ac100 200 items").map((p) => p.amount), [100]);
  assert.deepEqual(lib.scanPrices("180 pounds"), []);
  assert.equal(lib.scanPrices("100 pounds sterling")[0].code, "GBP");
  assert.deepEqual(lib.scanPrices("I will TRY 5 times"), []);
  assert.deepEqual(lib.scanPrices("\u20ac1.2bn"), []);
  assert.deepEqual(lib.scanPrices("USD/JPY 150.25"), []);
  assert.equal(lib.scanPrices("-C$25")[0].amount, -25);
});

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

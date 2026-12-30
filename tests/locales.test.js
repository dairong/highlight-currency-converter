"use strict";

/*
 * Locale file validation: every shipped locale parses, carries exactly
 * the English key set, keeps the same placeholders, and has a prepared
 * store listing. This catches the failures Chrome would otherwise only
 * surface at install or review time.
 */

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const LOCALES = ("ar am bg bn ca cs da de el en en_GB en_US es es_419 et " +
  "fa fi fil fr gu he hi hr hu id it ja kn ko lt lv ml mr ms nl no pl " +
  "pt_BR pt_PT ro ru sk sl sr sv sw ta te th tr uk vi zh_CN zh_TW")
  .split(" ");

function readMessages(locale) {
  const file = path.join(ROOT, "_locales", locale, "messages.json");
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

const english = readMessages("en");
const englishKeys = Object.keys(english).sort();

function placeholderTokens(text) {
  return (text.match(/\$[A-Z]+\$/g) || []).sort();
}

test("all 54 locales are present and no extras ship", () => {
  const shipped = fs.readdirSync(path.join(ROOT, "_locales")).sort();
  assert.deepEqual(shipped, [...LOCALES].sort());
});

test("every locale has exactly the English keys, all non-empty", () => {
  for (const locale of LOCALES) {
    const messages = readMessages(locale);
    assert.deepEqual(Object.keys(messages).sort(), englishKeys, locale);
    for (const [key, entry] of Object.entries(messages)) {
      assert.equal(typeof entry.message, "string", `${locale}/${key}`);
      assert.ok(entry.message.trim().length > 0, `${locale}/${key}`);
    }
  }
});

test("placeholders match English in every locale", () => {
  for (const locale of LOCALES) {
    const messages = readMessages(locale);
    for (const key of englishKeys) {
      assert.deepEqual(
        placeholderTokens(messages[key].message),
        placeholderTokens(english[key].message),
        `${locale}/${key}`);
      const declared = Object.keys(messages[key].placeholders || {}).sort();
      const expected = placeholderTokens(english[key].message)
        .map((token) => token.slice(1, -1).toLowerCase()).sort();
      assert.deepEqual(declared, expected, `${locale}/${key} declared`);
    }
  }
});

test("manifest references resolve in the default locale", () => {
  const manifest = JSON.parse(
    fs.readFileSync(path.join(ROOT, "manifest.json"), "utf8"));
  assert.equal(manifest.default_locale, "en");
  const refs = JSON.stringify(manifest).match(/__MSG_([A-Za-z]+)__/g) || [];
  assert.ok(refs.length >= 3);
  for (const ref of refs) {
    const key = ref.slice(6, -2);
    assert.ok(english[key], key);
  }
});

test("prepared store listings exist for every locale", () => {
  for (const locale of LOCALES) {
    const file = path.join(ROOT, "store", "locales", `${locale}.md`);
    const text = fs.readFileSync(file, "utf8");
    assert.match(text, /## Summary/, locale);
    assert.match(text, /## Description/, locale);
    assert.match(text, /Prepared for the Chrome Web Store dashboard/, locale);
    assert.doesNotMatch(text, /not on the Chrome Web Store yet/, locale);
    const summary = text.split("## Summary")[1]
      .split("## Description")[0].trim();
    assert.ok(summary.length <= 132,
      `${locale} summary is ${summary.length} chars`);
  }
});

test("store listings reflect submitted capabilities, no future features", () => {
  // Pre-submission store listing audit markers (AGENTS.md gate): every
  // localized listing must carry the capability facts that are
  // language-independent tokens, and must not claim unsubmitted
  // whole-page conversion.
  for (const locale of LOCALES) {
    const text = fs.readFileSync(
      path.join(ROOT, "store", "locales", `${locale}.md`), "utf8");
    for (const marker of ["Ctrl+Shift+Y", "30", "54", "20",
                          "Frankfurter", "iframe", "Enhanced Safe Browsing"]) {
      assert.ok(text.toLowerCase().includes(marker.toLowerCase()), `${locale} missing ${marker}`);
    }
    assert.doesNotMatch(text, /whole page|Convert prices on this page/i,
      `${locale} claims unsubmitted whole-page conversion`);
  }
  for (const locale of ["en", "en_GB", "en_US"]) {
    const text = fs.readFileSync(
      path.join(ROOT, "store", "locales", `${locale}.md`), "utf8");
    assert.match(text, /you can change it in Settings/, locale);
    assert.match(text, /Change shortcut/, locale);
    assert.match(text, /prefills it from your current selection/, locale);
    assert.match(text, /right-to-left/, locale);
    assert.match(text, /light or dark mode/, locale);
    assert.match(text, /custom rate server/, locale);
    assert.match(text, /Copy diagnostics/, locale);
    assert.match(text, /cached for 20 hours/, locale);
    assert.match(text, /stale/, locale);
  }
  const listing = fs.readFileSync(
    path.join(ROOT, "STORE_LISTING.md"), "utf8");
  assert.match(listing, /which can be changed from Settings/);
  assert.match(listing, /not trusted by Enhanced Safe Browsing/);
  const agents = fs.readFileSync(path.join(ROOT, "AGENTS.md"), "utf8");
  assert.match(agents, /Pre-submission store listing audit/);
});

test("no em dashes in localized strings or store copy", () => {
  for (const locale of LOCALES) {
    const messages = readMessages(locale);
    for (const entry of Object.values(messages)) {
      assert.ok(!entry.message.includes("—"), locale);
    }
    const store = fs.readFileSync(
      path.join(ROOT, "store", "locales", `${locale}.md`), "utf8");
    assert.ok(!store.includes("—"), locale);
  }
});

test("localeTag, description length, and placeholder contents are sane", () => {
  for (const locale of LOCALES) {
    const messages = readMessages(locale);
    assert.equal(messages.localeTag.message,
      locale.replace(/_/g, "-"), locale);
    assert.ok(messages.appDesc.message.length <= 132, locale);
    for (const key of englishKeys) {
      const declared = messages[key].placeholders || {};
      const expected = english[key].placeholders || {};
      for (const [name, entry] of Object.entries(expected)) {
        assert.equal(declared[name] && declared[name].content,
          entry.content, `${locale}/${key}/${name}`);
      }
    }
  }
});

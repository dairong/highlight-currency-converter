/*
 * Shared helpers for the Highlight Currency Converter.
 * Loaded by the background service worker, the content script, and the popup.
 */
(function (global) {
  "use strict";

  var CODES = ("CAD USD EUR GBP AUD NZD JPY CHF CNY HKD SGD MXN BRL INR " +
    "KRW ZAR SEK NOK DKK PLN CZK HUF ILS TRY THB MYR IDR PHP ISK RON")
    .split(" ");

  // UI locale from Chrome, so currency names and number formats follow
  // the same language as the localized strings. Falls back outside Chrome
  // (the parser tests run in Node).
  var cachedLocale = null;
  function uiLocale() {
    if (cachedLocale) return cachedLocale;
    try {
      if (typeof chrome !== "undefined" && chrome.i18n) {
        // localeTag is a message whose value is its own locale, so it
        // reports the locale Chrome actually resolved messages from,
        // which can differ from the browser UI language.
        var resolved = chrome.i18n.getMessage &&
          chrome.i18n.getMessage("localeTag");
        if (resolved) return (cachedLocale = resolved.replace(/_/g, "-"));
        if (chrome.i18n.getUILanguage) {
          return (cachedLocale = chrome.i18n.getUILanguage() || "en");
        }
      }
    } catch (error) { /* fall through */ }
    return (cachedLocale =
      (typeof navigator !== "undefined" && navigator.language) || "en");
  }

  // Localized string with an English fallback, so a missing message can
  // never blank the UI.
  function t(key, substitutions, fallback) {
    try {
      if (typeof chrome !== "undefined" && chrome.i18n &&
          chrome.i18n.getMessage) {
        var message = chrome.i18n.getMessage(key, substitutions || []);
        if (message) return message;
      }
    } catch (error) { /* fall through */ }
    var text = fallback || key;
    (substitutions || []).forEach(function (value, index) {
      text = text.replace("$" + (index + 1), value);
    });
    return text;
  }

  function bidiDir() {
    // Direction follows the resolved message locale; @@bidi_dir follows
    // the browser UI language, which can differ.
    if (/^(ar|fa|he|ur)(-|$)/.test(uiLocale())) return "rtl";
    try {
      if (typeof chrome !== "undefined" && chrome.i18n &&
          chrome.i18n.getMessage) {
        var dir = chrome.i18n.getMessage("@@bidi_dir");
        if (dir === "rtl" || dir === "ltr") return dir;
      }
    } catch (error) { /* fall through */ }
    return "ltr";
  }

  var displayNames = null;
  var currencyNames = {};
  function currencyName(code) {
    if (currencyNames[code]) return currencyNames[code];
    try {
      displayNames = displayNames ||
        new Intl.DisplayNames([uiLocale(), "en"], { type: "currency" });
      return (currencyNames[code] = displayNames.of(code) || code);
    } catch (error) {
      return code;
    }
  }

  // Fill a <select> with every currency, labelled "CAD - Canadian dollar"
  // or, with shortLabels, just "CAD" with the name as a tooltip.
  var selectTemplates = {};
  function fillCurrencySelect(select, shortLabels) {
    // Both selects on a surface share one built fragment, cloned.
    var key = shortLabels ? "short" : "long";
    if (!selectTemplates[key]) {
      var fragment = document.createDocumentFragment();
      CODES.forEach(function (code) {
        var name = currencyName(code);
        var option = document.createElement("option");
        option.value = code;
        option.textContent = shortLabels ? code : code + " - " + name;
        if (shortLabels) option.title = name;
        fragment.appendChild(option);
      });
      selectTemplates[key] = fragment;
    }
    select.appendChild(selectTemplates[key].cloneNode(true));
  }

  // Ordered so longer, more specific symbols win over a bare "$".
  // A bare "$" is deliberately not mapped: on a Canadian site it usually
  // means CAD, so the configured default currency should decide.
  var SYMBOLS = [
    [/CA\$|C\$|Can\$/i, "CAD"],
    [/US\$/, "USD"],
    [/AU\$|A\$/, "AUD"],
    [/NZ\$/, "NZD"],
    [/HK\$/, "HKD"],
    [/S\$/, "SGD"],
    [/MX\$/, "MXN"],
    [/R\$/, "BRL"],
    [/€/, "EUR"],
    [/£/, "GBP"],
    [/CN[\u00a5\uFFE5]|\bRMB\b/i, "CNY"],
    [/JP[\u00a5\uFFE5]|[\u00a5\uFFE5]/, "JPY"],
    [/₹/, "INR"],
    [/₩/, "KRW"],
    [/₺/, "TRY"],
    [/₪/, "ILS"],
    [/฿/, "THB"],
    [/zł/i, "PLN"],
    [/Kč/i, "CZK"],
    [/Ft\b/, "HUF"]
  ];

  var WORDS = [
    [/canadian dollars?/i, "CAD"],
    [/u\.?s\.? dollars?|american dollars?/i, "USD"],
    [/australian dollars?/i, "AUD"],
    [/new zealand dollars?/i, "NZD"],
    [/hong kong dollars?/i, "HKD"],
    [/singapore dollars?/i, "SGD"],
    [/\beuros?\b/i, "EUR"],
    [/\bpounds?( sterling)?\b/i, "GBP"],
    [/\byen\b/i, "JPY"],
    [/\byuan\b|\brenminbi\b/i, "CNY"],
    [/swiss francs?/i, "CHF"],
    [/mexican pesos?/i, "MXN"]
  ];

  function normalizeToken(token) {
    var text = token.replace(/[\s'$\u20ac\u00a3\u00a5\u20b9\u20a9\u20ba\u20aa\u0e3fA-Za-z]/g, "");
    var negative = text.charAt(0) === "-";
    if (negative) text = text.slice(1);

    var hasDot = text.indexOf(".") !== -1;
    var hasComma = text.indexOf(",") !== -1;

    if (hasDot && hasComma) {
      // The last separator is the decimal separator:
      // 1,234.56 (North America) and 1.234,56 (much of Europe).
      if (text.lastIndexOf(",") > text.lastIndexOf(".")) {
        text = text.replace(/\./g, "").replace(",", ".");
      } else {
        text = text.replace(/,/g, "");
      }
    } else if (hasComma) {
      if (/^\d{1,2}(,\d{2})+,\d{3}(\.\d+)?$/.test(text)) {
        text = text.replace(/,/g, ""); // Indian grouping: 1,00,000
      } else if (/^\d{1,3}(,\d{3})+$/.test(text)) {
        text = text.replace(/,/g, ""); // 1,234 means one thousand...
      } else {
        text = text.replace(/,/g, "."); // ...while 12,34 is a decimal comma.
      }
    } else if (hasDot && /^\d{1,3}(\.\d{3}){2,}$/.test(text)) {
      text = text.replace(/\./g, ""); // 1.234.567 grouped with dots
    }

    var value = parseFloat(text);
    if (!isFinite(value)) return null;
    return negative ? -value : value;
  }

  /*
   * Pull every amount out of the highlighted text, in order, de-duplicated.
   * Highlighting a whole price block ("$120 a night, $840 total") therefore
   * converts each figure instead of guessing which one mattered.
   */
  function parseAmounts(text) {
    if (!text || typeof text !== "string") return [];
    var cleaned = text
      .replace(/[\u00a0\u202f\u2009]/g, " ")
      .replace(/\u2212/g, "-");

    // A leading minus counts only when it does not follow a digit, so a
    // range like "$120-$840" stays two positive amounts while "-$25.50"
    // is a refund.
    var amount = "\\d{1,2}(?:,\\d{2})+,\\d{3}(?:\\.\\d+)?" +
      "|\\d{1,3}(?:[ ,.']\\d{3})+(?:[.,]\\d+)?(?!\\d)" +
      "|\\d+[.,]\\d+|\\d+";
    var pattern = new RegExp(
      "(?<!\\d)-(?:CA\\$|C\\$|US\\$|AU\\$|A\\$|NZ\\$|HK\\$|MX\\$|R\\$|S\\$|[$\\u20ac\\u00a3\\u00a5])?(?:" +
      amount + ")|" + amount, "g");
    var amounts = [];
    var match;
    // Bound matches examined, not just unique amounts kept: a huge
    // selection full of duplicate prices would otherwise scan to the
    // end (36 ms at 1 MB) without ever reaching eight unique amounts.
    var examined = 0;
    while ((match = pattern.exec(cleaned)) !== null &&
        amounts.length < 8 && examined++ < 64) {
      var value = normalizeToken(match[0]);
      if (value === null || Math.abs(value) >= 1e12) continue;
      if (amounts.indexOf(value) === -1) amounts.push(value);
    }
    return amounts;
  }

  function parseAmount(text) {
    var amounts = parseAmounts(text);
    return amounts.length ? amounts[0] : null;
  }

  /*
   * Detect an explicit currency in the selection, or return null.
   * Returning null for a bare "$" is intentional (see SYMBOLS above).
   */
  var CODE_PATTERN = new RegExp("(?<![A-Za-z])(" + CODES.join("|") + ")(?![A-Za-z])");

  function detectCurrency(text) {
    if (!text || typeof text !== "string") return null;

    // The earliest explicit marker in the text wins, so a highlighted
    // block naming two currencies resolves to the first one shown.
    var best = null;
    var consider = function (match, code) {
      if (match && (!best || match.index < best.index)) {
        best = { index: match.index, code: code };
      }
    };
    var codeMatch = text.match(CODE_PATTERN);
    consider(codeMatch, codeMatch && codeMatch[1]);
    SYMBOLS.forEach(function (entry) {
      consider(text.match(entry[0]), entry[1]);
    });
    WORDS.forEach(function (entry) {
      consider(text.match(entry[0]), entry[1]);
    });
    return best ? best.code : null;
  }

  /*
   * Adjacent-currency detection for a selection that holds only the
   * number: given the page text immediately before and after the
   * selection, find a currency marker that touches it, allowing only
   * whitespace (including non-breaking spaces) in between. Returns
   * { code, side, length }, where length is how many characters of
   * that side's text the marker plus its whitespace occupy, so the
   * caller can grow the visible highlight to include the marker.
   *
   * Truly adjacent only. A currency mentioned elsewhere in the
   * paragraph, a neighboring price, or a date must not override the
   * default, and a bare "$" stays ambiguous as everywhere else.
   * A marker that belongs to a neighboring price is rejected: a
   * prefix marker followed by another number ("20000 ¥22,750") and a
   * suffix marker preceded by another number ("100 EUR 200") are the
   * neighbor's, not this selection's.
   */
  var ADJACENT_SPACE = "[ \\u00a0\\u202f\\u2009\\t]";
  var MARKERS = [
    ["CA\\$|C\\$|Can\\$", "CAD"],
    ["US\\$", "USD"],
    ["AU\\$|A\\$", "AUD"],
    ["NZ\\$", "NZD"],
    ["HK\\$", "HKD"],
    ["S\\$", "SGD"],
    ["MX\\$", "MXN"],
    ["R\\$", "BRL"],
    ["CN[\\u00a5\\uFFE5]|RMB", "CNY"],
    ["JP[\\u00a5\\uFFE5]|[\\u00a5\\uFFE5]", "JPY"],
    ["\\u20ac", "EUR"],
    ["\\u00a3", "GBP"],
    ["\\u20b9", "INR"],
    ["\\u20a9", "KRW"],
    ["\\u20ba", "TRY"],
    ["\\u20aa", "ILS"],
    ["\\u0e3f", "THB"],
    ["z\\u0142", "PLN"],
    ["K\\u010d", "CZK"],
    ["Ft", "HUF"],
    ["canadian dollars?", "CAD"],
    ["u\\.?s\\.? dollars?|american dollars?", "USD"],
    ["australian dollars?", "AUD"],
    ["new zealand dollars?", "NZD"],
    ["hong kong dollars?", "HKD"],
    ["singapore dollars?", "SGD"],
    ["euros?", "EUR"],
    ["pounds sterling", "GBP"],
    ["yen", "JPY"],
    ["yuan|renminbi", "CNY"],
    ["swiss francs?", "CHF"],
    ["mexican pesos?", "MXN"],
    ["(" + CODES.join("|") + ")", null] // code is the match itself
  ];

  // Compiled once on first use: building 64 unicode regexes per call
  // cost about 40 microseconds on a miss, most of it construction.
  var adjacentPatterns = null;
  var TRAILING_SPACE = new RegExp(ADJACENT_SPACE + "*$");
  function detectAdjacentCurrency(beforeText, afterText) {
    var before = typeof beforeText === "string" ? beforeText : "";
    var after = typeof afterText === "string" ? afterText : "";
    var i, match;
    if (!adjacentPatterns) {
      adjacentPatterns = MARKERS.map(function (marker) {
        return [
          new RegExp("(?:^|[^\\p{L}\\p{N}])(" + marker[0] + ")" +
            ADJACENT_SPACE + "*$", "iu"),
          new RegExp("^" + ADJACENT_SPACE + "*(" + marker[0] + ")" +
            "(?![\\p{L}\\p{N}])", "iu")
        ];
      });
    }

    // Marker before the number: "¥40,950", "JPY 20000", "C$ 450".
    for (i = 0; i < MARKERS.length; i++) {
      match = before.match(adjacentPatterns[i][0]);
      if (!match) continue;
      // Codes are case-sensitive, as in detectCurrency: "450 cad"
      // next to a number is prose, not a currency code.
      if (!MARKERS[i][1] && match[1] !== match[1].toUpperCase()) continue;
      // "Ft" is Hungarian forint only with that casing; "6 ft tall"
      // is feet, not a currency.
      if (MARKERS[i][0] === "Ft" && match[1] !== "Ft") continue;
      // A digit just before the marker means the marker is the suffix
      // of the previous price: "100 EUR 200" is not EUR for the 200.
      var trailingSpace = before.match(TRAILING_SPACE)[0].length;
      var markerStart = before.length - trailingSpace - match[1].length;
      if (/\d[\s,;:]*$/.test(before.slice(0, markerStart))) continue;
      return {
        code: MARKERS[i][1] || match[1],
        side: "before",
        length: match[1].length + trailingSpace
      };
    }

    // Marker after the number: "20000 JPY", "20000 ¥", "525 EUR".
    for (i = 0; i < MARKERS.length; i++) {
      match = after.match(adjacentPatterns[i][1]);
      if (!match) continue;
      if (!MARKERS[i][1] && match[1] !== match[1].toUpperCase()) continue;
      if (MARKERS[i][0] === "Ft" && match[1] !== "Ft") continue;
      // A number right after the marker means it prefixes the next
      // price: "20000 ¥22,750" is not yen for the 20000. Allow the
      // marker to be followed by punctuation or a word boundary.
      var rest = after.slice(match[0].length);
      if (/^[ \u00a0\u202f\u2009\t]*\d/.test(rest)) continue;
      return {
        code: MARKERS[i][1] || match[1],
        side: "after",
        length: match[0].length
      };
    }
    return null;
  }


  /*
   * Whole-page scan: every explicitly marked price in a block of text,
   * with its span, duplicates kept. Bare numbers and a bare "$" are
   * never returned: on a whole page there is no user selection or
   * configured default to disambiguate them, so guessing would repeat
   * the same wrong call hundreds of times.
   */
  var SCAN_MARKER = "CA\\$|C\\$|Can\\$|US\\$|AU\\$|A\\$|NZ\\$|HK\\$|MX\\$|" +
    "R\\$|S\\$|CN[\\u00a5\\uFFE5]|JP[\\u00a5\\uFFE5]|[\\u00a5\\uFFE5]" +
    "|\\u20ac|\\u00a3|\\u20b9|\\u20a9|\\u20ba|\\u20aa|\\u0e3f|z\\u0142" +
    "|K\\u010d|Ft|RMB|canadian dollars?|u\\.?s\\.? dollars?" +
    "|american dollars?|australian dollars?|new zealand dollars?" +
    "|hong kong dollars?|singapore dollars?|euros?|pounds sterling" +
    "|yen|yuan|renminbi|swiss francs?|mexican pesos?|" + CODES.join("|");
  var SCAN_AMOUNT = "\\d{1,2}(?:,\\d{2}){1,4},\\d{3}(?:\\.\\d{1,4})?" +
    "|\\d{1,3}(?:[,.']\\d{3}){1,5}(?:[.,]\\d{1,4})?(?!\\d)" +
    "|\\d{1,2}(?: \\d{3}){1,5}(?:[.,]\\d{1,4})?(?!\\d)" +
    "|\\d{1,15}[.,]\\d{1,4}|\\d{1,15}";
  var scanPattern = null;
  function scanPrices(text, limit) {
    if (!text || typeof text !== "string") return [];
    var cleaned = text.replace(/[\u00a0\u202f\u2009]/g, " ")
      .replace(/\u2212/g, "-");
    if (!scanPattern) {
      scanPattern = new RegExp(
        "(?<![\\p{L}\\p{N}])(-)?[ ]*(?:(" + SCAN_MARKER + ")[ ]*(" +
        SCAN_AMOUNT + ")|(" + SCAN_AMOUNT + ")[ ]*(" + SCAN_MARKER +
        "))(?![\\p{L}\\p{N}])", "giu");
    }
    scanPattern.lastIndex = 0;
    var prices = [];
    var max = typeof limit === "number" ? limit : 1000;
    var match;
    while (prices.length < max &&
        (match = scanPattern.exec(cleaned)) !== null) {
      var marker = match[2] || match[5];
      var amountText = match[3] || match[4];
      // Codes are case-sensitive and Ft is forint only with that
      // casing, matching detectCurrency and adjacent detection.
      if (/^[A-Za-z]{3}$/.test(marker) &&
          CODES.indexOf(marker.toUpperCase()) !== -1 &&
          marker !== marker.toUpperCase()) {
        scanPattern.lastIndex = match.index + 1;
        continue;
      }
      if (/^ft$/i.test(marker) && marker !== "Ft") {
        scanPattern.lastIndex = match.index + 1;
        continue;
      }
      // A suffix marker glued to another number prefixes that next
      // price instead: "20000 \u00a522,750" is yen for the second
      // figure, not the first. Reject and rescan from the marker so
      // the real price is still found. With a space ("100 EUR 200")
      // the marker reads as the first price's suffix, as in Europe.
      if (match[5] &&
          /^\d/.test(cleaned.slice(match.index + match[0].length))) {
        scanPattern.lastIndex = match.index + match[0].length -
          marker.length;
        continue;
      }
      // Truncation guards: a scale suffix or trailing decimal means
      // the regex shrank a larger figure ("\u20ac1.2bn", "100 EUR2").
      var afterMatch = cleaned.charAt(match.index + match[0].length);
      var beforeMatch = cleaned.slice(0, match.index);
      if (/[\p{L}\p{N}]/u.test(afterMatch) ||
          (afterMatch === "." &&
           /\d/.test(cleaned.charAt(match.index + match[0].length + 1))) ||
          /[\d.]$/.test(beforeMatch) ||
          /[A-Z]{3}\s*\/\s*$/.test(beforeMatch) ||
          /^\s+times\b/i.test(
            cleaned.slice(match.index + match[0].length))) {
        scanPattern.lastIndex = match.index + match[0].length;
        continue;
      }
      var code = detectCurrency(marker);
      var value = normalizeToken(amountText);
      if (!code || value === null || value === 0 ||
          Math.abs(value) >= 1e12) {
        scanPattern.lastIndex = match.index + match[0].length;
        continue;
      }
      // A minus after another figure is a range, not a sign:
      // "C$120 - C$840" is two positive prices.
      if (match[1] && !/\d\s*$/.test(
          cleaned.slice(0, match.index))) value = -value;
      prices.push({
        amount: value,
        code: code,
        index: match.index,
        length: match[0].length,
        text: text.slice(match.index, match.index + match[0].length)
      });
    }
    return prices;
  }

  // Intl's narrow symbol for CAD, AUD, and friends is a bare "$", which is
  // exactly the ambiguity this extension exists to remove. Spell those out.
  var DISPLAY_SYMBOLS = {
    USD: "$",
    CAD: "C$",
    AUD: "A$",
    NZD: "NZ$",
    HKD: "HK$",
    SGD: "S$",
    MXN: "MX$",
    BRL: "R$",
    CNY: "CN\u00a5",
    JPY: "\u00a5"
  };

  var formatters = {};
  var mantissaFormatter = null;
  // Display switches to power notation at 10^11: three significant
  // digits, so a converted amount can never overflow the card or
  // popup however large it is. Precision does not matter at that
  // scale. Copy passes full=true and keeps the precise value.
  var POWER_THRESHOLD = 1e11;
  function formatMoney(amount, code, full) {
    try {
      var formatter = formatters[code] || (formatters[code] =
        new Intl.NumberFormat(uiLocale(), {
          style: "currency",
          currency: code,
          currencyDisplay: "narrowSymbol"
        }));
      var value = amount;
      var power = null;
      if (!full && isFinite(amount) && Math.abs(amount) >= POWER_THRESHOLD) {
        power = Math.floor(Math.log10(Math.abs(amount)));
        value = amount / Math.pow(10, power);
        // Rounding to three significant digits can push 9.996 to
        // 10.0; renormalize so the mantissa stays below 10.
        if (Math.abs(Number(value.toPrecision(3))) >= 10) {
          value /= 10;
          power += 1;
        }
      }
      var mantissa = power === null ? null :
        (mantissaFormatter = mantissaFormatter ||
          new Intl.NumberFormat(uiLocale(), {
            minimumSignificantDigits: 3,
            maximumSignificantDigits: 3
          })).format(value);
      var placed = false;
      return formatter.formatToParts(value).map(function (part) {
        if (part.type === "currency" && DISPLAY_SYMBOLS[code]) {
          return DISPLAY_SYMBOLS[code];
        }
        if (power !== null &&
            (part.type === "integer" || part.type === "group" ||
             part.type === "decimal" || part.type === "fraction")) {
          if (placed) return "";
          placed = true;
          return mantissa.replace(/^-/, "") + "\u00d710^" + power;
        }
        return part.value;
      }).join("");
    } catch (error) {
      return amount.toFixed(2) + " " + code;
    }
  }


  // Chip text for whole-page annotation. The unit is always spelled
  // out as symbol plus code, so a converted figure is never a bare
  // number whose currency the reader has to infer from context.
  function formatAnnotation(amount, code) {
    return "\u2248 " + formatMoney(amount, code) + " " + code;
  }

  var rateFormatter = null;
  function formatRate(rate) {
    rateFormatter = rateFormatter || new Intl.NumberFormat(uiLocale(), {
      maximumSignificantDigits: 6
    });
    return rateFormatter.format(rate);
  }

  // The "1 CAD = 0.712437 USD · 2026-12-28" line shared by card and popup.
  function formatRateLine(from, to, rate, date, staleText) {
    var line = "1 " + from + " = " + formatRate(rate) + " " + to;
    if (date) line += " \u00b7 " + date;
    if (staleText) line += " \u00b7 " + staleText;
    return line;
  }

  var api = {
    CODES: CODES,
    t: t,
    uiLocale: uiLocale,
    bidiDir: bidiDir,
    currencyName: currencyName,
    fillCurrencySelect: fillCurrencySelect,
    parseAmounts: parseAmounts,
    parseAmount: parseAmount,
    detectCurrency: detectCurrency,
    detectAdjacentCurrency: detectAdjacentCurrency,
    scanPrices: scanPrices,
    formatAnnotation: formatAnnotation,
    formatMoney: formatMoney,
    formatRate: formatRate,
    formatRateLine: formatRateLine
  };

  global.CurrencyLib = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof self !== "undefined" ? self : this);

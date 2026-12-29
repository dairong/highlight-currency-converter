/*
 * Shared helpers for the Highlight Currency Converter.
 * Loaded by the background service worker, the content script, and the popup.
 */
(function (global) {
  "use strict";

  var CODES = ("CAD USD EUR GBP AUD NZD JPY CHF CNY HKD SGD MXN BRL INR " +
    "KRW ZAR SEK NOK DKK PLN CZK HUF ILS TRY THB MYR IDR PHP ISK RON BGN")
    .split(" ");

  var displayNames = null;
  function currencyName(code) {
    try {
      displayNames = displayNames ||
        new Intl.DisplayNames(["en"], { type: "currency" });
      return displayNames.of(code) || code;
    } catch (error) {
      return code;
    }
  }

  // Fill a <select> with every currency, labelled "CAD - Canadian dollar"
  // or, with shortLabels, just "CAD" with the name as a tooltip.
  function fillCurrencySelect(select, shortLabels) {
    CODES.forEach(function (code) {
      var option = document.createElement("option");
      option.value = code;
      option.textContent = shortLabels ? code : code + " - " + currencyName(code);
      if (shortLabels) option.title = currencyName(code);
      select.appendChild(option);
    });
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
    [/R\$/, "BRL"],
    [/€/, "EUR"],
    [/£/, "GBP"],
    [/¥/, "JPY"],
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
    var text = token.replace(/[\s']/g, "");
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
      if (/^\d{1,3}(,\d{3})+$/.test(text)) {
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

    var pattern = /-?\d{1,3}(?:[ ,.']\d{3})+(?:[.,]\d{1,4})?|-?\d+[.,]\d{1,4}|-?\d+/g;
    var amounts = [];
    var match;
    while ((match = pattern.exec(cleaned)) !== null && amounts.length < 8) {
      var value = normalizeToken(match[0]);
      if (value === null || value === 0 || Math.abs(value) >= 1e12) continue;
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
  var CODE_PATTERN = new RegExp("\\b(" + CODES.join("|") + ")\\b");

  function detectCurrency(text) {
    if (!text || typeof text !== "string") return null;

    var codeMatch = text.match(CODE_PATTERN);
    if (codeMatch) return codeMatch[1];

    for (var i = 0; i < SYMBOLS.length; i++) {
      if (SYMBOLS[i][0].test(text)) return SYMBOLS[i][1];
    }
    for (var j = 0; j < WORDS.length; j++) {
      if (WORDS[j][0].test(text)) return WORDS[j][1];
    }
    return null;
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
  function formatMoney(amount, code) {
    try {
      var formatter = formatters[code] || (formatters[code] =
        new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: code,
          currencyDisplay: "narrowSymbol"
        }));
      if (!DISPLAY_SYMBOLS[code]) return formatter.format(amount);
      return formatter.formatToParts(amount).map(function (part) {
        return part.type === "currency" ? DISPLAY_SYMBOLS[code] : part.value;
      }).join("");
    } catch (error) {
      return amount.toFixed(2) + " " + code;
    }
  }

  var rateFormatter = new Intl.NumberFormat("en-US", {
    maximumSignificantDigits: 6
  });
  function formatRate(rate) {
    return rateFormatter.format(rate);
  }

  var api = {
    CODES: CODES,
    currencyName: currencyName,
    fillCurrencySelect: fillCurrencySelect,
    parseAmounts: parseAmounts,
    parseAmount: parseAmount,
    detectCurrency: detectCurrency,
    formatMoney: formatMoney,
    formatRate: formatRate
  };

  global.CurrencyLib = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof self !== "undefined" ? self : this);

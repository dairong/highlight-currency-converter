/*
 * Background service worker: context menus, keyboard command, rate fetching.
 *
 * Rates come from Frankfurter, a free keyless API whose FAQ allows
 * commercial use, has no quotas, and encourages caching. One daily table
 * is cached locally for 20 hours and every pair is derived from it, so
 * each user causes roughly one small request per day. A self-hosted
 * server (see server/) can replace it via the popup settings; it must
 * return { "base": "EUR", "date": "...", "rates": { "USD": 1.068 } }.
 */
importScripts("lib.js");

var DEFAULT_SETTINGS = { from: "CAD", to: "USD", rateUrl: "" };
var CACHE_TTL_MS = 20 * 60 * 60 * 1000;
var TABLE_CACHE_KEY = "rateTableV2";

// Currencies offered directly in the right-click submenus. The card and the
// popup offer the full list; the menu stays short enough to scan.
var COMMON_CURRENCIES = [
  "USD", "CAD", "EUR", "GBP", "JPY", "AUD", "NZD", "CHF",
  "CNY", "HKD", "SGD", "MXN", "BRL", "INR", "KRW", "ZAR"
];


// Settings and the validated rate table are cached in memory for the
// service worker's lifetime, so repeated conversions (changing the
// card pair, reopening the popup) skip two storage reads and a table
// validation each time. Storage change events invalidate the caches,
// so a pair changed on another synced device is never served stale.
// The worker restarts often, which bounds how long anything can live
// here; the stored copies remain the source of truth.
var settingsCache = null;
var settingsInFlight = null;

function getSettings() {
  if (settingsCache) return Promise.resolve(Object.assign({}, settingsCache));
  if (settingsInFlight) return settingsInFlight;
  settingsInFlight = chrome.storage.sync.get(DEFAULT_SETTINGS)
    .then(function (stored) {
      settingsCache = {
        from: CurrencyLib.CODES.indexOf(stored.from) !== -1 ? stored.from : "CAD",
        to: CurrencyLib.CODES.indexOf(stored.to) !== -1 ? stored.to : "USD",
        rateUrl: typeof stored.rateUrl === "string" ? stored.rateUrl : ""
      };
      return Object.assign({}, settingsCache);
    })
    .finally(function () { settingsInFlight = null; });
  return settingsInFlight;
}

/*
 * Menu layout. Chrome collapses an extension's multiple top-level items
 * into one submenu named after the extension, so the structure is:
 *
 *   Highlight Currency Converter
 *     Convert to USD                (detected currency, else default)
 *     From another currency -> USD  (submenu)
 *     CAD -> another currency       (submenu)
 *     Settings...
 *
 * The conversion card also has from/to dropdowns, so changing currencies
 * after the card is open never needs a second right-click.
 */
var menuBuildChain = Promise.resolve();

function createMenuItem(properties) {
  chrome.contextMenus.create(properties, function () {
    // Reading lastError marks it checked. A failure here means one menu
    // item is missing, which the next rebuild repairs.
    void chrome.runtime.lastError;
  });
}

function t(key, substitutions, fallback) {
  return CurrencyLib.t(key, substitutions, fallback);
}

var lastMenuPair = null;
function createMenus(settings) {
  var pair = settings.from + ">" + settings.to;
  if (pair === lastMenuPair) return menuBuildChain;
  lastMenuPair = pair;
  menuBuildChain = menuBuildChain
    .then(function () { return buildMenus(settings); })
    .catch(function () { lastMenuPair = null; });
  return menuBuildChain;
}

function buildMenus(settings) {
  return chrome.contextMenus.removeAll().then(function () {
    createMenuItem({
      id: "convert-default",
      // Chrome has no onShown event, so this label cannot know the
      // selection yet. It must not name the default from-currency: a
      // yen price converts from JPY on click, and "Convert CAD" would
      // be a lie. Name only the target, which is always true.
      title: t("menuConvert", ["\u2026", settings.to], "Convert $1 \u2192 $2"),
      contexts: ["selection"]
    });
    createMenuItem({
      id: "sep-1",
      type: "separator",
      contexts: ["selection"]
    });

    createMenuItem({
      id: "convert-from-menu",
      title: t("menuFromAnother", [settings.to],
        "From another currency \u2192 $1"),
      contexts: ["selection"]
    });
    COMMON_CURRENCIES.forEach(function (code) {
      if (code === settings.to) return;
      createMenuItem({
        id: "from-" + code + "-" + settings.to,
        parentId: "convert-from-menu",
        title: code + " \u2192 " + settings.to,
        contexts: ["selection"]
      });
    });

    createMenuItem({
      id: "convert-to-menu",
      title: t("menuToAnother", [settings.from], "$1 \u2192 another currency"),
      contexts: ["selection"]
    });
    COMMON_CURRENCIES.forEach(function (code) {
      if (code === settings.from) return;
      createMenuItem({
        id: "to-" + settings.from + "-" + code,
        parentId: "convert-to-menu",
        title: settings.from + " \u2192 " + code,
        contexts: ["selection"]
      });
    });

    createMenuItem({
      id: "sep-2",
      type: "separator",
      contexts: ["selection"]
    });
    createMenuItem({
      id: "open-settings",
      title: t("menuSettings", [], "Settings..."),
      contexts: ["selection", "action"]
    });
    // Whole-page conversion is also reachable without opening the
    // popup, from the page context menu. It uses the saved target
    // currency, the same one the menu labels already track.
    createMenuItem({
      id: "convert-page",
      title: t("convertPageTo", [settings.to],
        "Convert prices on this page to $1"),
      contexts: ["page"]
    });
  });
}

chrome.runtime.onInstalled.addListener(function () {
  getSettings().then(createMenus);
});

// A pair changed on another synced device must not leave stale menu
// labels behind.
chrome.storage.onChanged.addListener(function (changes, area) {
  if (area === "local" && changes[TABLE_CACHE_KEY]) {
    // Our own cache write echoes back here; keep the in-memory copy
    // when it is the same table we just stored.
    var nextTable = changes[TABLE_CACHE_KEY].newValue;
    if (!tableCache || !nextTable ||
        nextTable.fetchedAt !== tableCache.fetchedAt ||
        nextTable.rateUrl !== tableCache.rateUrl) {
      tableCache = null;
    }
    return;
  }
  if (area !== "sync") return;
  if (!changes.from && !changes.to && !changes.rateUrl) return;
  // Same echo guard for our own settings writes.
  var ownWrite = settingsCache &&
    (!changes.from || changes.from.newValue === settingsCache.from) &&
    (!changes.to || changes.to.newValue === settingsCache.to) &&
    (!changes.rateUrl || changes.rateUrl.newValue === settingsCache.rateUrl);
  if (!ownWrite) settingsCache = null;
  if (!changes.from && !changes.to) return;
  getSettings().then(createMenus);
});

/* ---------------- Rate table fetching ---------------- */

function fetchJson(url) {
  var controller = new AbortController();
  var timer = setTimeout(function () { controller.abort(); }, 6000);
  return fetch(url, {
    signal: controller.signal,
    credentials: "omit",
    referrerPolicy: "no-referrer"
  })
    .then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      // Cap the download while it streams rather than buffering an
      // unbounded body from a custom server.
      if (!response.body || !response.body.getReader) return response.text();
      var reader = response.body.getReader();
      var decoder = new TextDecoder();
      var text = "";
      var read = function () {
        return reader.read().then(function (chunk) {
          if (chunk.done) return text + decoder.decode();
          text += decoder.decode(chunk.value, { stream: true });
          if (text.length > 1000000) {
            reader.cancel();
            throw new Error("Rate response too large");
          }
          return read();
        });
      };
      return read();
    })
    .then(function (text) {
      if (text.length > 1000000) throw new Error("Rate response too large");
      return JSON.parse(text);
    })
    .finally(function () { clearTimeout(timer); });
}

// Broad plausibility bands per EUR, wide enough for years of drift,
// narrow enough to reject a broken or hostile custom server returning
// USD at 999999. Checked against the 2026 reference rates.
var RATE_BANDS = {
  USD: [0.3, 3], CAD: [0.5, 5], EUR: [1, 1], GBP: [0.3, 3],
  AUD: [0.5, 5], NZD: [0.5, 6], JPY: [50, 500], CHF: [0.3, 3],
  CNY: [2, 25], HKD: [3, 25], SGD: [0.5, 5], MXN: [5, 80],
  BRL: [2, 25], INR: [25, 300], KRW: [400, 5000], ZAR: [5, 60],
  SEK: [4, 35], NOK: [4, 35], DKK: [2, 20], PLN: [1.5, 15],
  CZK: [8, 80], HUF: [120, 1200], ILS: [1, 12], TRY: [8, 200],
  THB: [10, 120], MYR: [1.5, 15], IDR: [5000, 60000],
  PHP: [20, 200], ISK: [40, 450], RON: [1.5, 15]
};

function isRealDate(text) {
  var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || "");
  if (!match) return false;
  var date = new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
  return date.getUTCFullYear() === +match[1] &&
    date.getUTCMonth() === +match[2] - 1 &&
    date.getUTCDate() === +match[3];
}

function validateTable(table, allowOldDate) {
  if (!table || typeof table !== "object" ||
      !table.eurRates || typeof table.eurRates !== "object" ||
      !table.dates || typeof table.dates !== "object") {
    throw new Error("Rate table had an unexpected shape");
  }
  Object.keys(table.dates).forEach(function (code) {
    if (!isRealDate(table.dates[code])) delete table.dates[code];
  });
  // Most supported currencies must be present with sane rates, so a
  // broken or truncated table fails here and the other source or the
  // stale cache can take over. Requiring every currency is too strict:
  // when a currency retires (BGN left the ECB list when Bulgaria adopted
  // the euro) one missing row must not break every conversion. A pair
  // whose currency is missing fails on its own in getRate.
  var present = 0;
  var sane = CurrencyLib.CODES.every(function (code) {
    var rate = table.eurRates[code];
    if (rate === undefined) return true;
    present += 1;
    var band = RATE_BANDS[code];
    return typeof rate === "number" && isFinite(rate) &&
      rate >= band[0] && rate <= band[1];
  });
  var ok = sane && table.eurRates.EUR === 1 &&
    present >= CurrencyLib.CODES.length - 3;
  if (table.date !== null && !isRealDate(table.date)) ok = false;
  if (ok && table.date && !allowOldDate) {
    var age = Date.now() - Date.parse(table.date + "T00:00:00Z");
    if (age < -2 * 86400000 || age > 30 * 86400000) ok = false;
  }
  if (!ok) throw new Error("Rate table did not contain the expected currencies");
  return table;
}

// Frankfurter v2: an array of { date, base, quote, rate } rows, base EUR.
function tableFromFrankfurterV2(rows) {
  if (!Array.isArray(rows)) throw new Error("Unexpected Frankfurter response");
  var eurRates = { EUR: 1 };
  var dates = {};
  var latest = null;
  rows.forEach(function (row) {
    if (row && row.base === "EUR" &&
        CurrencyLib.CODES.indexOf(row.quote) !== -1 &&
        typeof row.rate === "number" && row.rate > 0) {
      eurRates[row.quote] = row.rate;
      if (isRealDate(row.date)) {
        dates[row.quote] = row.date;
        if (!latest || row.date > latest) latest = row.date;
      }
    }
  });
  return validateTable({
    eurRates: eurRates,
    dates: dates,
    date: latest
  });
}

// A self-hosted server returns { base: "EUR", date, rates: { CODE: rate } }.
function tableFromRatesObject(data) {
  if (!data || data.base !== "EUR" || !data.rates) {
    throw new Error("Unexpected rate response");
  }
  var eurRates = { EUR: 1 };
  Object.keys(data.rates).forEach(function (code) {
    if (CurrencyLib.CODES.indexOf(code) === -1) return;
    var rate = data.rates[code];
    if (typeof rate === "number" && isFinite(rate) && rate > 0) {
      eurRates[code] = rate;
    }
  });
  return validateTable({
    eurRates: eurRates,
    dates: {},
    date: isRealDate(data.date) ? data.date : null
  });
}

function fetchRateTable(settings) {
  var symbols = CurrencyLib.CODES.filter(function (code) {
    return code !== "EUR";
  });
  var attempts = [];

  if (settings.rateUrl) {
    attempts.push(function () {
      var custom = new URL(settings.rateUrl);
      custom.searchParams.set("base", "EUR");
      custom.searchParams.set("symbols", symbols.join(","));
      return fetchJson(custom.toString()).then(function (data) {
        var table = tableFromRatesObject(data);
        table.source = "custom";
        return table;
      });
    });
  }

  attempts.push(function () {
    var url = "https://api.frankfurter.dev/v2/rates?base=eur&quotes=" +
      symbols.map(function (code) { return code.toLowerCase(); }).join(",");
    return fetchJson(url).then(function (rows) {
      var table = tableFromFrankfurterV2(rows);
      table.source = "frankfurter";
      return table;
    });
  });

  return attempts.reduce(function (chain, attempt) {
    return chain.catch(attempt);
  }, Promise.reject(new Error("start")));
}

var tableInFlight = null;
var tableCache = null;

function getRateTable() {
  if (tableInFlight) return tableInFlight;
  tableInFlight = Promise.all([
    getSettings(),
    tableCache ? Promise.resolve(null)
      : chrome.storage.local.get(TABLE_CACHE_KEY)
  ]).then(function (results) {
    var settings = results[0];
    var cached = tableCache ||
      (results[1] && results[1][TABLE_CACHE_KEY]);
    if (cached && cached !== tableCache) {
      try {
        validateTable(cached, true);
        tableCache = cached;
      } catch (error) {
        cached = null;
      }
    }
    var cacheAge = cached ? Date.now() - cached.fetchedAt : Infinity;
    var cacheIsFresh = cached && cacheAge >= -300000 &&
      cacheAge < CACHE_TTL_MS &&
      cached.rateUrl === settings.rateUrl;

    if (cacheIsFresh) return { table: cached, stale: false };

    return fetchRateTable(settings)
      .then(function (fresh) {
        fresh.fetchedAt = Date.now();
        fresh.rateUrl = settings.rateUrl;
        tableCache = fresh;
        var toStore = {};
        toStore[TABLE_CACHE_KEY] = fresh;
        // A failed cache write must not fail the conversion.
        return chrome.storage.local.set(toStore)
          .catch(function () { /* fresh table still returned */ })
          .then(function () { return { table: fresh, stale: false }; });
      })
      .catch(function (error) {
        if (cached && cached.rateUrl === settings.rateUrl) {
          return { table: cached, stale: true };
        }
        throw error;
      });
  }).finally(function () {
    tableInFlight = null;
  });
  return tableInFlight;
}

function getRate(from, to) {
  if (CurrencyLib.CODES.indexOf(from) === -1 ||
      CurrencyLib.CODES.indexOf(to) === -1) {
    return Promise.reject(new Error("Unknown currency"));
  }
  if (from === to) {
    return Promise.resolve({ rate: 1, date: null, stale: false });
  }
  return getRateTable().then(function (result) {
    var table = result.table;
    if ((!table.eurRates[from] || !table.eurRates[to]) &&
        table.source === "custom") {
      // A custom table missing this pair must not block conversion
      // for the cache lifetime; ask Frankfurter for this pair.
      return fetchRateTable({ rateUrl: "" }).then(function (fresh) {
        return { table: fresh, stale: false };
      }).catch(function () { return result; });
    }
    return result;
  }).then(function (result) {
    var table = result.table;
    var fromRate = table.eurRates[from];
    var toRate = table.eurRates[to];
    if (!fromRate || !toRate) {
      throw new Error("No rate available for " + from + " to " + to);
    }
    // Blended daily rates can carry slightly different dates per currency.
    // Show the older of the two so the date never overstates freshness.
    var dates = [table.dates[from], table.dates[to]].filter(Boolean).sort();
    return {
      rate: toRate / fromRate,
      date: dates.length ? dates[0] : table.date,
      stale: result.stale,
      source: table.source || "cache"
    };
  });
}

/* ---------------- Showing the result ---------------- */

function openPopupWindow(amounts, from, to, error, showSettings) {
  var params = new URLSearchParams({
    from: from || "CAD",
    to: to || "USD"
  });
  if (amounts && amounts.length) params.set("amount", String(amounts[0]));
  if (error) params.set("error", error);
  if (showSettings) params.set("settings", "1");
  return chrome.windows.create({
    url: chrome.runtime.getURL("popup.html?" + params.toString()),
    type: "popup",
    width: 420,
    height: 580
  });
}

/*
 * The card script is injected on demand under activeTab, which the user's
 * right-click or shortcut grants. The extension therefore asks for no
 * standing access to websites at all, which matters for store review and
 * for users reading the permission prompt.
 */
function showInTab(tabId, message, amounts, from, to, frameId) {
  if (!tabId) return openPopupWindow(amounts, from, to);
  var target = { tabId: tabId };
  if (typeof frameId === "number") target.frameIds = [frameId];
  var sendOptions = typeof frameId === "number"
    ? { frameId: frameId } : undefined;
  return chrome.tabs.sendMessage(tabId, message, sendOptions)
    .catch(function () {
    return chrome.scripting.executeScript({
      target: target,
      files: ["lib.js", "content.js"]
    }).then(function () {
      return chrome.tabs.sendMessage(tabId, message, sendOptions);
    });
  }).catch(function () {
    // A page extensions cannot draw on: Chrome settings, the Web Store,
    // the built-in PDF viewer. A small window still gives the answer.
    return openPopupWindow(amounts, from, to, message.error || null);
  });
}

function convertSelectionText(text, tab, from, to, useDetected, settings, frameId) {
  var amounts = CurrencyLib.parseAmounts(text);
  var detected = useDetected ? CurrencyLib.detectCurrency(text) : null;
  var effectiveFrom = detected || from;

  var ready = settings ? Promise.resolve(settings) : getSettings();
  return ready.then(function (settings) {
    if (!amounts.length) {
      return showInTab(tab && tab.id, {
        type: "showError",
        error: t("noNumber", [],
          "No number found in that selection. Highlight just the price and try again.")
      }, amounts, effectiveFrom, to, frameId);
    }
    return showInTab(tab && tab.id, {
      type: "showConversion",
      amounts: amounts,
      from: effectiveFrom,
      to: to,
      detected: detected,
      // Only the default item may use page context next to a bare
      // number; an explicit submenu pair must not be overridden.
      // On restricted pages the popup fallback has no page context
      // and simply keeps the default pair.
      detectContext: Boolean(useDetected && !detected &&
        amounts.length === 1 && text.indexOf("$") === -1),
      defaultFrom: settings.from,
      defaultTo: settings.to
    }, amounts, effectiveFrom, to, frameId);
  });
}

chrome.contextMenus.onClicked.addListener(function (info, tab) {
  var text = info.selectionText || "";
  if (info.menuItemId === "open-settings") {
    // The same popup as the toolbar icon, so settings live in one place.
    if (chrome.storage.session) {
      chrome.storage.session.set({ openSettingsAt: Date.now() });
    }
    var opened = chrome.action.openPopup
      ? chrome.action.openPopup()
      : Promise.reject(new Error("openPopup unavailable"));
    opened.catch(function () {
      getSettings().then(function (settings) {
        openPopupWindow([], settings.from, settings.to, null, true);
      });
    });
    return;
  }
  if (info.menuItemId === "convert-default") {
    getSettings().then(function (settings) {
      convertSelectionText(text, tab, settings.from, settings.to, true, settings, info.frameId);
    });
    return;
  }
  if (info.menuItemId === "convert-page") {
    getSettings().then(function (settings) {
      return annotateActiveTab(settings.to, tab && tab.id);
    }).catch(function () { /* restricted page or tab changed */ });
    return;
  }
  var match = /^(?:from|to)-([A-Z]{3})-([A-Z]{3})$/.exec(info.menuItemId);
  if (match) {
    convertSelectionText(text, tab, match[1], match[2], false, null, info.frameId);
  }
});

chrome.commands.onCommand.addListener(function (command) {
  if (command !== "convert-selection") return;
  Promise.all([
    getSettings(),
    chrome.tabs.query({ active: true, currentWindow: true })
  ]).then(function (results) {
    var settings = results[0];
    var tab = results[1][0];
    if (!tab) return;
    var message = {
      type: "convertCurrentSelection",
      from: settings.from,
      to: settings.to,
      defaultFrom: settings.from,
      defaultTo: settings.to
    };
    // The selection may live in an iframe. Ask every frame, then
    // draw the card in the frame that holds the selection.
    chrome.scripting.executeScript({
      target: { tabId: tab.id, allFrames: true },
      func: function () { return String(window.getSelection() || ""); }
    }).then(function (results) {
      var hit = (results || []).filter(function (entry) {
        return entry && entry.result;
      })[0];
      showInTab(tab.id, message, [], settings.from, settings.to,
        hit ? hit.frameId : undefined);
    }).catch(function () {
      showInTab(tab.id, message, [], settings.from, settings.to);
    });
  });
});


/* ---------------- Whole-page annotate-beside mode ----------------
 * Started only from the popup, under the same activeTab grant as the
 * card. Rates for every source currency are derived from the cached
 * daily table, so the page text never leaves the browser and no new
 * permission is needed. Automatic or per-site conversion would need
 * host permissions and is deliberately not offered.
 */
var annotateChain = Promise.resolve();
function annotateActiveTab(to, tabId) {
  var run = annotateChain.then(function () {
    return annotateActiveTabNow(to, tabId);
  });
  annotateChain = run.catch(function () {});
  return run;
}
function annotateActiveTabNow(to, tabId) {
  var tabPromise = typeof tabId === "number"
    ? chrome.tabs.get(tabId)
    : chrome.tabs.query({ active: true, currentWindow: true })
        .then(function (tabs) { return tabs && tabs[0]; });
  return tabPromise
    .then(function (tab) {
      if (!tab || !tab.id) throw new Error("No active tab");
      var codes = CurrencyLib.CODES.filter(function (code) {
        return code !== to;
      });
      return Promise.all(codes.map(function (code) {
        return getRate(code, to).then(function (result) {
          return { code: code, result: result };
        }).catch(function () { return null; });
      })).then(function (entries) {
        var rates = {};
        var dates = [];
        var stale = false;
        entries.forEach(function (entry) {
          if (!entry) return;
          rates[entry.code] = entry.result.rate;
          if (entry.result.date) dates.push(entry.result.date);
          if (entry.result.stale) stale = true;
        });
        if (!Object.keys(rates).length) {
          throw new Error("No rates available");
        }
        dates.sort();
        var message = {
          type: "annotatePage",
          to: to,
          rates: rates,
          date: dates.length ? dates[0] : null,
          stale: stale
        };
        return chrome.tabs.get(tab.id).then(function (current) {
          if (!current || current.url !== tab.url) {
            throw new Error("Tab changed");
          }
          return injectAll();
        });
        function injectAll() {
        var inject = function (allFrames) {
          return chrome.scripting.executeScript({
            target: { tabId: tab.id, allFrames: allFrames },
            files: ["lib.js", "content.js"]
          });
        };
        return inject(true).catch(function () {
          // A restricted subframe can reject the whole injection;
          // the top frame alone still covers most pages.
          return inject(false);
        }).then(function (results) {
          var frameIds = (results || []).map(function (entry) {
            return entry.frameId;
          });
          if (!frameIds.length) frameIds = [0];
          return Promise.all(frameIds.map(function (frameId) {
            return chrome.tabs.sendMessage(tab.id, message,
              { frameId: frameId }).catch(function () { return null; });
          }));
        }).then(function (responses) {
          var ok = responses.filter(function (response) {
            return response && response.ok;
          });
          if (!ok.some(function (response) { return response.top; })) {
            // Chips without the top-frame bar would strand the user
            // with no Turn off. Clear any partial frame instead.
            chrome.tabs.sendMessage(tab.id,
              { type: "annotatePageOff" }).catch(function () {});
            throw new Error("Page cannot be annotated");
          }
          var total = ok.reduce(function (sum, response) {
            return sum + (response.count || 0);
          }, 0);
          // The floating bar lives in the top frame but should
          // report the all-frames total the popup shows.
          chrome.tabs.sendMessage(tab.id,
            { type: "annotatePageCount", count: total },
            { frameId: 0 }).catch(function () {});
          return {
            count: total,
            capped: ok.some(function (response) {
              return response.capped;
            }),
            frames: ok.length
          };
        });
        }
      });
    });
}

/* ---------------- Messages from the card and popup ---------------- */

var settingsChain = Promise.resolve();

chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
  if (!message || !message.type) return false;
  // Only this extension's own pages and content scripts may ask.
  if (!sender || sender.id !== chrome.runtime.id) return false;

  if (message.type === "getRate") {
    getRate(message.from, message.to)
      .then(function (result) { sendResponse({ ok: true, result: result }); })
      .catch(function () {
        sendResponse({
          ok: false,
          error: t("rateError", [],
            "Could not fetch an exchange rate. Check your connection and try again.")
        });
      });
    return true;
  }

  if (message.type === "annotatePage") {
    // Started from the popup or from the conversion card drawn on the
    // active tab. A web page itself cannot reach this listener, and a
    // content script from another extension fails the sender id check.
    var fromPopup = !sender.tab && sender.url &&
      sender.url.indexOf(chrome.runtime.getURL("popup.html")) === 0;
    var fromCard = Boolean(sender.tab && sender.tab.id);
    if ((!fromPopup && !fromCard) ||
        CurrencyLib.CODES.indexOf(message.to) === -1) {
      sendResponse({ ok: false,
        error: t("pageConvertUnavailable", [],
          "Price conversion is not available on this page.") });
      return false;
    }
    annotateActiveTab(message.to, fromCard ? sender.tab.id : undefined)
      .then(function (result) {
        sendResponse({ ok: true, result: result });
      }).catch(function () {
        sendResponse({ ok: false,
          error: t("pageConvertUnavailable", [],
            "Price conversion is not available on this page.") });
      });
    return true;
  }

  if (message.type === "pageAnnotateOff") {
    // The floating bar's Turn off: clear chips in every frame of
    // that tab, not only the frame that held the bar.
    if (sender.tab && sender.tab.id) {
      chrome.tabs.sendMessage(sender.tab.id,
        { type: "annotatePageOff" }).catch(function () {});
    }
    sendResponse({ ok: true });
    return false;
  }

  if (message.type === "getSettings") {
    getSettings().then(function (settings) {
      // Content scripts never need the rate server URL, which may
      // carry a token. Only extension pages receive it.
      if (sender.tab) settings = {
        from: settings.from, to: settings.to, rateUrl: ""
      };
      sendResponse({ ok: true, settings: settings });
    });
    return true;
  }

  if (message.type === "setSettings") {
    settingsChain = settingsChain.then(function () {
      return applySettings(message, sender, sendResponse);
    });
    return true;
  }

  return false;
});

function applySettings(message, sender, sendResponse) {
    // Partial updates are allowed: the card and popup send only the pair,
    // the popup settings also send the rate source. Anything omitted keeps
    // its current value.
    return getSettings().then(function (current) {
      // A custom rate server must be a plain http(s) URL. Anything else
      // (file:, data:, credentials in the URL) is refused outright.
      // Only the popup may change the rate server, never a content
      // script running in a web page.
      if (typeof message.rateUrl === "string" &&
          message.rateUrl !== current.rateUrl &&
          (sender.tab || !sender.url ||
           sender.url.indexOf(chrome.runtime.getURL("popup.html")) !== 0)) {
        sendResponse({ ok: false });
        return;
      }
      if (typeof message.rateUrl === "string" &&
          message.rateUrl.trim().length > 2048) {
        sendResponse({ ok: false });
        return;
      }
      if (typeof message.rateUrl === "string" && message.rateUrl.trim()) {
        var parsed = null;
        try { parsed = new URL(message.rateUrl.trim()); } catch (e) { /* invalid */ }
        if (!parsed || (parsed.protocol !== "https:" &&
            parsed.protocol !== "http:") || parsed.username ||
            parsed.password) {
          sendResponse({ ok: false });
          return;
        }
      }
      var next = {
        from: CurrencyLib.CODES.indexOf(message.from) !== -1
          ? message.from : current.from,
        to: CurrencyLib.CODES.indexOf(message.to) !== -1
          ? message.to : current.to,
        rateUrl: typeof message.rateUrl === "string"
          ? message.rateUrl.trim() : current.rateUrl
      };
      var pairChanged = next.from !== current.from || next.to !== current.to;
      return chrome.storage.sync.set(next)
        .then(function () {
          settingsCache = Object.assign({}, next);
          return pairChanged ? createMenus(next) : null;
        })
        .then(function () { sendResponse({ ok: true, settings: next }); });
    }).catch(function () { sendResponse({ ok: false }); });
}

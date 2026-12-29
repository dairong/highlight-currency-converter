(function () {
  "use strict";

  var amountInput = document.getElementById("amount");
  var fromSelect = document.getElementById("from");
  var toSelect = document.getElementById("to");
  var swapButton = document.getElementById("swap");
  var convertedEl = document.getElementById("converted");
  var rateLineEl = document.getElementById("rate-line");
  var copyButton = document.getElementById("copy");
  var makeDefaultButton = document.getElementById("make-default");
  var statusEl = document.getElementById("status");
  var rateUrlInput = document.getElementById("rate-url");
  var saveRateUrlButton = document.getElementById("save-rate-url");
  var advancedEl = document.getElementById("advanced");
  var shortcutNoteEl = document.getElementById("shortcut-note");
  var shortcutValueEl = document.getElementById("shortcut-value");
  var changeShortcutButton = document.getElementById("change-shortcut");
  var shortcutStatusEl = document.getElementById("shortcut-status");
  var diagnosticsButton = document.getElementById("copy-diagnostics");
  var convertPageButton = document.getElementById("convert-page");
  var pageStatusEl = document.getElementById("page-status");

  var defaults = { from: "CAD", to: "USD" };
  var lastConvertedText = "";
  var debounceTimer = null;
  var requestSeq = 0;
  var userInteracted = false;
  var customRateServer = false;

  function t(key, substitutions, fallback) {
    return CurrencyLib.t(key, substitutions, fallback);
  }

  // Localize the static popup text and set language and direction, so
  // RTL locales mirror the layout instead of fighting it.
  document.documentElement.lang = CurrencyLib.uiLocale();
  document.documentElement.dir = CurrencyLib.bidiDir();
  document.title = t("appName", [], "Highlight Currency Converter");
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = t(el.getAttribute("data-i18n"), [], el.textContent);
  });
  document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
    el.title = t(el.getAttribute("data-i18n-title"), [], el.title);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
    el.setAttribute("aria-label",
      t(el.getAttribute("data-i18n-aria"), [], el.getAttribute("aria-label")));
  });
  var shortcutText = "…";
  var shortcutAssigned = null;
  function renderShortcutNote() {
    if (shortcutAssigned) {
      shortcutNoteEl.textContent = t("shortcutNote", [shortcutText],
        "Highlight a price, right-click to convert it, or press $1.");
      shortcutValueEl.setAttribute("dir", "ltr");
    } else {
      shortcutNoteEl.textContent = t("shortcutNoteUnassigned", [],
        "Highlight a price and right-click to convert it. " +
        "No keyboard shortcut is assigned yet.");
      shortcutValueEl.removeAttribute("dir");
    }
    shortcutValueEl.textContent = shortcutText;
  }
  renderShortcutNote();

  CurrencyLib.fillCurrencySelect(fromSelect, true);
  CurrencyLib.fillCurrencySelect(toSelect, true);

  function setStatus(text, isError) {
    statusEl.textContent = text || "";
    statusEl.className = "status" + (isError ? " error" : "");
  }

  function refreshDefaultUi() {
    var isDefault = fromSelect.value === defaults.from &&
      toSelect.value === defaults.to;
    makeDefaultButton.disabled = isDefault;
    makeDefaultButton.textContent = isDefault
      ? t("defaultPair", [], "Default pair")
      : t("makeDefault", [], "Make default");
    convertPageButton.textContent = t("convertPageTo", [toSelect.value],
      "Convert prices on this page to $1");
  }

  function convert() {
    var seq = ++requestSeq;
    var amount = CurrencyLib.parseAmount(amountInput.value);
    var from = fromSelect.value;
    var to = toSelect.value;
    refreshDefaultUi();

    if (amount === null) {
      setStatus("");
      convertedEl.textContent = t("enterAmount", [], "Enter an amount");
      rateLineEl.textContent = "";
      copyButton.disabled = true;
      lastConvertedText = "";
      return;
    }

    convertedEl.textContent = t("converting", [], "Converting...");
    chrome.runtime.sendMessage(
      { type: "getRate", from: from, to: to },
      function (response) {
        if (seq !== requestSeq) return;
        if (chrome.runtime.lastError || !response || !response.ok) {
          convertedEl.textContent = t("noRate", [], "No rate available");
          rateLineEl.textContent = "";
          copyButton.disabled = true;
          setStatus(
            (response && response.error) ||
              t("rateError", [],
                "Could not fetch an exchange rate. Check your connection and try again."),
            true
          );
          return;
        }
        setStatus("");
        var result = response.result;
        // Display may use power notation for very long amounts;
        // Copy keeps the full precise value.
        lastConvertedText =
          CurrencyLib.formatMoney(amount * result.rate, to, true);
        convertedEl.textContent =
          CurrencyLib.formatMoney(amount * result.rate, to);
        rateLineEl.textContent = CurrencyLib.formatRateLine(
          from, to, result.rate, result.date,
          result.stale
            ? t("lastSavedRateShort", [], "last saved rate") : null);
        copyButton.disabled = false;
      }
    );
  }

  function scheduleConvert() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(convert, 180);
  }

  amountInput.addEventListener("input", function () {
    userInteracted = true;
    // Typing a marked amount ("\u20ac100") sets the from currency,
    // matching what highlighted text does.
    var detected = CurrencyLib.detectCurrency(amountInput.value);
    if (detected) fromSelect.value = detected;
    scheduleConvert();
  });
  fromSelect.addEventListener("change", function () {
    userInteracted = true;
    convert();
  });
  toSelect.addEventListener("change", function () {
    userInteracted = true;
    convert();
  });
  swapButton.addEventListener("click", function () {
    userInteracted = true;
    var from = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = from;
    convert();
  });

  makeDefaultButton.addEventListener("click", function () {
    chrome.runtime.sendMessage(
      { type: "setSettings", from: fromSelect.value, to: toSelect.value },
      function (response) {
        if (chrome.runtime.lastError || !response || !response.ok) {
          setStatus(t("couldNotSaveDefault", [],
          "Could not save your default pair."), true);
          return;
        }
        defaults = { from: response.settings.from, to: response.settings.to };
        refreshDefaultUi();
        setStatus(t("defaultPairSaved", [defaults.from, defaults.to],
          "Default pair saved: $1 \u2192 $2."));
      }
    );
  });

  copyButton.addEventListener("click", function () {
    if (!lastConvertedText) return;
    navigator.clipboard.writeText(lastConvertedText).then(function () {
      copyButton.textContent = t("copied", [], "Copied");
      setTimeout(function () {
        copyButton.textContent = t("copy", [], "Copy");
      }, 1500);
    }).catch(function () {
      setStatus(t("copyFailedResult", [lastConvertedText],
        "Copy failed. The result is $1."), true);
    });
  });

  saveRateUrlButton.addEventListener("click", function () {
    chrome.runtime.sendMessage(
      { type: "setSettings", rateUrl: rateUrlInput.value.trim() },
      function (response) {
        if (chrome.runtime.lastError || !response || !response.ok) {
          setStatus(t("couldNotSaveRateServer", [],
          "Could not save the rate server."), true);
          return;
        }
        customRateServer = Boolean(response.settings.rateUrl);
        if (!response.settings.rateUrl) {
          setStatus(t("usingDefaultRateSource", [],
            "Using the default rate source."));
          convert();
          return;
        }
        // Verify the server actually answers before claiming success;
        // fallback would otherwise mask a broken custom server.
        chrome.runtime.sendMessage(
          { type: "getRate", from: fromSelect.value, to: toSelect.value },
          function (rateResponse) {
            var source = rateResponse && rateResponse.ok &&
              rateResponse.result.source;
            setStatus(source === "custom"
              ? t("rateServerSaved", [], "Rate server saved.")
              : t("rateServerUnreachable", [],
                  "Rate server saved, but it did not answer. " +
                  "Using the default rate source for now."),
              source !== "custom");
            convert();
          });
      }
    );
  });

  function prefillFromSelection() {
    if (!chrome.tabs || !chrome.scripting) return;
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (chrome.runtime.lastError || !tabs || !tabs[0]) return;
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id, allFrames: true },
        func: function () { return String(window.getSelection() || ""); }
      }, function (results) {
        if (chrome.runtime.lastError || !results) return;
        // Never overwrite what the user has already typed or chosen.
        if (userInteracted) return;
        var hit = results.filter(function (entry) {
          return entry && entry.result;
        })[0];
        var text = hit ? hit.result : "";
        var amount = CurrencyLib.parseAmount(text);
        if (amount === null) return;
        amountInput.value = String(amount);
        var detected = CurrencyLib.detectCurrency(text);
        if (detected) fromSelect.value = detected;
        convert();
      });
    });
  }

  function init(settings) {
    defaults = { from: settings.from || "CAD", to: settings.to || "USD" };
    rateUrlInput.value = settings.rateUrl || "";
    customRateServer = Boolean(settings.rateUrl);
    var params = new URLSearchParams(window.location.search);
    fromSelect.value = CurrencyLib.CODES.indexOf(params.get("from")) !== -1
      ? params.get("from") : defaults.from;
    toSelect.value = CurrencyLib.CODES.indexOf(params.get("to")) !== -1
      ? params.get("to") : defaults.to;
    refreshDefaultUi();

    if (params.get("error")) setStatus(params.get("error"), true);
    if (params.get("settings")) advancedEl.open = true;
    if (chrome.storage && chrome.storage.session) {
      chrome.storage.session.get("openSettingsAt", function (stored) {
        if (stored && stored.openSettingsAt &&
            Date.now() - stored.openSettingsAt < 10000) {
          advancedEl.open = true;
          chrome.storage.session.remove("openSettingsAt");
        }
      });
    }
    if (params.get("amount")) {
      amountInput.value = params.get("amount");
      convert();
    } else {
      prefillFromSelection();
    }
    amountInput.focus();
    amountInput.select();
  }

  // Show the shortcut Chrome actually assigned, which can differ from the
  // suggested one if another extension claimed it first. Chrome owns
  // shortcut assignment, so Settings links to Chrome's own page and
  // re-reads the value whenever this popup regains focus.
  function refreshShortcut() {
    if (!chrome.commands || !chrome.commands.getAll) return;
    chrome.commands.getAll(function (commands) {
      if (chrome.runtime.lastError) return;
      var command = (commands || []).filter(function (entry) {
        return entry.name === "convert-selection";
      })[0];
      if (!command) return;
      shortcutAssigned = Boolean(command.shortcut);
      shortcutText = command.shortcut || t("shortcutNotAssigned", [],
        "Not assigned");
      renderShortcutNote();
    });
  }
  refreshShortcut();
  window.addEventListener("focus", refreshShortcut);
  window.addEventListener("pageshow", refreshShortcut);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) refreshShortcut();
  });

  function copyShortcutSettingsAddress() {
    function failed() {
      shortcutStatusEl.textContent = t("shortcutOpenFailed", [],
        "Could not open shortcut settings. Paste " +
        "chrome://extensions/shortcuts into Chrome.");
      shortcutStatusEl.className = "status error";
    }
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      failed();
      return;
    }
    try {
      navigator.clipboard.writeText("chrome://extensions/shortcuts")
        .then(function () {
          shortcutStatusEl.textContent = t("shortcutAddressCopied", [],
            "Shortcut settings address copied: " +
            "chrome://extensions/shortcuts");
          shortcutStatusEl.className = "status";
        }).catch(failed);
    } catch (error) {
      failed();
    }
  }

  changeShortcutButton.addEventListener("click", function () {
    if (!chrome.tabs || !chrome.tabs.create) {
      copyShortcutSettingsAddress();
      return;
    }
    try {
      chrome.tabs.create({ url: "chrome://extensions/shortcuts" },
        function () {
          if (chrome.runtime.lastError) copyShortcutSettingsAddress();
        });
    } catch (error) {
      copyShortcutSettingsAddress();
    }
  });

  // Whole-page annotate-beside mode: manual, per page, originals
  // untouched. The background injects under the same activeTab grant
  // as the card; Turn off lives in the floating bar on the page.
  convertPageButton.addEventListener("click", function () {
    convertPageButton.disabled = true;
    pageStatusEl.textContent = t("converting", [], "Converting...");
    pageStatusEl.className = "status";
    var target = toSelect.value;
    chrome.runtime.sendMessage(
      { type: "annotatePage", to: target },
      function (response) {
        convertPageButton.disabled = false;
        if (chrome.runtime.lastError || !response || !response.ok) {
          pageStatusEl.textContent = (response && response.error) ||
            t("pageConvertUnavailable", [],
              "Price conversion is not available on this page.");
          pageStatusEl.className = "status error";
          return;
        }
        pageStatusEl.textContent = t("pagePricesConverted",
          [String(response.result.count), target],
          "$1 prices converted to $2.") +
          (response.result.capped ? " +" : "");
        pageStatusEl.className = "status";
      }
    );
  });

  // A diagnostics block the user can paste into a problem report. It
  // contains no highlighted text and no amounts, by design.
  diagnosticsButton.addEventListener("click", function () {
    var chromeVersion = (navigator.userAgent.match(/Chrome\/[\d.]+/) || [""])[0];
    var lines = [
      "Highlight Currency Converter " +
        chrome.runtime.getManifest().version,
      chromeVersion || "Chrome version unknown",
      "Custom rate server: " + (customRateServer ? "yes" : "no"),
      "Default pair: " + defaults.from + " to " + defaults.to,
      "Current pair: " + fromSelect.value + " to " + toSelect.value,
      "Rate line: " + (rateLineEl.textContent || "none yet"),
      // Never the status text itself: after a failed copy it contains
      // the converted amount, which diagnostics must not carry.
      "Status: " + (statusEl.className.indexOf("error") !== -1
        ? "error shown" : "none")
    ];
    navigator.clipboard.writeText(lines.join("\n")).then(function () {
      setStatus(t("diagnosticsCopied", [], "Diagnostics copied."));
    }).catch(function () {
      setStatus(t("copyFailed", [], "Copy failed"), true);
    });
  });

  chrome.runtime.sendMessage({ type: "getSettings" }, function (response) {
    if (chrome.runtime.lastError || !response || !response.ok) {
      init({ from: "CAD", to: "USD" });
    } else {
      init(response.settings);
    }
  });
})();

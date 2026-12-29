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
  var shortcutEl = document.getElementById("shortcut");
  var diagnosticsButton = document.getElementById("copy-diagnostics");

  var defaults = { from: "CAD", to: "USD" };
  var lastConvertedText = "";
  var debounceTimer = null;
  var requestSeq = 0;

  CurrencyLib.fillCurrencySelect(fromSelect, false);
  CurrencyLib.fillCurrencySelect(toSelect, false);

  function setStatus(text, isError) {
    statusEl.textContent = text || "";
    statusEl.className = "status" + (isError ? " error" : "");
  }

  function refreshDefaultUi() {
    var isDefault = fromSelect.value === defaults.from &&
      toSelect.value === defaults.to;
    makeDefaultButton.disabled = isDefault;
    makeDefaultButton.textContent = isDefault ? "Default pair" : "Make default";
  }

  function convert() {
    var seq = ++requestSeq;
    var amount = CurrencyLib.parseAmount(amountInput.value);
    var from = fromSelect.value;
    var to = toSelect.value;
    refreshDefaultUi();

    if (amount === null) {
      convertedEl.textContent = "Enter an amount";
      rateLineEl.textContent = "";
      copyButton.disabled = true;
      lastConvertedText = "";
      return;
    }

    convertedEl.textContent = "Converting...";
    chrome.runtime.sendMessage(
      { type: "getRate", from: from, to: to },
      function (response) {
        if (seq !== requestSeq) return;
        if (chrome.runtime.lastError || !response || !response.ok) {
          convertedEl.textContent = "No rate available";
          rateLineEl.textContent = "";
          copyButton.disabled = true;
          setStatus(
            (response && response.error) ||
              "Could not fetch an exchange rate. Check your connection.",
            true
          );
          return;
        }
        setStatus("");
        var result = response.result;
        lastConvertedText = CurrencyLib.formatMoney(amount * result.rate, to);
        convertedEl.textContent = lastConvertedText;
        var line = "1 " + from + " = " +
          CurrencyLib.formatRate(result.rate) + " " + to;
        if (result.date) line += " \u00b7 " + result.date;
        if (result.stale) line += " \u00b7 last saved rate";
        rateLineEl.textContent = line;
        copyButton.disabled = false;
      }
    );
  }

  function scheduleConvert() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(convert, 180);
  }

  amountInput.addEventListener("input", scheduleConvert);
  fromSelect.addEventListener("change", convert);
  toSelect.addEventListener("change", convert);
  swapButton.addEventListener("click", function () {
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
          setStatus("Could not save your default pair.", true);
          return;
        }
        defaults = { from: response.settings.from, to: response.settings.to };
        refreshDefaultUi();
        setStatus("Default pair saved: " + defaults.from +
          " \u2192 " + defaults.to + ".");
      }
    );
  });

  copyButton.addEventListener("click", function () {
    if (!lastConvertedText) return;
    navigator.clipboard.writeText(lastConvertedText).then(function () {
      copyButton.textContent = "Copied";
      setTimeout(function () { copyButton.textContent = "Copy"; }, 1500);
    }).catch(function () {
      setStatus("Copy failed. The result is " + lastConvertedText + ".", true);
    });
  });

  saveRateUrlButton.addEventListener("click", function () {
    chrome.runtime.sendMessage(
      { type: "setSettings", rateUrl: rateUrlInput.value.trim() },
      function (response) {
        if (chrome.runtime.lastError || !response || !response.ok) {
          setStatus("Could not save the rate server.", true);
          return;
        }
        setStatus(response.settings.rateUrl
          ? "Rate server saved."
          : "Using the default rate source.");
        convert();
      }
    );
  });

  function prefillFromSelection() {
    if (!chrome.tabs || !chrome.scripting) return;
    chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
      if (chrome.runtime.lastError || !tabs || !tabs[0]) return;
      chrome.scripting.executeScript({
        target: { tabId: tabs[0].id },
        func: function () { return String(window.getSelection() || ""); }
      }, function (results) {
        if (chrome.runtime.lastError || !results || !results[0]) return;
        var text = results[0].result || "";
        var amount = CurrencyLib.parseAmount(text);
        if (amount === null) return;
        amountInput.value = String(amount);
        var detected = CurrencyLib.detectCurrency(text);
        if (detected && detected !== toSelect.value) {
          fromSelect.value = detected;
        }
        convert();
      });
    });
  }

  function init(settings) {
    defaults = { from: settings.from || "CAD", to: settings.to || "USD" };
    rateUrlInput.value = settings.rateUrl || "";
    var params = new URLSearchParams(window.location.search);
    fromSelect.value = CurrencyLib.CODES.indexOf(params.get("from")) !== -1
      ? params.get("from") : defaults.from;
    toSelect.value = CurrencyLib.CODES.indexOf(params.get("to")) !== -1
      ? params.get("to") : defaults.to;
    refreshDefaultUi();

    if (params.get("error")) setStatus(params.get("error"), true);
    if (params.get("settings")) advancedEl.open = true;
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
  // suggested one if another extension claimed it first.
  if (chrome.commands && chrome.commands.getAll) {
    chrome.commands.getAll(function (commands) {
      var command = (commands || []).filter(function (entry) {
        return entry.name === "convert-selection";
      })[0];
      if (command && command.shortcut) {
        shortcutEl.textContent = command.shortcut;
      } else if (command) {
        shortcutEl.textContent =
          "not assigned yet, set one at chrome://extensions/shortcuts";
      }
    });
  }

  // A diagnostics block the user can paste into a problem report. It
  // contains no highlighted text and no amounts, by design.
  diagnosticsButton.addEventListener("click", function () {
    var chromeVersion = (navigator.userAgent.match(/Chrome\/[\d.]+/) || [""])[0];
    var lines = [
      "Highlight Currency Converter " +
        chrome.runtime.getManifest().version,
      chromeVersion || navigator.userAgent,
      "Default pair: " + defaults.from + " to " + defaults.to,
      "Current pair: " + fromSelect.value + " to " + toSelect.value,
      "Rate line: " + (rateLineEl.textContent || "none yet"),
      "Status: " + (statusEl.textContent || "none")
    ];
    navigator.clipboard.writeText(lines.join("\n")).then(function () {
      setStatus("Diagnostics copied.");
    }).catch(function () {
      setStatus("Copy failed.", true);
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

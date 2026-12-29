/*
 * Content script: draws the conversion card next to the highlighted price.
 * It does nothing at all until the context menu or keyboard shortcut asks
 * it to, and it never modifies the page itself. The card lives in a shadow
 * DOM so the site's styles cannot break it and its styles cannot leak out.
 *
 * The card skeleton is built once and updated in place, so changing
 * currencies never reparses the stylesheet or rebuilds the dropdowns.
 */
(function () {
  "use strict";

  if (window.__highlightCurrencyConverterInjected) return;
  window.__highlightCurrencyConverterInjected = true;

  var HOST_ID = "highlight-currency-converter-host-" +
    Math.random().toString(36).slice(2, 10);
  var state = null;
  var originalRange = null;
  var els = null;
  var loadSeq = 0;

  var STYLES = `
:host { all: initial; }
.card {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #ffffff; color: #17202a;
  border: 1px solid rgba(23, 32, 42, 0.14); border-radius: 14px;
  box-shadow: 0 14px 44px rgba(10, 20, 35, 0.28), 0 2px 8px rgba(10, 20, 35, 0.16);
  padding: 14px 16px 12px; width: min(300px, calc(100vw - 20px)); box-sizing: border-box;
  max-height: calc(100vh - 20px); overflow-y: auto;
  animation: pop 140ms ease-out;
}
@keyframes pop { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
.top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
.pair-row { display: flex; align-items: center; gap: 6px; }
.pair-row select { font-family: inherit; font-size: 13px; font-weight: 700; color: #0f766e;
  background: #eef7f5; border: 1px solid rgba(15, 118, 110, 0.35); border-radius: 8px;
  padding: 3px 4px; cursor: pointer; }
.pair-arrow { color: #7a8794; font-size: 13px; }
.close { border: 0; background: transparent; color: #7a8794; font-size: 18px; line-height: 1;
  cursor: pointer; padding: 0 2px; margin: -2px -4px 0 0; }
.close:hover { color: #17202a; }
.rows { margin-top: 6px; }
.row { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; padding: 3px 0; }
.from { font-size: 14px; color: #5b6b7a; white-space: nowrap; }
.arrow { color: #b3bec9; font-size: 13px; }
.to { font-size: 22px; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap; }
.rows.many .to { font-size: 17px; }
.meta { margin-top: 8px; font-size: 12px; line-height: 1.45; color: #7a8794; }
.error { font-size: 14px; line-height: 1.5; padding: 4px 0 2px; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.card[dir="rtl"] .pair-arrow, .card[dir="rtl"] .arrow { display: inline-block; transform: scaleX(-1); }
button.action { flex: 1 1 auto; min-width: 0; overflow-wrap: break-word; border: 1px solid rgba(23, 32, 42, 0.16); background: #f4f7f9;
  color: #17202a; border-radius: 9px; padding: 7px 10px; font-size: 13px; font-weight: 600;
  cursor: pointer; font-family: inherit; }
button.action:hover { background: #e8eff3; }
.spinner { width: 18px; height: 18px; margin: 10px 0 6px; border-radius: 50%;
  border: 2.5px solid #dce6ec; border-top-color: #0f766e; animation: spin 700ms linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
@media (prefers-color-scheme: dark) {
  .card { background: #1c242e; color: #eef3f7; border-color: rgba(255,255,255,0.14);
    box-shadow: 0 14px 44px rgba(0,0,0,0.55), 0 2px 8px rgba(0,0,0,0.4); }
  .pair-row select { color: #2dd4bf; background: #17302c; border-color: rgba(45, 212, 191, 0.4); }
  .from { color: #9fb0bf; }
  .meta { color: #8b9bab; }
  .close { color: #8b9bab; } .close:hover { color: #eef3f7; }
  button.action { background: #28333f; color: #eef3f7; border-color: rgba(255,255,255,0.16); }
  button.action:hover { background: #323f4d; }
  .spinner { border-color: #33424f; border-top-color: #2dd4bf; }
}`;

  function t(key, substitutions, fallback) {
    return CurrencyLib.t(key, substitutions, fallback);
  }

  // Viewport rect of the highlighted text itself. getClientRects gives
  // one rect per line fragment, so a price inside a tall padded row or
  // a multi-line selection anchors to the text, not to a tall container
  // or line box the bounding rect can include.
  function selectionRect() {
    var selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      return null;
    }
    var rects = selection.getRangeAt(0).getClientRects();
    // Sanity-filter fragments. A range can report container-sized or
    // empty fragments alongside the tight text fragment; taking the
    // union left then anchors the card to the container edge, which
    // put it at the far left of a wide page while the price sat at
    // the right. When a tight fragment exists, ignore the rest.
    var tight = [];
    var usable = [];
    for (var i = 0; i < rects.length; i++) {
      if (rects[i].width <= 0 || rects[i].height <= 0) continue;
      usable.push(rects[i]);
      if (rects[i].width <= 480 && rects[i].height <= 64) {
        tight.push(rects[i]);
      }
    }
    var chosen = tight.length ? tight : usable;
    var left = Infinity, right = -Infinity;
    var top = Infinity, bottom = -Infinity;
    for (var j = 0; j < chosen.length; j++) {
      left = Math.min(left, chosen[j].left);
      right = Math.max(right, chosen[j].right);
      top = Math.min(top, chosen[j].top);
      bottom = Math.max(bottom, chosen[j].bottom);
    }
    if (bottom === -Infinity) return null;
    return { left: left, right: right, top: top, bottom: bottom };
  }

  /*
   * Adjacent currency context. When the user highlights only the
   * number ("40,950" without the ¥), look at the page text touching
   * the selection for a currency marker, allowing spaces (including
   * non-breaking spaces) and neighboring inline elements between the
   * marker and the number. If one is found, grow the visible
   * highlight to include it and report its currency. Block
   * boundaries and line breaks stop the search, so a marker in
   * another cell or paragraph never counts.
   */
  var BLOCK_TAGS = {
    ADDRESS: 1, ARTICLE: 1, ASIDE: 1, BLOCKQUOTE: 1, BODY: 1, DD: 1,
    DIV: 1, DL: 1, DT: 1, FIELDSET: 1, FIGCAPTION: 1, FIGURE: 1,
    FOOTER: 1, FORM: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1,
    HEADER: 1, HR: 1, LI: 1, MAIN: 1, NAV: 1, OL: 1, P: 1, PRE: 1,
    SECTION: 1, TABLE: 1, TD: 1, TH: 1, TR: 1, UL: 1
  };

  function blockRoot(node) {
    var element = node && node.nodeType === 1 ? node : node && node.parentElement;
    while (element && !BLOCK_TAGS[element.tagName]) {
      element = element.parentElement;
    }
    return element || document.body;
  }

  // Text segments touching one side of the range, nearest first in
  // collection, returned in document order with node offsets so the
  // selection can be expanded across inline element boundaries.
  function contextSegments(range, side) {
    var root = blockRoot(range.commonAncestorContainer);
    if (!root) return [];
    var walker = document.createTreeWalker(
      root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    var anchor = side === "before" ? range.startContainer : range.endContainer;
    if (!root.contains(anchor)) return [];
    walker.currentNode = anchor;
    var segments = [];
    var total = 0;
    var node;
    // The anchor text node itself contributes the part outside the
    // selection on this side.
    if (anchor.nodeType === 3) {
      var start = side === "before" ? 0 : range.endOffset;
      var end = side === "before" ? range.startOffset : anchor.length;
      if (end > start) {
        segments.push({ node: anchor, start: start, end: end });
        total += end - start;
      }
    }
    // Bound nodes visited as well as characters collected: empty,
    // hidden, and element nodes do not grow total, so a selection
    // beside thousands of them would walk to the block boundary,
    // with a visibility check per text node.
    var visited = 0;
    while (total < 64 && visited++ < 256 &&
        (node = side === "before" ? walker.previousNode()
                                  : walker.nextNode())) {
      if (node.nodeType === 1) {
        if (node.tagName === "BR" || BLOCK_TAGS[node.tagName]) break;
        continue;
      }
      if (!node.length) continue;
      // Hidden, script, or style text touching the selection must not
      // supply a currency marker the user never saw.
      var parent = node.parentElement;
      if (!parent || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(parent.tagName)) {
        continue;
      }
      if (parent.checkVisibility &&
          !parent.checkVisibility({ checkOpacity: false,
            checkVisibilityCSS: true })) {
        continue;
      }
      // Skip text inside the selection itself. This matters when the
      // range boundaries sit on an element (selectNodeContents and
      // some real selections do this): the walker then steps into
      // the selected text before reaching the context beyond it.
      if (side === "after" && range.comparePoint(node, node.length) <= 0) {
        continue;
      }
      if (side === "before" && range.comparePoint(node, 0) >= 0) {
        continue;
      }
      segments.push({ node: node, start: 0, end: node.length });
      total += node.length;
    }
    if (side === "before") segments.reverse();
    // Trim to the 64 characters nearest the selection.
    var excess = total - 64;
    while (excess > 0 && segments.length) {
      var index = side === "before" ? 0 : segments.length - 1;
      var segment = segments[index];
      var length = segment.end - segment.start;
      if (length <= excess) {
        excess -= length;
        segments.splice(index, 1);
      } else if (side === "before") {
        segment.start += excess;
        excess = 0;
      } else {
        segment.end -= excess;
        excess = 0;
      }
    }
    return segments;
  }

  function segmentsText(segments) {
    return segments.map(function (segment) {
      return segment.node.data.slice(segment.start, segment.end);
    }).join("");
  }

  function expandToAdjacentCurrency() {
    var selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      return null;
    }
    var range = selection.getRangeAt(0).cloneRange();
    var before = contextSegments(range, "before");
    var after = contextSegments(range, "after");
    var found = CurrencyLib.detectAdjacentCurrency(
      segmentsText(before), segmentsText(after));
    if (!found) return null;

    // Grow the range by the marker length on its side, walking the
    // collected segments so inline element boundaries are crossed.
    var remaining = found.length;
    if (found.side === "before") {
      for (var i = before.length - 1; i >= 0 && remaining > 0; i--) {
        var segment = before[i];
        var length = segment.end - segment.start;
        if (remaining >= length) {
          range.setStart(segment.node, segment.start);
          remaining -= length;
        } else {
          range.setStart(segment.node, segment.end - remaining);
          remaining = 0;
        }
      }
    } else {
      for (var j = 0; j < after.length && remaining > 0; j++) {
        var afterSegment = after[j];
        var afterLength = afterSegment.end - afterSegment.start;
        if (remaining >= afterLength) {
          range.setEnd(afterSegment.node, afterSegment.end);
          remaining -= afterLength;
        } else {
          range.setEnd(afterSegment.node, afterSegment.start + remaining);
          remaining = 0;
        }
      }
    }
    originalRange = selection.getRangeAt(0).cloneRange();
    selection.removeAllRanges();
    selection.addRange(range);
    return found.code;
  }

  function removeCard() {
    if (els && els.host) els.host.remove();
    // Undo the highlight expansion, restoring the user's selection.
    if (originalRange) {
      var selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(originalRange);
      }
      originalRange = null;
    }
    document.removeEventListener("mousedown", onOutsideClick, true);
    document.removeEventListener("keydown", onKeydown, true);
    window.removeEventListener("scroll", onScrollOrResize, true);
    window.removeEventListener("resize", onScrollOrResize);
    state = null;
    els = null;
  }

  function onOutsideClick(event) {
    if (els && event.target !== els.host) removeCard();
  }

  function onKeydown(event) {
    if (event.key === "Escape") removeCard();
  }

  // The card is fixed to the viewport, so on scroll or resize it must
  // follow the highlighted text. Re-read the live selection when it is
  // still there; otherwise keep the last anchor and let the card stay
  // where it was on screen.
  var positionQueued = false;
  function onScrollOrResize() {
    if (!state || !els || positionQueued) return;
    positionQueued = true;
    requestAnimationFrame(function () {
      positionQueued = false;
      if (!state || !els) return;
      var liveRect = selectionRect();
      if (liveRect) state.rect = liveRect;
      position(state.rect);
    });
  }

  function buildCard() {
    var host = document.createElement("div");
    host.id = HOST_ID;
    // Critical positioning with !important, so page CSS cannot move or
    // hide the card. Closed shadow root, so page scripts cannot read
    // the amounts or click the card's buttons.
    // Fixed, not absolute: absolute coordinates plus scroll offsets go
    // stale when the page scrolls or shifts layout between capture and
    // render, which left the card floating well below the price on
    // real booking pages. Fixed uses viewport coordinates directly.
    host.style.setProperty("position", "fixed", "important");
    host.style.setProperty("z-index", "2147483647", "important");
    host.style.setProperty("margin", "0", "important");
    host.style.setProperty("padding", "0", "important");
    host.style.setProperty("border", "0", "important");
    var root = host.attachShadow({ mode: "closed" });
    root.innerHTML =
      "<style>" + STYLES + "</style>" +
      '<div class="card" role="dialog" aria-live="polite" dir="' +
        CurrencyLib.bidiDir() + '" lang="' + CurrencyLib.uiLocale() +
        '" aria-label="' + escapeHtml(t("cardLabel", [], "Currency conversion")) + '">' +
      '<div class="top"><div class="pair-row">' +
      '<select data-role="from" aria-label="' +
        escapeHtml(t("convertFrom", [], "Convert from")) + '"></select>' +
      '<span class="pair-arrow">\u2192</span>' +
      '<select data-role="to" aria-label="' +
        escapeHtml(t("convertTo", [], "Convert to")) + '"></select></div>' +
      '<button class="close" data-action="close" aria-label="' +
        escapeHtml(t("close", [], "Close")) + '">\u00d7</button></div>' +
      '<div class="spinner" aria-label="' +
        escapeHtml(t("loading", [], "Loading")) + '"></div>' +
      '<div class="error"></div>' +
      '<div class="rows"></div>' +
      '<div class="meta"></div>' +
      '<div class="actions">' +
      '<button class="action" data-action="copy">' +
        escapeHtml(t("copy", [], "Copy")) + "</button>" +
      '<button class="action" data-action="swap">' +
        escapeHtml(t("swap", [], "Swap")) + "</button>" +
      '<button class="action" data-action="make-default">' +
        escapeHtml(t("makeDefault", [], "Make default")) + "</button>" +
      "</div></div>";
    document.documentElement.appendChild(host);
    document.addEventListener("mousedown", onOutsideClick, true);
    document.addEventListener("keydown", onKeydown, true);
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);

    els = {
      host: host,
      card: root.querySelector(".card"),
      pairRow: root.querySelector(".pair-row"),
      fromSelect: root.querySelector('select[data-role="from"]'),
      toSelect: root.querySelector('select[data-role="to"]'),
      spinner: root.querySelector(".spinner"),
      error: root.querySelector(".error"),
      rows: root.querySelector(".rows"),
      meta: root.querySelector(".meta"),
      actions: root.querySelector(".actions"),
      copyButton: root.querySelector('[data-action="copy"]'),
      makeDefaultButton: root.querySelector('[data-action="make-default"]')
    };
    CurrencyLib.fillCurrencySelect(els.fromSelect, true);
    CurrencyLib.fillCurrencySelect(els.toSelect, true);

    root.addEventListener("click", function (event) {
      var action = event.target.getAttribute &&
        event.target.getAttribute("data-action");
      if (action === "close") removeCard();
      else if (action === "swap") swap();
      else if (action === "copy") copyResult();
      else if (action === "make-default") makeDefault();
    });
    root.addEventListener("change", function (event) {
      if (!state) return;
      var role = event.target.getAttribute &&
        event.target.getAttribute("data-role");
      if (role === "from") state.from = event.target.value;
      else if (role === "to") state.to = event.target.value;
      else return;
      state.detected = null;
      state.copied = null;
      state.defaultSaved = null;
      loadRate();
    });
    return els;
  }

  function position(rect) {
    // Rendered size, not layout size: under a scaled ancestor the two
    // differ, and clamping must use what the user sees.
    var rendered = els.host.getBoundingClientRect();
    var cardWidth = rendered.width || els.card.offsetWidth || 300;
    var height = rendered.height || els.card.offsetHeight || 220;
    var margin = 10;
    var gap = 8;
    var left;
    var top;
    if (rect) {
      left = rect.left;
      // Below the highlighted text, flipping above when the measured
      // card will not fit below and there is room above.
      if (rect.bottom + gap + height <= window.innerHeight - margin) {
        top = rect.bottom + gap;
      } else if (rect.top - gap - height >= margin) {
        top = rect.top - gap - height;
      } else if (typeof rect.right === "number" &&
          rect.right + gap + cardWidth <= window.innerWidth - margin) {
        // Neither below nor above fits, as in a short iframe where
        // the card is nearly as tall as the frame. Clamping the
        // below position would pull the card up over the amount, so
        // sit beside it instead when there is horizontal room.
        left = rect.right + gap;
        top = rect.top;
      } else if (rect.left - gap - cardWidth >= margin) {
        left = rect.left - gap - cardWidth;
        top = rect.top;
      } else {
        top = rect.bottom + gap;
      }
    } else {
      left = Math.max(margin, (window.innerWidth - cardWidth) / 2);
      top = 80;
    }
    left = Math.max(margin,
      Math.min(left, window.innerWidth - cardWidth - margin));
    top = Math.max(margin,
      Math.min(top, window.innerHeight - height - margin));
    var desiredLeft = left;
    var desiredTop = top;
    els.host.style.setProperty("transform", "none", "important");
    // Measure and correct. Fixed positioning is only viewport-relative
    // when no ancestor creates a containing block; a transformed or
    // scaled html element (some booking pages do this) silently
    // re-anchors the card. Set the position, read back where the card
    // actually landed, and shift by the delta, scaled by the ratio
    // between rendered and layout size so a scaled ancestor converges
    // in one step. All synchronous, so nothing paints in between.
    for (var attempt = 0; attempt < 3; attempt++) {
      els.host.style.setProperty("left", left + "px", "important");
      els.host.style.setProperty("top", top + "px", "important");
      var actual = els.host.getBoundingClientRect();
      var dx = desiredLeft - actual.left;
      var dy = desiredTop - actual.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) break;
      var scaleX = els.host.offsetWidth ?
        actual.width / els.host.offsetWidth : 1;
      var scaleY = els.host.offsetHeight ?
        actual.height / els.host.offsetHeight : 1;
      if (!(scaleX > 0.05 && scaleX < 20)) scaleX = 1;
      if (!(scaleY > 0.05 && scaleY < 20)) scaleY = 1;
      left += dx / scaleX;
      top += dy / scaleY;
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function render() {
    if (!state) return;
    if (!els || !els.host.isConnected) buildCard();

    var hasPair = Boolean(state.from && state.to);
    els.pairRow.style.display = hasPair ? "" : "none";
    if (hasPair) {
      els.fromSelect.value = state.from;
      els.toSelect.value = state.to;
    }
    els.spinner.style.display = state.loading ? "" : "none";
    els.error.style.display = state.error ? "" : "none";
    els.error.textContent = state.error || "";

    var showResult = !state.loading && !state.error && state.rate != null;
    els.rows.style.display = showResult || (state.error && state.amounts.length)
      ? "" : "none";
    els.rows.className = "rows" + (state.amounts.length > 1 ? " many" : "");
    els.rows.innerHTML = state.amounts.map(function (amount) {
      var converted = showResult
        ? '<span class="arrow">\u2192</span><span class="to">' +
          escapeHtml(CurrencyLib.formatMoney(amount * state.rate, state.to)) +
          "</span>"
        : "";
      return '<div class="row"><span class="from">' +
        escapeHtml(CurrencyLib.formatMoney(amount, state.from)) +
        "</span>" + converted + "</div>";
    }).join("");

    var meta = "";
    if (state.loading) {
      meta = t("fetchingRate", [], "Fetching the daily rate...");
    } else if (showResult) {
      meta = escapeHtml(CurrencyLib.formatRateLine(
        state.from, state.to, state.rate, state.date,
        state.stale
          ? t("lastSavedRate", [], "last saved rate, could not refresh")
          : null));
      if (state.detected && state.detected === state.from && state.from !== state.to) {
        meta += "<br>" + escapeHtml(t("currencyFromSelection", [],
          "Currency taken from your selection."));
      }
      if (state.from === state.to) {
        meta += "<br>" + escapeHtml(t("alreadyIn", [state.to],
          "That price is already in $1. Swap to see it the other way."));
      }
    }
    els.meta.innerHTML = meta;
    els.meta.style.display = meta ? "" : "none";

    els.actions.style.display = showResult ? "" : "none";
    els.copyButton.textContent = state.copied || t("copy", [], "Copy");
    var isDefault = state.from === state.defaultFrom &&
      state.to === state.defaultTo;
    els.makeDefaultButton.style.display =
      isDefault && !state.defaultSaved ? "none" : "";
    els.makeDefaultButton.textContent = state.defaultSaved ||
      t("makeDefault", [], "Make default");

    var liveRect = selectionRect();
    if (liveRect) state.rect = liveRect;
    position(state.rect);
  }

  function makeDefault() {
    if (!state) return;
    var current = state;
    chrome.runtime.sendMessage(
      { type: "setSettings", from: current.from, to: current.to },
      function (response) {
        if (state !== current) return;
        if (!chrome.runtime.lastError && response && response.ok) {
          current.defaultFrom = current.from;
          current.defaultTo = current.to;
          current.defaultSaved = t("defaultSaved", [], "Default saved");
        } else {
          current.defaultSaved = t("couldNotSave", [], "Could not save");
        }
        render();
      }
    );
  }

  function loadRate() {
    var current = state;
    var seq = ++loadSeq;
    current.loading = true;
    current.error = null;
    render();
    chrome.runtime.sendMessage(
      { type: "getRate", from: current.from, to: current.to },
      function (response) {
        // Ignore responses for a pair the user has already moved on from.
        if (state !== current || seq !== loadSeq) return;
        current.loading = false;
        if (chrome.runtime.lastError || !response || !response.ok) {
          current.error = (response && response.error) ||
            t("rateError", [],
              "Could not fetch an exchange rate. Check your connection and try again.");
        } else {
          current.rate = response.result.rate;
          current.date = response.result.date;
            current.stale = response.result.stale;
        }
        render();
      }
    );
  }

  function swap() {
    if (!state) return;
    var from = state.from;
    state.from = state.to;
    state.to = from;
    state.detected = null;
    state.copied = null;
    loadRate();
  }

  function copyResult() {
    if (!state || state.rate == null) return;
    var current = state;
    var text = current.amounts.map(function (amount) {
      return CurrencyLib.formatMoney(amount * current.rate, current.to, true);
    }).join("\n");
    var done = function (label) {
      if (state !== current) return;
      current.copied = label;
      render();
      setTimeout(function () {
        if (state === current) { current.copied = null; render(); }
      }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(function () { done(t("copied", [], "Copied")); })
        .catch(function () { done(t("copyFailed", [], "Copy failed")); });
    } else {
      done(t("copyFailed", [], "Copy failed"));
    }
  }

  function showConversion(amounts, from, to, detected, defaultFrom, defaultTo) {
    state = {
      amounts: amounts,
      from: from,
      to: to,
      defaultFrom: defaultFrom || from,
      defaultTo: defaultTo || to,
      defaultSaved: null,
      detected: detected || null,
      rect: selectionRect(),
      loading: true,
      error: null,
      rate: null,
      date: null,
      stale: false,
      copied: null
    };
    loadRate();
  }

  function showError(error) {
    state = {
      amounts: [],
      from: null,
      to: null,
      detected: null,
      rect: selectionRect(),
      loading: false,
      error: error,
      rate: null,
      copied: null,
      defaultSaved: null
    };
    render();
  }

  chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
    if (!message || !message.type) return false;
    if (!sender || sender.id !== chrome.runtime.id) return false;

    if (message.type === "showConversion") {
      var amounts = Array.isArray(message.amounts)
        ? message.amounts.filter(function (amount) {
            return typeof amount === "number" && isFinite(amount);
          }).slice(0, 8)
        : [];
      if (!amounts.length ||
          CurrencyLib.CODES.indexOf(message.from) === -1 ||
          CurrencyLib.CODES.indexOf(message.to) === -1) {
        sendResponse({ ok: false });
        return false;
      }
      // Default path only: if the selection held just the number, a
      // currency marker touching it in the page wins over the default
      // and the highlight grows to include it. Explicit submenu pair
      // choices never set detectContext, so they are not overridden.
      var from = message.from;
      var detected = message.detected;
      if (message.detectContext && !detected) {
        var adjacent = expandToAdjacentCurrency();
        if (adjacent) {
          from = adjacent;
          detected = adjacent;
        }
      }
      showConversion(amounts, from, message.to, detected,
        message.defaultFrom, message.defaultTo);
      sendResponse({ ok: true });
      return false;
    }

    if (message.type === "showError") {
      showError(message.error);
      sendResponse({ ok: true });
      return false;
    }

    if (message.type === "convertCurrentSelection") {
      var text = String(window.getSelection() || "");
      var amounts = CurrencyLib.parseAmounts(text);
      if (!amounts.length) {
        showError(t("highlightFirst", [],
          "Highlight a price first, then press the shortcut again."));
      } else {
        var detected = CurrencyLib.detectCurrency(text) ||
          (amounts.length === 1 && text.indexOf("$") === -1
            ? expandToAdjacentCurrency() : null);
        showConversion(amounts, detected || message.from, message.to, detected,
          message.defaultFrom, message.defaultTo);
      }
      sendResponse({ ok: true });
      return false;
    }

    return false;
  });
})();

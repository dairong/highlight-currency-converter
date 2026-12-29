# Whole-page currency conversion: design exploration

Date: December 29, 2026
Status: variant B prototype implemented in 1.5.0 under issue #18,
extended with card and page context-menu entry points in 1.5.1,
open for local testing. This document is the design analysis behind
that decision, kept so the reasoning is not lost.

Manual test page: [manual-test.html](manual-test.html).

## Short answer

This is feasible without new permissions if it is manual and per page: the user clicks Convert prices on this page, the extension scans the current tab, converts what it finds, and offers Restore. It is not feasible within the current privacy posture if it means automatically converting every page or remembering sites. That version needs a standing content script or host permissions, brings back the in-depth store review trigger that v1.4.11 removed, and changes the product from "highlight one price, page untouched" into "extension rewrites pages."

Original recommendation: do not build it now. It cuts against the original use case, which was converting one price without changing the site's currency or risking a refresh. If demand is ever tested, build variant B, annotate beside, manual per page, explicit currency markers only, with a hard Restore. Skip inline replacement.

## What exists today

- Manifest permissions are exactly `contextMenus`, `storage`, `activeTab`, `scripting`. No host permissions, no standing content script.
- The card is injected on demand after a context menu click or keyboard shortcut, under `activeTab`. Repeat conversions message the existing listener first.
- `lib.js` parses amounts and detects explicit currency markers. It is built for a user-selected snippet: `parseAmounts` de-duplicates and caps at eight amounts, and `detectCurrency` returns one currency for the whole selection. A page scanner needs new code that returns every price with its own span and currency. The symbol, code, word tables and number normalization are reusable.
- Rates are already solved: one EUR-based table cached locally for 20 hours, every pair derived locally. Whole-page conversion adds no network traffic and sends no page text anywhere.
- Iframe handling already exists for selections, including frame-targeted injection. Whole-page mode would inject into all frames and aggregate counts.
- Localization is 54 locales. Every new string is a translation cost, which argues for very few new strings: one button, one status line, one Restore label.

## The three variants

### A. Inline replace with toggle

Each price is replaced in place by the converted value, marked with a highlight or dotted underline. Hover or a Show originals toggle reveals the site's price. A small floating bar shows the target currency, price count, and Turn off.

Pros: cleanest reading experience, closest to what the suggester probably imagines, best for comparing many listings.

Cons: highest risk. The page now shows numbers the site never wrote, in a checkout flow that is a trust and support problem. Copying a price copies the converted value. Screen readers announce converted values. Layout shifts when converted strings are longer, for example JPY to USD shrinking or USD to JPY growing by two digits. Undo must restore exact original text even after the site re-renders. This is the variant most likely to generate "your extension changed my total" reports.

### B. Annotate beside

The original price stays exactly as the site wrote it. A small muted chip after it shows the approximate converted value, for example `CA$234 ≈166` with the target currency named once in the floating bar. Turn off removes every chip.

Pros: original always visible, so no checkout confusion and no false claim about what the site charges. Undo is trivial and exact: remove injected chips, original DOM text was never edited. Failure mode is clutter, not wrong numbers presented as the site's own.

Cons: visually busy on dense listing pages. Chips add width and can wrap price rows. Still mutates DOM, so site frameworks that reconcile children can remove chips or, worse, complain. Needs careful caps so a page with 400 prices does not become unreadable.

### C. Summary panel

The page is not modified at all. A side panel lists every detected price with original and converted values, grouped or in page order. Clicking a row scrolls to and briefly highlights the price on the page.

Pros: safest by far. No layout shift, no DOM mutation beyond a temporary highlight, no checkout risk, easy accessibility story, honest about being a reading aid.

Cons: does not deliver the glanceable comparison the feature request is really about. On a hotel results page the user still reads CAD in the listings and cross-checks the panel. Duplicate prices, taxes, and per-night versus total figures make the list noisy without context labels, and extracting a good label per price is its own hard problem.

## Shared technical design, if built

Entry points, in order of fit:

1. Popup button: Convert prices on this page, using the popup's existing To currency. The popup already has amount, From, To, and Settings, so this adds one button and a status line. Clicking the toolbar action is a user invocation, so `activeTab` covers injection with no new permission.
2. Context menu page item: Convert all prices to USD, label from the saved target, plus Restore original prices when active. Page context, not selection context.
3. Optional second keyboard command. Cheap, but each command is another thing to document and localize. Defer.

Scanning rules that keep false positives down:

- Explicit markers only. A price must carry a currency symbol, code, or word adjacent to the number, reusing the existing symbol and code tables. Bare numbers are never converted. Bare `$` is the hard case: today it deliberately falls back to the configured default source. On a whole page that assumption is much weaker. Options are to skip bare `$`, or convert it only when the user picks the source currency for the page in the popup. Skipping is safer and matches the current detection philosophy.
- Skip `script`, `style`, `textarea`, `input`, `select`, `contenteditable`, hidden and `aria-hidden` subtrees, and code blocks. Never touch form values: a converted value in an input could be submitted.
- Prices split across elements are common, for example a symbol in one span, dollars in another, cents in a superscript. Handling that needs block-level text assembly with a node map, similar to the existing adjacent-currency segment logic in `content.js`, extended from one selection to every block. This is the single biggest chunk of work and the main source of edge cases.
- Cap work: maximum text nodes scanned, maximum prices converted, chunked with idle callbacks so a huge page does not jank. Report "converted 120 prices, page limit reached" rather than silently stopping.
- Already-target-currency prices are left alone and not counted.

Live pages:

- A `MutationObserver`, debounced, rescans changed subtrees so infinite scroll and filter changes get converted. Own injected chips are marked and ignored by the observer to avoid loops.
- Single-page apps that re-render will discard chips or replaced text. The observer re-applies. If the site fights back, for example by re-rendering on any DOM change, conversion can flicker. A circuit breaker that stops after repeated re-application failure, with a plain status message, is worth having.
- State is per tab and per frame, held in the injected script, with the background tracking only an on/off count for the popup and menu label. Navigation ends it. There is no persistence and no per-site memory, by design.

Undo:

- Variant B: remove all chips and the floating bar, disconnect the observer. Original text was never modified, so restore is exact.
- Variant A: keep the original text node content for every replaced price and write it back. If the site re-rendered meanwhile, some originals no longer exist; restore what is still there and say so.
- Variant C: close the panel, remove the temporary highlight.

Iframes and restricted pages:

- Inject into all frames, aggregate the count. Cross-origin frames each run their own copy, which `activeTab` plus `scripting` already allows for the selection flow. Closed shadow DOM content is unreachable, same as today.
- Chrome settings pages, the Web Store, and the PDF viewer cannot be injected. The popup should say conversion is unavailable on this page instead of failing silently. Partial success, some frames converted and some not, should be reported as a count, not an error.

Accessibility:

- Chips should be `aria-hidden` decoration or carry a label like "approximately 166 US dollars", never color alone. The floating bar needs real buttons, keyboard reachability, and a polite live region announcing the count. Inline replacement must not change what a screen reader reads as the site's price without saying so, which is another argument against variant A.

## Permissions, privacy, and store review

- Manual per-page activation needs no new permission. `activeTab` and `scripting` already cover it, and the popup click, menu click, or shortcut is the user invocation.
- The privacy story changes in degree, not kind. Today the extension reads only the highlighted text. Whole-page mode reads all visible text on the page, locally, only after the user asks, and sends none of it anywhere. `PRIVACY.md`, the README, and the store listing would need a plain sentence saying exactly that. The rate request is unchanged.
- Store review: no host permission means no automatic in-depth review trigger. The `activeTab` and `scripting` justifications would need updating to mention whole-page scanning on request. Single purpose still holds: currency conversion.
- Automatic conversion, per-site rules, or remembering to convert a domain would need host permissions or a standing content script. That is a different product with a worse review and privacy profile. Recommendation is to refuse that version explicitly if it comes up.

## Risks, ranked

1. False positives: dates, ratings, phone numbers, order IDs, percentages, and dimensions that happen to sit near a currency marker. Explicit-marker-only scanning plus adjacency rules keep this low but never zero. Every false positive in variant A rewrites page content; in variant B it is a stray chip.
2. Wrong source currency: bare `$`, `¥` meaning JPY versus CNY, `kr` style symbols not in the table, and mixed-currency pages. The current tables already make judgment calls for a single selection; on a whole page those calls repeat hundreds of times.
3. Site breakage: DOM mutation interacting with React, Vue, or Angular reconciliation, price elements with click handlers, and layout shift on dense pages.
4. Checkout trust: converted figures near totals and pay buttons, worst in variant A.
5. Performance: scanning and observing very large pages, mitigated by caps and chunking.
6. Support burden: "why did it convert this but not that" is unanswerable in general, because split-element prices and shadow DOM are invisible to the scanner. The highlight flow has no such expectation gap.

## Effort estimate

Rough, for this codebase with its test and localization standards:

- Scanner with span-level results, explicit markers, block assembly for split prices: 2 to 3 days including tests.
- Variant B chips, floating bar, observer, restore, caps: 2 days.
- Variant A instead of B: plus 1 to 2 days for original-text bookkeeping and layout handling.
- Variant C instead of B: minus 1 day, plus label extraction arguments.
- Popup and menu entry points, state plumbing, 54-locale strings: 1 day.
- Chrome harness coverage for mutation, iframe, restore, and layout cases, plus independent review given the blast radius: 1 to 2 days.

Total for variant B done properly: about a week. A throwaway prototype that only handles single-text-node prices could be shown in a day, but it would fail on exactly the booking sites that motivate the feature, since they split prices across elements.

## Recommendation

Do not build it. The extension's promise is narrow and good: highlight a price, see the conversion, page untouched. Whole-page conversion is a different promise with a long tail of false positives, site breakage, and support questions, and it spends the privacy and simplicity capital that makes the current design easy to trust and easy to get through store review.

If the suggestion keeps coming back, the test worth running is variant B as a manual, per-page, explicit-markers-only mode, clearly labelled approximate, with Restore always visible. That keeps every current permission, keeps originals on screen, and can be removed cleanly if it disappoints. Variant A should stay off the table, and automatic per-site conversion should be declined outright.

## What was built

David asked for the issue to be filed and variant B prototyped, with
the converted chip always including its unit. The 1.5.0 prototype
follows the shared technical design above: popup entry point using
the popup's To currency, explicit markers only, bare dollar skipped,
split-element assembly, caps, debounced mutation observer with a
circuit breaker, all-frames injection with aggregated count, floating
bar with Turn off, and no new permissions. 1.5.1 adds the same action
to the conversion card (using the card's current target) and to the
page context menu (using the saved default target). Inline replacement
and automatic per-site conversion remain off the table.

# Changelog

## Release status

- **At the Chrome Web Store:** version 1.4.14, submitted December 29,
  2026 and published December 30, 2026. The developer Official URL
  is the verified https://dairong.org/. All 54 refreshed detailed
  descriptions from `store/locales/` were applied exactly and submitted
  as a listing-only update on December 30, 2026; that update is pending
  review with automatic publishing after approval, while 1.4.14 remains
  public. Tracked in issue #10 until the listing update publishes.
  https://converter.dairong.org/ now 302-redirects to the GitHub
  repository and was verified in Search Console on December 30, 2026
  by HTML file, which must remain in place; the root site is unchanged.
  After the description review publishes, changing the Official URL to
  the converter subdomain is the pending follow-up, with David's go to
  confirm for that submission.
- **Latest tagged version in this repo:** 1.5.0, not yet submitted.
  Version 1.4.14 was submitted from its tag, separately from the
  whole-page prototype in 1.5.0, which can be tested before it ships.
- Releases are marked with annotated git tags on the single main
  development line, not release branches. Versions before 1.3.2 were
  pre-release builds and were not tagged.

## 1.5.0 (December 29, 2026)

Whole-page annotate-beside prototype (issue #18, open for local
testing). A popup button, Convert prices on this page, annotates
every explicitly marked price on the current page with a chip beside
it showing the converted value and its unit, symbol plus code. The
site's original prices are never edited, a floating bar shows the
count, target currency, and rate date, and Turn off removes every
chip and restores the page text exactly. Manual and per page only: no
automatic conversion, no per-site memory, no new permissions. Bare
numbers and a bare dollar sign are skipped, as are inputs, editable,
hidden, and code content. Split-element booking prices, iframes, and
dynamic content are handled, with caps on nodes scanned and prices
annotated. A reusable manual test page lives at
`docs/manual-test.html` and is driven by an automated Chrome harness
in CI. New strings are localized in all 54 locales.

## 1.4.14 (December 29, 2026)

Card placement inside short iframes (issue #17). When the card fits
neither below nor above the highlighted amount, as in a short iframe
where the card is nearly as tall as the frame, it now sits beside
the amount instead of clamping upward and covering it. Below and
above placement on ordinary pages is unchanged (issue #13, with
selection extension and the keyboard shortcut inside the iframe also
confirmed in David's Chrome on December 29, 2026; beside placement
accepted when below does not fit). Submitted to the Chrome Web Store
on December 29, 2026 and published on December 30, 2026.

## 1.4.13 (December 29, 2026)

Efficiency pass (issue #16). The service worker keeps settings and
the validated rate table in memory for its lifetime, invalidated by
storage change events, so repeated conversions skip two storage reads
and a table validation each time. Adjacent-currency marker patterns
are compiled once instead of on every call (a miss drops from about
40 to about 8 microseconds), and the UI locale, currency names,
power-notation formatter, and currency dropdown options are cached
instead of rebuilt. Scanning a huge selection is bounded (matches
examined and adjacent-context nodes visited), so duplicate-heavy
highlights cannot stall conversion. The test workflow cancels
superseded runs. No behavior, permission, or privacy change
(confirmed in David's Chrome on December 29, 2026).

## 1.4.12 (December 29, 2026)

New diagonal icon for readability at toolbar size: euro at top left
on yellow, dollar at bottom right on white, with a wider and shorter
speech-bubble tail and thicker dividing and tail lines. Both symbols
are larger and positioned with equal outer margins. Extension icons
are regenerated at 16, 48, and 128 pixels and the store icon source
is replaced (issue #15, confirmed in David's Chrome on
December 29, 2026).

## 1.4.11 (December 29, 2026)

The `https://api.frankfurter.dev/*` host permission is removed. The
rate table is fetched from the service worker as an ordinary CORS
request, which Frankfurter allows from any origin
(`Access-Control-Allow-Origin: *`, verified live), the same way custom
rate servers already worked. The extension now requests no site access
permission at all, which also removes the Chrome Web Store in-depth
review trigger the host permission caused. Caching and the stale-table
fallback are unchanged. A manifest test guards against the permission
creeping back (issue #14, confirmed with a fresh Chrome profile and a
real rate fetch on December 29, 2026).

## 1.4.10 (December 29, 2026)

Settings in the popup now shows the keyboard shortcut Chrome actually
assigned, with a **Change shortcut** button that opens Chrome's
shortcut settings. If Chrome blocks that page, the address is copied
so it can be pasted into Chrome. The popup re-reads the shortcut when
it regains focus, so reopening it after a change shows the new value.
New strings are localized in all 54 locales (issue #9, confirmed in
David's Chrome on December 29, 2026).

## 1.4.9 (December 29, 2026)

Very long converted amounts now display in power notation with three
significant digits (for example $7.12×10^11) in the card and popup, so
they can never overflow. Copy still copies the full precise value.
Custom rate server wording now says plainly that it is optional and
used at your own risk. Owner decisions from issue #8 recorded there;
submission tracked in issue #10.

## 1.4.8 (December 29, 2026)

Full code review fixes and test updates (issue #8). Selections inside
iframes are handled in the right frame. Adjacent-currency detection no
longer false-positives on cases like "6 ft tall", spaced neighbor
prices, or hidden text, and the original highlight is restored when
the card closes. Submenus include explicit default-pair items so the
default conversion can always be forced. The top menu item reads
"Convert … → USD", which is grammatical in every locale. Custom rate
servers fall back to Frankfurter when they cannot serve a pair, and
saving one verifies it answers. Rate validation rejects implausible
rates and impossible dates. Parser gains Indian grouping, long
decimals, signed prefixes, zero amounts, and glued codes like
`450CAD`. Tests grow from 53 to 60, with stale tests removed.

## 1.4.7 (December 29, 2026)

Selecting only the number now picks up a currency symbol, code, or
word touching the selection, spaces and neighboring inline elements
allowed (`¥40,950`, `20,000 JPY`, `525 €`). The highlight expands to
include the marker and the conversion uses that currency. Explicit
submenu choices are never overridden, a bare dollar sign stays
ambiguous, and neighboring prices keep their own markers (issue #7).

## 1.4.6 (December 29, 2026)

The top context menu item no longer names the default from-currency,
which was misleading when detection converted a yen price from JPY
while the label said CAD. Chrome has no event for retitling a menu
based on the selection, so the label names only the target currency.
Detection gains the fullwidth yen sign, `JP¥`, and `CN¥` / `RMB`
mapping to CNY (issue #6).

## 1.4.5 (December 29, 2026)

Card horizontal anchoring fixed. Selection fragments are
sanity-filtered and positioning is measure-and-corrected, so a
transformed or scaled page ancestor cannot throw the card to the far
left of a wide page (issue #5).

## 1.4.4 (December 29, 2026)

The conversion card uses fixed positioning anchored to the highlighted
text and follows scrolling, so it sits just below the price instead of
floating far below it on scrolled booking pages. It flips above the
highlight when it will not fit below (issue #5).

## 1.4.3 (December 29, 2026)

The toolbar popup declares a fixed comfortable width with no viewport
cap, so a zoomed popup grows instead of collapsing into a thin column
(issue #4).

## 1.4.2 (December 29, 2026)

Popup layout fixed for narrow and zoomed popups: currency codes no
longer clip to blank, converted text no longer breaks mid-word, and
footer items stay intact. Popup layout rendering checks and CSS guard
tests added (issue #4).

## 1.4.1 (December 29, 2026)

Fixes a 1.4.0 regression: rate validation required every supported
currency, but BGN had retired from the European Central Bank table
after Bulgaria adopted the euro, so the whole live table was rejected
and every conversion failed. BGN is removed (30 supported currencies)
and validation now requires most currencies, so a future retirement
only fails its own pair. Popup currency labels shortened (issue #3).

## 1.4.0 (December 28, 2026)

Localized into 54 Chrome locales, including right-to-left layout,
with locale-aware currency names and number formats. Localized store
summaries and descriptions prepared in `store/locales/` (issue #1).
Deep privacy, security, and efficiency review fixes (issue #2): rate
dates validated and card strings escaped, closed shadow DOM, custom
rate server URL validation, rate response size cap and currency
whitelist, sender validation on messages, and privacy wording matched
to actual behavior. Tests grow from 9 parser tests to 41 unit tests
with a GitHub Actions workflow.

## 1.3.2 (December 28, 2026)

Final icon: a yellow highlighted euro selection with a white popup
card holding a dollar sign, on a teal tile. Submitted to the Chrome
Web Store with automatic publishing after approval. The store
description notes the extension is free and open source.

## 1.3.1 (December 28, 2026)

Icon-only change, superseded the same evening by 1.3.2. Never
submitted.

## 1.3.0 (December 28, 2026)

First version in the public repository. The separate options page is
deleted: the toolbar popup is the only settings screen, and the
context menu Settings item opens that same popup. Rate-source wording
removed from the card and popup, with the explanation in the README.
Free and open source under the MIT licence, GitHub Issues for support,
no tip jar.

## 1.2.0 (December 28, 2026)

Code review refactor. Common pairs submenu removed. Rate fetching cut
to a configured custom server or Frankfurter, with stale-cache
fallback and one host permission. Card builds its DOM once and updates
in place, repeat conversions message the tab before reinjecting.
Fixes include the "try" to TRY detection false positive, card rate
response races, and unvalidated cached tables. Popup gains Copy
diagnostics for problem reports. MIT licence added.

## 1.1.1 (December 28, 2026)

Duplicate context menu ID errors fixed with per-submenu ID prefixes,
serialized menu rebuilds, and checked error reporting.

## 1.1 (December 28, 2026)

User-settable default convert-from and convert-to currencies, context
menu submenus to change either side at use time, card from/to
dropdowns with Make default, and the toolbar popup. Rates from
Frankfurter, one daily table cached locally. Card injected on demand
under activeTab, so no standing website access. Keyboard shortcut
Ctrl+Shift+Y after Chrome silently left the original shortcut
unassigned.

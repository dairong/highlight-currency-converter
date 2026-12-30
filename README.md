# Highlight Currency Converter

[![Tests](https://github.com/dairong/highlight-currency-converter/actions/workflows/tests.yml/badge.svg)](https://github.com/dairong/highlight-currency-converter/actions/workflows/tests.yml)

Highlight a price, right-click, and see it converted in a small card next
to your selection. The page does not refresh, the site's currency setting
does not change, and your place in a booking flow is untouched.

Free and open source under the [MIT licence](LICENSE). No account, no
analytics, and no standing access to the websites you visit.

<img src="docs/assets/demo.gif" alt="Highlighting a yen price, right-clicking to convert it to US dollars, then changing the card currency" width="760">

[Watch the demo as MP4](docs/assets/demo.mp4).

Version history and release status live in [CHANGELOG.md](CHANGELOG.md).

## Install

Install it from the
[Chrome Web Store](https://chromewebstore.google.com/detail/omifbadoogdlibdiloadpbphfpnhjncd).

If you use Chrome's Enhanced protection, Chrome may say this extension is
not trusted by Enhanced Safe Browsing. That is Google's standard notice for
a new Chrome Web Store developer, and Google says trust generally takes a
few months to establish. It is not a malware or policy finding. The full
source code is in this repository if you want to inspect it before
installing.

### Install from source

1. Download or clone this repository and unzip it somewhere permanent,
   for example your Documents folder. Chrome loads the extension from
   that folder, so do not delete it afterwards.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the extension folder.
5. Optional: click the puzzle-piece icon in the toolbar and pin
   **Highlight Currency Converter** so its button is always visible.

No tab reload is needed, including on tabs that were open before the
install. Chrome will occasionally remind you that developer-mode
extensions are enabled. That is normal for an extension installed this
way rather than from the Web Store.

## Use

- **Right-click:** highlight a price, right-click, and open
  **Highlight Currency Converter**. The first item converts in one click
  to your default target currency. Submenus let you pick a different
  source or target currency, including explicit items for your default
  pair. A card appears next to the highlight with the converted amount,
  the rate, and the rate's date. Click anywhere else or press `Esc` to
  dismiss it.
- **Change currencies in the card:** the card header has from/to
  dropdowns with the full currency list. If the pair differs from your
  default, a **Make default** button saves it as the new default. The
  card can also copy the converted figure or swap the pair.
- **Set your defaults:** open the toolbar popup, pick the From and To
  currencies, and click **Make default**. Choosing **Settings...** in
  the right-click menu opens that same popup. There is no separate
  settings screen. The default pair drives the first menu item, both
  submenus, and the keyboard shortcut.
- **Keyboard:** highlight a price and press `Ctrl+Shift+Y`. Settings in
  the popup shows the shortcut Chrome actually assigned. **Change
  shortcut** opens Chrome's shortcut settings, where you can edit or
  clear it. Reopen the popup and it shows the new shortcut.
- **Whole price blocks:** highlight "$120 per night, $840 total" and
  the card converts each figure, not just the first.
- **Toolbar popup:** type an amount and convert it directly. Opening
  the popup also prefills the amount from your current page selection
  when there is one.
- **Whole page:** in the toolbar popup, **Convert prices on this page**
  annotates every explicitly marked price on the current page with a
  small chip beside it showing the converted value and its unit, for
  example `≈ $166.00 USD`. The site's original prices stay exactly as
  written, a floating bar shows the count and rate date, and **Turn
  off** removes every chip. It runs only when you click it, on that
  page only: there is no automatic conversion and no per-site memory.
  Bare numbers and a bare `$` are skipped, because on a whole page
  there is no selection or default to disambiguate them.

<img src="docs/assets/context-menu.png" alt="Right-click menu for a highlighted yen price, showing Convert to USD and submenus for other currencies" width="760">

<img src="docs/assets/card-jpy-usd.png" alt="Highlighted yen price with the conversion card showing US dollars, the rate, and Copy, Swap, and Make default buttons" width="640">

Clicking the extension icon opens this popup. It converts amounts and
is also the settings page.

<img src="docs/assets/popup-settings.png" alt="Popup opened by clicking the extension icon, with Settings open showing the keyboard shortcut and Change shortcut button. This popup is also the settings page." width="420">


Thirty currencies are supported: CAD, USD, EUR, GBP, AUD, NZD, JPY,
CHF, CNY, HKD, SGD, MXN, BRL, INR, KRW, ZAR, SEK, NOK, DKK, PLN, CZK,
HUF, ILS, TRY, THB, MYR, IDR, PHP, ISK, and RON. The card and popup
follow your light or dark mode setting.

## How it decides the currency

- If your selection names a currency (`C$450`, `450 CAD`, `€525.30`,
  `£120`, `US$99`), that currency is used for that conversion.
- Selecting only the number works too. A currency symbol, code, or word
  touching the selection, with spaces allowed (`¥40,950`, `20,000 JPY`,
  `525 €`), is picked up, the highlight expands to include it, and the
  conversion uses that currency. A currency mentioned elsewhere on the
  page does not count.
- A bare `$450` is deliberately treated as unknown, because on a
  Canadian site it usually means CAD and on an Australian site AUD.
  Your configured default currency decides.
- Numbers are read in North American (`1,234.56`) and European
  (`1.234,56`, `1 234,56`) formats.

On pages where extensions cannot draw, such as Chrome settings pages,
the Web Store, or the built-in PDF viewer, the conversion opens in a
small popup window instead of a card.

## Rates

Daily reference rates are accurate enough for comparing prices, so
there is no paid financial API here. Rates come from
[Frankfurter](https://frankfurter.dev), a free, open-source service
with no account and no API key. Its FAQ allows commercial use, states
there are no quotas or caps beyond abuse rate limiting, and encourages
caching. The public instance has no uptime guarantee, which the
caching is designed around.

The extension downloads one table of daily rates and caches it locally
for 20 hours, deriving every currency pair from that table. Each user
therefore causes roughly one small request per day, and no request at
all while merely browsing. If the network or the service is down, it
uses the last saved table and says so on the card. Reference rates are
published on business days, so the rate date can be a day or two old
after weekends and holidays. Your card issuer's rate, plus any
foreign-transaction fee, will differ slightly. Treat the card as a
sanity check, not a quote.

An optional custom rate server can be set in the popup settings. The
`server/` folder contains a ready-made Cloudflare Worker that pulls the
European Central Bank's daily feed and serves it as JSON. If a custom
server cannot be reached or does not have the pair, the extension
falls back to Frankfurter. A custom rate server is optional and used
at your own risk: only point the extension at a server you trust,
since its rates are what you will see. The server must send CORS
headers, as the included Worker does; the extension does not request
extra site permissions for custom servers.

## Privacy

No data collection, no analytics, no advertising, no tracking. The
highlighted amount is converted locally and never sent anywhere. Whole-page
conversion reads the visible text of the current page locally, only
after you click it in the popup, and sends none of it anywhere. The
only network request is the public daily rate table described above,
which contains no amount, no currency pair, and no highlighted text,
unless you configure your own rate server. Page access is temporary
and user-invoked: the card is drawn only after you use the right-click
item or keyboard shortcut on that page, and whole-page chips appear
only after you click Convert prices on this page in the popup. See [PRIVACY.md](PRIVACY.md)
for the full policy.

Permissions, in plain terms: context menus and storage for the menu
items, your default pair, and the cached rates; active tab and
scripting to draw the card, or the whole-page chips, on the page you
invoke it on. The extension
requests no site access permission at all: the rate table is a public
file that Frankfurter serves with CORS headers, so Chrome lets the
extension read it the same way any web page could. There is no "read
and change all your data on all websites" prompt.

## Localization

The interface ships in 54 Chrome locales, including right-to-left
layout for Arabic, Persian, and Hebrew. It follows Chrome's language
automatically. Currency names and number formats follow the same
locale through the browser's own locale data.

To try a locale, launch Chrome with a separate profile and a language
flag, load the extension unpacked there, and convert a price:

    google-chrome --user-data-dir=/tmp/hcc-de --lang=de

Use `ar` to check right-to-left mirroring.

## Support

Problems and feature requests go to
[GitHub Issues](https://github.com/dairong/highlight-currency-converter/issues).

If something goes wrong, open the toolbar popup and use **Copy
diagnostics**, then paste the result into your report. The copied
block contains the extension and Chrome versions, your currency pair,
and the last rate line. It contains no highlighted text and no
amounts.

## Contributing

Run the unit tests with:

    node --test tests/*.test.js

GitHub Actions runs the same command on every push and pull request,
plus a browser job that drives the extension in Chrome for Testing
against the manual test page.

For manual testing, open [docs/manual-test.html](docs/manual-test.html):
download or clone the repository and open that file locally in Chrome
(GitHub shows the file, it does not run it). It covers booking-style
split prices, currency markers and formats, an iframe, inputs and
hidden content that must be skipped, dynamic content, and the pass
criteria. If conversion does nothing on the local file, enable
**Allow access to file URLs** for the extension at
`chrome://extensions` and reload. The same page is driven by the
automated Chrome harness in `tests/browser/annotate-page.mjs`.

The extension is also driven end to end in a real Chrome during
development: the native right-click menu, the card, the keyboard
shortcut, the toolbar popup at several widths and zoom levels, card
positioning, and adjacent-currency expansion.

Main files: `background.js` (menus, shortcut, rates), `content.js`
(the in-page card), `popup.html` / `popup.css` / `popup.js` (toolbar
popup and settings), `lib.js` (parsing, detection, formatting),
`_locales/` (UI strings), and `server/` (optional rate server).

## How this was built

This extension is almost 100% vibe coded. It was developed with
Muse, Meta's personal AI agent, as a contributor, under human
direction. The human side set the requirements, made the product
and privacy decisions, reviewed the changes, and tested in real
Chrome. Muse wrote most of the code, tests, and documentation.

The code is open so anyone can inspect exactly what the extension
does. Issues and contributions are welcome, especially careful
reviews, edge cases, and fixes with tests.

## Licence

[MIT](LICENSE).

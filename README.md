# Highlight Currency Converter

A small Chrome extension for exactly one job: you are booking something on a
site priced in a currency you do not think in, you highlight the price,
right-click, and see it converted in a small card next to your selection.
The page does not refresh, the site's currency setting does not change, and
your place in the booking flow is untouched.

Free and open source under the [MIT licence](LICENSE). No API key, no
per-user API cost, no account, no analytics, and no standing access to the
websites you visit. Read the code, report a problem, or suggest an
improvement on [GitHub](https://github.com/dairong/highlight-currency-converter).

## Install

Version 1.3.2 was submitted to the Chrome Web Store on December 28, 2026
and is pending review, so the extension is not on the Chrome Web Store
yet. Once published it will be at
https://chromewebstore.google.com/detail/omifbadoogdlibdiloadpbphfpnhjncd

The version in this repo is 1.4.8. Since 1.4.0 it localizes the extension
into 54 Chrome locales, including right-to-left layout for Arabic,
Persian, and Hebrew, and it adds adjacent-currency detection and several
positioning and layout fixes. Version 1.4.8 is tagged in this repo and
has not been submitted to the store; the next submission, once 1.3.2
clears review, should be the latest 1.4.x build. Localized store
summaries and descriptions are prepared in `store/locales/` and will be
pasted into the dashboard after the first release is published.

## Install for development (about a minute)

1. Unzip `currency-converter-extension.zip` somewhere permanent, for example
   `~/Applications/` or your Documents folder. Chrome loads the extension
   from that folder, so do not delete it afterwards.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the unzipped
   `currency-converter-extension` folder.
5. Optional: click the puzzle-piece icon in the toolbar and pin
   **Highlight Currency Converter** so its button is always visible.

No tab reload is needed. The conversion card is injected only when you use
the right-click item or the keyboard shortcut, including on tabs that were
open before the install.

Chrome will occasionally remind you that developer-mode extensions are
enabled. That is normal for an extension installed this way rather than from
the Web Store.

## Use

- **Right-click:** highlight a price, right-click, and open
  **Highlight Currency Converter**. The first item, **Convert … → USD**
  with the default settings, converts in one click: if the price names
  its currency, or a currency marker touches a highlighted number, that
  currency is used, otherwise your default convert-from currency. Chrome
  does not tell extensions what is highlighted before the menu opens, so
  the label names only the target currency. Below it,
  **From another currency → USD** and **CAD → another currency** submenus
  cover the common currencies in either direction, including explicit
  items for the default pair when you want to force it. A card appears under the highlight with
  the converted amount, the rate, and the rate's date. Click anywhere else
  or press `Esc` to dismiss it.
- **Change currencies in the card:** the card header has from/to dropdowns
  with the full currency list, so switching after the card opens never
  needs a second right-click. If the pair differs from your default, a
  **Make default** button saves it as the new default.
- **Set your defaults:** open the toolbar popup, pick the From and To
  currencies, and click **Make default**. Right-clicking and choosing
  **Settings...** opens that same popup. There is no separate settings
  screen. The default pair drives the first menu item, both submenus, and
  the keyboard shortcut.
- **Keyboard:** highlight a price and press `Ctrl+Shift+Y`. You can change
  this at `chrome://extensions/shortcuts`.
- **Copy / Swap:** the card can copy the converted figure, or flip the pair
  if you highlighted a USD price on a CAD site.
- **Whole price blocks:** highlight "$120 per night, $840 total" and the
  card converts each figure, not just the first.

## How it decides the currency

- If your selection names a currency (`C$450`, `450 CAD`, `€525.30`,
  `£120`), that wins for that conversion. Selecting only the number
  works too: a currency marker touching the selection (`¥40,950`,
  `20,000 JPY`, spaces allowed) is picked up and the highlight grows
  to include it.
- A bare `$450` is deliberately treated as unknown, because on a Canadian
  site it usually means CAD and on an Australian site AUD. Your configured
  default decides.
- Numbers are read in both North American (`1,234.56`) and European
  (`1.234,56`, `1 234,56`) formats.

## Where the rates come from, and what they cost at public scale

Daily reference rates are more than accurate enough for comparing booking
prices, so there is no paid financial API here. Rates come from
[Frankfurter](https://frankfurter.dev), a free, open-source service with no
account and no API key. Its FAQ explicitly allows commercial use including
in paid products, states there are no quotas and no monthly or daily caps
(requests are only rate-limited to prevent abuse), encourages caching, and
says the API keeps no request logs. The one caveat is that the public
instance has no uptime guarantee, which the caching below is designed
around.

To keep the load on that free service tiny at any install count, the
extension downloads **one table** of daily rates and caches it locally for
20 hours, deriving every currency pair from that table. Each user therefore
causes roughly one small request per day no matter how many prices they
convert, and no request at all while merely browsing. If the network or the
service is down, it falls back to the last saved table and says so on the
card.

Your card issuer's exchange rate, plus any foreign-transaction fee, will
differ slightly from a reference rate. Treat the card as a sanity check,
not a quote. Exchange rates: Frankfurter (frankfurter.dev).

### Optional: serve the rates yourself

If the extension ever grows enough that you would rather not depend on
anyone else's free service, `server/` contains a ready-made Cloudflare
Worker that does the scrape-once-a-day version: a weekday cron trigger pulls
the European Central Bank's daily XML feed into KV, and the Worker serves it
as JSON with CORS headers and a long cache lifetime, so Cloudflare's edge
caches it for you. Point the **Custom rate server** field in the popup settings at it. The
server must send CORS headers (`Access-Control-Allow-Origin`) or the
browser will refuse the response, and if the server cannot be reached the
extension falls back to Frankfurter. Nothing in this repo deploys the
Worker for you.

## Permissions, in plain terms

- **Context menus** and **storage**: the right-click items, plus remembering
  your default pair and the cached rate table.
- **Active tab** and **scripting**: drawing the conversion card on the page
  you are looking at, only when you invoke the extension there. The
  extension asks for no standing access to websites, so there is no "read
  and change all your data on all websites" prompt.
- **Access to api.frankfurter.dev**: fetching the daily rate table, the
  extension's only network request unless you configure your own rate server.
- The amount you highlight is converted locally and is never sent anywhere.
  There is no analytics, no account, and no data collection. See
  `PRIVACY.md`.

## Releasing it publicly

- `STORE_LISTING.md` has the Chrome Web Store listing text, the permission
  justifications reviewers ask for, and the privacy-practices answers.
- The store upload package is a zip with `manifest.json` at its root and
  only the runtime files inside, which is a different shape from the source
  zip. Screenshots and the promo tile live in `store/`.
- Version 1.3.2 was submitted for review on December 28, 2026, with
  automatic publishing after approval, and is pending review. It is not
  on the Chrome Web Store yet. Rate data costs nothing under the design
  above.
- Version 1.4.8 is the latest tagged build in this repo. It is not
  submitted; localized store listings in `store/locales/` can only be
  applied after the first release publishes, and their copy should be
  refreshed against the current listing before applying.
- Releases are marked with annotated git tags (v1.3.2, then v1.4.0
  through v1.4.8) on the single main development line, not release
  branches.

## Files

- `manifest.json`: extension declaration (Manifest V3).
- `background.js`: context menus, keyboard command, rate table fetching and
  caching.
- `content.js`: the in-page conversion card, injected on demand (shadow
  DOM, so site styles cannot break it).
- `popup.html` / `popup.css` / `popup.js`: toolbar popup, which is also
  the settings screen (default pair, optional rate source).
- `lib.js`: amount parsing, currency detection, formatting, and the
  localization helpers, shared by all of the above.
- `_locales/`: UI strings for 54 Chrome locales. Currency names and
  number formats come from the browser's own locale data.
- `server/`: optional self-hosted daily rate server (Cloudflare Worker).
- `tests/`: unit tests for parsing and detection, the background
  worker, locale files, and popup layout guards.
- `PRIVACY.md`, `STORE_LISTING.md`: public-release documents.

## Testing

Run the unit tests with:

    node --test tests/parser.test.js tests/background.test.js \
      tests/locales.test.js tests/popup-layout.test.js

That is 60 tests, and GitHub Actions runs the same command on every push
and pull request. Beyond the unit tests, the extension is driven end to
end in a real Chrome (Chrome for Testing): loading unpacked, the native
right-click menu and submenu, converting from the menu, changing
currencies in the card, saving a new default, the keyboard shortcut,
Escape dismissal, the toolbar popup at several widths and zoom levels,
card positioning at the left, center, and right of a wide page, and
adjacent-currency expansion. Those runs use a local rate stub with the
same JSON shape, because the test sandbox cannot reach the public
internet; the live Frankfurter endpoint shape is verified separately,
and rate validation is checked against the live table, not only
fixtures.

## Localization

The interface ships in 54 Chrome locales under `_locales/`, with
right-to-left layout for Arabic, Persian, and Hebrew. Currency names and
number formats follow the resolved locale through the browser's own
locale data. Thirty currencies are supported. To try a locale, launch
Chrome with a separate profile and a language flag, load the extension
unpacked there, and convert a price:

    google-chrome --user-data-dir=/tmp/hcc-de --lang=de

Use `ar` to check right-to-left mirroring.

## Support

Problems and feature requests go to [GitHub Issues](https://github.com/dairong/highlight-currency-converter/issues).

If something goes wrong, open the toolbar popup and use **Copy diagnostics**. The copied block contains the extension and
Chrome versions, your currency pair, and the last rate line. It contains
no highlighted text and no amounts. Paste it into a problem report so the
issue can be reproduced.

## Troubleshooting

- **The card opens as a separate window instead of on the page.** That page
  is one extensions cannot draw on, such as Chrome settings pages, the Web
  Store, or the built-in PDF viewer. The window is the fallback by design.
- **"No number found in that selection."** Highlight just the price,
  including its digits, and try again.
- **The keyboard shortcut does nothing.** Chrome only assigns the
  suggested shortcut if nothing else has claimed it. The popup shows the
  shortcut Chrome actually assigned; if it says none is assigned, set one
  at `chrome://extensions/shortcuts`. The right-click menu always works.
- **The rate date is a day or two old.** Reference rates are published on
  business days, so weekends and holidays reuse the last fixing. The card
  always shows the date so you can see how fresh it is.

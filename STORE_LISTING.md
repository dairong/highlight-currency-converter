# Chrome Web Store listing draft

Listing copy and reviewer answers for Highlight Currency Converter.
Version 1.3.2 was submitted on December 28, 2026 and is pending review,
so the extension is not on the Chrome Web Store yet. Localized summaries
and descriptions for 54 locales are prepared in `store/locales/`, ready to
paste into the dashboard after the first release is published. The latest tagged build, 1.5.0, has not been submitted. The localized
store copy in `store/locales/` predates the current menu label and
adjacent-currency detection and should be refreshed before it is applied.
Refreshing and applying the localized listings is tracked in issue #10,
the v1.4.x release issue.

## Name

Highlight Currency Converter

## Summary (132 characters max)

Highlight any price, right-click, and see it converted in a small card.
Set your default currencies once, change them anytime.

## Description

Booking a hotel priced in Canadian dollars, a train ticket in euros, or a
flight in yen? Highlight the price, right-click, and see it in your own
currency in a small card right next to your selection.

No refreshing the page. No switching the site's currency setting and losing
your place in the booking flow. No opening a converter tab and typing the
number again.

How it works:

- Highlight any price and right-click. The first menu item converts to
  your default target currency in one click, detecting the price's
  currency when it names one.
- Submenus offer other currencies in either direction, and the card itself
  has dropdowns for the full list, so changing currencies never needs a
  second right-click.
- Set your default convert-from and convert-to currencies once, in the
  toolbar popup or from the card. They drive the menu and the
  Ctrl+Shift+Y keyboard shortcut.
- If the price names its currency, like C$450 or €525, that is used
  automatically. Highlighting only the number works too: a currency
  marker touching the selection, spaces allowed, is picked up and the
  highlight grows to include it. A bare $450 uses your default, because
  on a Canadian site it means Canadian dollars.
- Highlight a whole price block, like "$120 per night, $840 total", and
  every figure is converted.
- Copy the result, or swap the pair, without leaving the page.
- Or convert the whole page at once from the popup, the conversion
  card, or the page right-click menu: every explicitly marked price
  in every detected source currency gets a chip beside it showing the
  converted value and its unit. The site's prices stay untouched, and
  Turn off removes every chip. Manual and per page only, never
  automatic.

Rates are daily reference rates from central banks via Frankfurter
(frankfurter.dev), shown with their date on every card. They are ideal for
comparing prices while you book. Your card issuer's rate will differ a
little.

Privacy first: the amount you highlight is converted on your own computer
and never sent anywhere. There is no account, no analytics, and no data
collection. The extension asks for no standing access to websites; it can
draw its card on a page only when you invoke it there.

Free and open source under the MIT licence. The full source code is on
GitHub at https://github.com/dairong/highlight-currency-converter, where
you can read exactly what the extension does, report a problem, or suggest
an improvement.

## Category

Tools, under the Productivity group, as selected in the dashboard.

## Permission justifications for review

- **contextMenus**: Adds the right-click conversion items shown when text
  is selected. This is the extension's primary interface.
- **storage**: Saves the user's default currencies and optional rate-source
  URL, and caches the daily exchange-rate table locally so it is fetched
  about once a day.
- **activeTab**: Grants temporary access to the current tab only when the
  user invokes the extension there via its context menu item, keyboard
  shortcut, or toolbar popup, so the conversion card can be shown next to
  the selection and the popup can prefill the highlighted amount.
- **scripting**: Injects the conversion-card script into the current tab
  under the activeTab grant, including whole-page annotation when the
  user asks for it from the popup, conversion card, or page context menu.
  No content script runs on pages the user has not invoked the extension on.
- **No host permission**: The public daily exchange-rate table is
  downloaded from api.frankfurter.dev as an ordinary CORS request,
  which that service explicitly allows from any origin. The request
  contains no user data, and the extension holds no site access
  permission.

## Privacy practices answers

- Single purpose: Convert prices between currencies and display the
  results in place, for a highlighted price or, on request, every
  explicitly marked price on the page.
- Data collected: None. No personally identifiable information, no health,
  financial, authentication, personal communications, location, web
  history, user activity, or website content is collected or transmitted.
  Highlighted text and, for whole-page conversion, visible page text
  are processed locally only and never transmitted.
- Data sold or shared: No.
- Remote code: No. All code is in the package. The only network responses
  are JSON exchange-rate tables, which are data, not code.
- Privacy policy:
  https://github.com/dairong/highlight-currency-converter/blob/main/PRIVACY.md
- Support: https://github.com/dairong/highlight-currency-converter/issues
- Source code: https://github.com/dairong/highlight-currency-converter
  (free and open source, MIT licence)

## Assets checklist

- [x] Store icon, 128x128 (`icons/icon128.png`), diagonal euro and
  dollar redesign; dashboard icon updates at the next submission.
- [x] Screenshots, 1280x800, in `store/screenshots/`, refreshed from
  real captures and ready for the next submission:
  1. `01-conversion-card.png`: yen price highlighted on a booking page,
     USD conversion card open next to it. Privacy-safe crop, no travel
     dates, property, or account details.
  2. `02-popup-settings.png`: popup opened by clicking the extension
     icon, with Settings open showing the keyboard shortcut and
     Change shortcut button. The popup is also the settings page.
  3. `03-context-menu.png`: right-click menu for a highlighted yen
     price, showing Convert to USD and the currency submenus.
     Privacy-safe crop.
- [x] Small promo tile, 440x280, in `store/promo-440x280.png`,
  refreshed with the real conversion card and ready for the next
  submission.
- [x] Privacy policy URL and support URL (GitHub, above).
- [x] Support email for the developer dashboard: a dedicated alias on
  the publisher account, not a personal address.
- [x] Developer account set up and version 1.3.2 submitted.
- [x] Screenshots refreshed and ready for the next submission.
- [ ] Refresh `store/locales/` copy before applying localized listings
  (tracked in issue #10, the v1.4.x release issue).

## Package

Upload `highlight-currency-converter-store.zip`, which has `manifest.json`
at the zip root and contains only runtime files. The source zip, with the
server, tests, and these documents, is for development and is not the store
package.

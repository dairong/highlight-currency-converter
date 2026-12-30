# Chrome Web Store listing draft

Listing copy and reviewer answers for Highlight Currency Converter.
Version 1.3.2 was submitted on December 28, 2026 and published on
December 29, 2026. Version 1.4.14 was submitted on December 29, 2026
from its tag and published on December 30, 2026, as recorded in
`store/SUBMISSION_1.4.14.md`, so the whole-page prototype in 1.5.0 is
not included. The developer Official URL submitted with 1.4.14 was the
verified https://dairong.org/. On December 30, 2026,
https://dairong.org/highlight-currency-converter/ went live as a 302
redirect to the GitHub repository. The dashboard rejected that path as
the Official URL because it is not itself verified in Google Search
Console, so the verified root URL remains the Official URL.
https://converter.dairong.org/ also returns a 302 redirect to the
GitHub repository. Its Search Console URL-prefix property was verified
on December 30, 2026 by HTML file; that verification file is served as
the sole exception to the redirect and must remain in place. The root
https://dairong.org/ site is unchanged. After the current
listing-description review publishes, the pending follow-up is to
submit an Official URL change to https://converter.dairong.org/.
Confirm David's go for that submission at that time unless his setup
choice is treated as covering it. This file
describes the latest tagged build, 1.5.0, which has not been submitted.
Localized summaries and descriptions for 54 locales in `store/locales/`
are refreshed for 1.4.14 capabilities, menu label, adjacent-currency
detection, the changeable shortcut, and the Enhanced Safe Browsing
new-developer note. All 54 detailed descriptions were applied exactly
in the dashboard and submitted as a listing-only update on December 30,
2026. That update is pending review with automatic publishing after
approval, while the published 1.4.14 package remains public. Tracking
is in issue #10, the v1.4.x release issue.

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
  Ctrl+Shift+Y keyboard shortcut, which can be changed from Settings.
  Settings shows the shortcut Chrome actually assigned, and Change
  shortcut lets you edit or clear it.
- If the price names its currency, like C$450 or €525, that is used
  automatically. Highlighting only the number works too: a currency
  marker touching the selection, spaces allowed, is picked up and the
  highlight grows to include it. A bare $450 uses your default, because
  on a Canadian site it means Canadian dollars.
- Highlight a whole price block, like "$120 per night, $840 total", and
  every figure is converted.
- Copy the result, or swap the pair, without leaving the page.
- The toolbar popup also converts an amount you type, and prefills it
  from your current selection when there is one.
- Supports 30 currencies and reads North American and European number
  formats. The interface is available in 54 locales, including
  right-to-left Arabic, Persian, and Hebrew, and follows light or dark
  mode. It works in iframes; on pages where extensions cannot draw,
  the conversion opens in a small popup window.
- Rates are cached for 20 hours. If a refresh fails, the last saved
  table is used and the card says it is stale. An optional custom rate
  server can be set in Settings, with Frankfurter as fallback. Copy
  diagnostics in the popup helps with bug reports and contains no
  highlighted text or amounts.
- Or convert the whole page at once: one click in the popup annotates
  every explicitly marked price with a chip beside it showing the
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

A note on Chrome's install warning: if you use Enhanced protection, Chrome
may say this extension is not trusted by Enhanced Safe Browsing. That is
Google's standard notice for a new Chrome Web Store developer, and Google
says trust generally takes a few months to establish. It is not a malware
or policy finding.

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
  user asks for it in the popup. No content script runs on pages the
  user has not invoked the extension on.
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
  dollar redesign; uploaded to the dashboard with the 1.4.14 submission.
- [x] Screenshots, 1280x800, in `store/screenshots/`, refreshed from
  real captures and uploaded with the 1.4.14 submission:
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
  refreshed with the real conversion card and uploaded with the
  1.4.14 submission.
- [x] Privacy policy URL and support URL (GitHub, above).
- [x] Support email for the developer dashboard: a dedicated alias on
  the publisher account, not a personal address.
- [x] Developer account set up and version 1.3.2 published.
- [x] Screenshots refreshed and uploaded with the 1.4.14 submission.
- [x] Apply refreshed localized listings from `store/locales/` in the
  dashboard. All 54 detailed descriptions were applied exactly and
  submitted as a listing-only update on December 30, 2026, pending
  review with automatic publishing after approval (tracked in issue
  #10 until it publishes).

## Package

Upload `highlight-currency-converter-store.zip`, which has `manifest.json`
at the zip root and contains only runtime files. The source zip, with the
server, tests, and these documents, is for development and is not the store
package.

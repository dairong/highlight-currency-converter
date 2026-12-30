# Chrome Web Store submission: 1.4.14

Submitted December 29, 2026 after version 1.3.2 was verified live on
the Chrome Web Store, and published December 30, 2026. The developer
Official URL is the verified https://dairong.org/. This package is built from tag `v1.4.14` only.
Whole-page conversion from 1.5.0 and PR #19 are not included.

## Package

- File: `highlight-currency-converter-1.4.14-store.zip`
- Size: 127,908 bytes. SHA-256:
  `aa206097b921665d5f397c732103fb4061aae527fad2d9f9d9ea76defe7c420a`.
- Manifest at zip root, version 1.4.14.
- Permissions: `contextMenus`, `storage`, `activeTab`, `scripting`.
- No host permissions, no standing content script, no externally
  connectable surface.
- Runtime files only: manifest, background/content/lib/popup files,
  three icons, and 54 locale `messages.json` files (64 files total).

## Listing copy

### Summary

Highlight any price, right-click, and see it converted in a small card.
Set your default currencies once, change them anytime.

### Description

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
- If the price names its currency, like C$450 or €525, that is used
  automatically. Highlighting only the number works too: a currency
  marker touching the selection, spaces allowed, is picked up and the
  highlight grows to include it. A bare $450 uses your default, because
  on a Canadian site it means Canadian dollars.
- Highlight a whole price block, like "$120 per night, $840 total", and
  every figure is converted.
- Copy the result, or swap the pair, without leaving the page.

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

## Dashboard checklist

- [x] Upload the exact 1.4.14 store zip above. Do not upload a package
  built from main.
- [x] Replace screenshots with `store/screenshots/01-conversion-card.png`,
  `02-popup-settings.png`, and `03-context-menu.png` (all 1280x800).
- [x] Replace the small promo tile with `store/promo-440x280.png`
  (440x280).
- [x] Replace the store icon with the diagonal icon in
  `icons/icon128.png` (128x128; source artwork
  `store/icon-final-1024.png`).
- [x] Category: Tools, under Productivity.
- [x] Support URL:
  https://github.com/dairong/highlight-currency-converter/issues
- [x] Privacy policy URL for this submission:
  https://github.com/dairong/highlight-currency-converter/blob/v1.4.14/PRIVACY.md
  Use the tagged policy so the reviewer does not see whole-page wording
  from the unsubmitted 1.5.0 line.
- [x] Clear the stale host-permission justification. Version 1.4.14 has
  no host permission.
- [x] Apply the permission justifications and privacy answers below.
- [x] Apply refreshed localized listings from `store/locales/` for the
  dashboard locales. All 54 detailed descriptions were applied exactly,
  including the English variants, and submitted as a listing-only update
  on December 30, 2026. The update is pending review with automatic
  publishing after approval, while the published 1.4.14 package remains
  public.
- [x] After submission, create the GitHub Release for v1.4.14 with
  CHANGELOG notes, submission status, and the exact submitted zip.

## Single purpose

Convert a user-highlighted price between currencies and display the result
in place next to the selection.

## Permission justifications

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
  under the activeTab grant. No content script runs on pages the user has
  not invoked the extension on.
- **Host permission**: None. The public daily exchange-rate table is
  downloaded from api.frankfurter.dev as an ordinary CORS request, which
  that service explicitly allows from any origin. The request contains no
  user data, and the extension holds no site access permission.

## Privacy practices answers

- Data collected: None. No personally identifiable information, health,
  financial, authentication, personal communications, location, web
  history, user activity, or website content is collected or transmitted.
  Highlighted text and the few characters touching it are processed
  locally only.
- Data sold or shared: No.
- Remote code: No. All code is in the package. Network responses are JSON
  exchange-rate tables, which are data, not code.
- Certifications: data is not sold, not used for unrelated purposes, and
  not used for creditworthiness or lending.

## Post-submission listing audit (December 29, 2026)

David noticed the live store description named Ctrl+Shift+Y without
saying it can be changed. The English copy submitted above does say
"which can be changed from Settings", but all 54 localized listings in
`store/locales/` omitted it, and the submitted English description
also omitted popup direct conversion and selection prefill, the
30-currency count, 54 locales and RTL, light/dark mode, iframe and
restricted-page fallback, number formats, the optional custom rate
server, Copy diagnostics, and 20-hour rate caching with stale-table
labeling. The localized listings and `STORE_LISTING.md` have been
refreshed to cover those 1.4.14 capabilities, with no whole-page
(1.5.0) claims. All 54 detailed descriptions were applied exactly in
the dashboard and submitted as a listing-only update on December 30,
2026, pending review with automatic publishing after approval. The
pre-submission
store listing audit is now a standing gate in `AGENTS.md`, enforced
by locale tests and the codified checks registry. A December 30, 2026
pre-dashboard audit also found the refreshed localized listings omitted
the Enhanced Safe Browsing new-developer note present in the submitted
English copy; a localized equivalent was added to all 54 listings and
the mechanical audit now requires that marker. The December 30 listing
update also tried https://dairong.org/highlight-currency-converter/ as
the Official URL. That path is live as a redirect to the GitHub
repository, but the dashboard rejected it because the path itself is
not verified in Google Search Console, so the verified
https://dairong.org/ root remains the Official URL for now.
https://converter.dairong.org/ was then set up as a 302 redirect to
the GitHub repository, and its Search Console URL-prefix property was
verified on December 30, 2026 by HTML file. That verification file
must remain in place, and the root site is unchanged. After the
current listing-description review publishes, submit an Official URL
change to https://converter.dairong.org/, confirming David's go for
that submission at that time unless his setup choice is treated as
covering it.

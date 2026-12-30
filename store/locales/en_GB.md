# en_GB

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Highlight any price, right-click, and see it converted in a small card. Set your default currencies once, change them anytime.

## Description

Booking a hotel priced in Canadian dollars, a train ticket in euros, or a flight in yen? Highlight the price, right-click, and see it in your own currency in a small card right next to your selection.

No refreshing the page. No switching the site's currency setting and losing your place in the booking flow. No opening a converter tab and typing the number again.

How it works:

- Highlight any price and right-click. The first menu item converts to your default target currency in one click, detecting the price's currency when it names one.

- Submenus offer other currencies in either direction, and the card itself has dropdowns for the full list, so changing currencies never needs a second right-click.
- Set your default convert-from and convert-to currencies once, in the toolbar popup or from the card. They drive the menu and the Ctrl+Shift+Y keyboard shortcut (you can change it in Settings).
- If the price names its currency, like C$450 or €525, that is used automatically. A bare $450 uses your default, because on a Canadian site it means Canadian dollars.
- Highlighting only the number works too: a currency marker touching the selection, spaces allowed, is picked up and the highlight grows to include it.

- Highlight a whole price block, like "$120 per night, $840 total", and every figure is converted.
- Copy the result, or swap the pair, without leaving the page.

Rates are daily reference rates from central banks via Frankfurter (frankfurter.dev), shown with their date on every card. They are ideal for comparing prices while you book. Your card issuer's rate will differ a little.

Privacy first: the amount you highlight is converted on your own computer and never sent anywhere. There is no account, no analytics, and no data collection. The extension asks for no standing access to websites; it can draw its card on a page only when you invoke it there.

- The toolbar popup also converts an amount you type, and prefills it from your current selection when there is one. Settings shows the shortcut Chrome assigned, and Change shortcut lets you edit or clear it.

- Supports 30 currencies and reads North American and European number formats. The interface is available in 54 locales, including right-to-left Arabic, Persian, and Hebrew, and follows light or dark mode. It works in iframes; on pages where extensions cannot draw, the conversion opens in a small popup window.

- Rates are cached for 20 hours. If a refresh fails, the last saved table is used and the card says it is stale. An optional custom rate server can be set in Settings, with Frankfurter as fallback. Copy diagnostics in the popup helps with bug reports and contains no highlighted text or amounts.

Free and open source under the MIT licence. The full source code is on GitHub at https://github.com/dairong/highlight-currency-converter, where you can read exactly what the extension does, report a problem, or suggest an improvement.

A note on Chrome's install warning: if you use Enhanced protection, Chrome may say this extension is not trusted by Enhanced Safe Browsing. That is Google's standard notice for a new Chrome Web Store developer, and Google says trust generally takes a few months to establish. It is not a malware or policy finding.

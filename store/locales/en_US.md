# en_US

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 menu label and adjacent-currency detection. Paste after 1.4.14 publishes.

## Summary

Highlight any price, right-click, and see it converted in a small card. Set your default currencies once, change them anytime.

## Description

Booking a hotel priced in Canadian dollars, a train ticket in euros, or a flight in yen? Highlight the price, right-click, and see it in your own currency in a small card right next to your selection.

No refreshing the page. No switching the site's currency setting and losing your place in the booking flow. No opening a converter tab and typing the number again.

How it works:

- Highlight any price and right-click. The first menu item converts to your default target currency in one click, detecting the price's currency when it names one.

- Submenus offer other currencies in either direction, and the card itself has dropdowns for the full list, so changing currencies never needs a second right-click.
- Set your default convert-from and convert-to currencies once, in the toolbar popup or from the card. They drive the menu and the Ctrl+Shift+Y keyboard shortcut.
- If the price names its currency, like C$450 or €525, that is used automatically. A bare $450 uses your default, because on a Canadian site it means Canadian dollars.
- Highlighting only the number works too: a currency marker touching the selection, spaces allowed, is picked up and the highlight grows to include it.

- Highlight a whole price block, like "$120 per night, $840 total", and every figure is converted.
- Copy the result, or swap the pair, without leaving the page.

Rates are daily reference rates from central banks via Frankfurter (frankfurter.dev), shown with their date on every card. They are ideal for comparing prices while you book. Your card issuer's rate will differ a little.

Privacy first: the amount you highlight is converted on your own computer and never sent anywhere. There is no account, no analytics, and no data collection. The extension asks for no standing access to websites; it can draw its card on a page only when you invoke it there.

Free and open source under the MIT license. The full source code is on GitHub at https://github.com/dairong/highlight-currency-converter, where you can read exactly what the extension does, report a problem, or suggest an improvement.

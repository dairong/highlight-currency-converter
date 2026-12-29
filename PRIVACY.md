# Privacy policy for Highlight Currency Converter

Last updated: December 29, 2026.

Highlight Currency Converter does not collect, store, sell, or share any
personal data. There is no account, no analytics, no advertising, and no
tracking of any kind.

## What the extension does with your data

- **Highlighted text stays on your computer.** When you highlight a price
  and ask for a conversion, the amount is read from your selection and
  converted locally in your browser. It is never transmitted anywhere.
- **Settings stay in your browser.** Your default currencies and optional
  custom rate-server URL are stored using Chrome's extension storage. If
  you use Chrome sync, Chrome may sync those settings across your own
  devices under your Google account, the same way it syncs bookmarks. The
  developer has no access to them.
- **Cached exchange rates stay in your browser.** A table of daily public
  exchange rates is cached locally so the extension does not need to ask
  for it repeatedly.
- **One small network request.** To get current rates, the extension
  periodically downloads a public table of daily exchange rates from
  Frankfurter (api.frankfurter.dev). The request
  contains no amount, no currency pair, and no highlighted text; it asks
  for the same public table every user asks for. The extension holds no
  site access permission for this: the table is a public file served
  with CORS headers. Like any web request it necessarily carries your
  IP address, browser user agent, and the extension origin
  header every CORS request carries, which is the same public extension
  ID for every user.
  Frankfurter states that its API keeps no request logs. If you configure
  your own rate server in settings, that server is contacted first, and
  its operator's practices apply to that request, and you use it at
  your own risk. If it cannot be reached, the extension falls back to Frankfurter so conversions keep
  working.
- **Page access is temporary and user-invoked.** The extension can draw its
  conversion card on the current page only after you use its right-click
  menu item or keyboard shortcut on that page. Opening the toolbar popup
  also reads your current text selection on the active tab, locally, to
  prefill the amount. When you highlight only a number, the extension
  also looks at the page text immediately touching the selection, a few
  dozen characters on each side, locally, to see whether a currency
  marker sits next to the number, and it may expand your highlight to
  include that marker. Whole-page conversion, started only by clicking
  Convert prices on this page in the popup, the matching button on the
  conversion card, or the matching page context menu item, reads the
  visible text of the current page locally to find explicitly marked
  prices and draw converted chips beside them; Turn off removes the
  chips. It does not
  record or transmit page content. The chips themselves are drawn on
  the page, so the site can see the converted values shown, the same
  way it can see anything else rendered in its page. The extension
  does not record browsing history or form data.

## Changes

If this policy ever changes, the updated version will be published with the
extension's listing and in its source repository before the change takes
effect.

## Contact

Questions about this policy can be sent through the support contact listed
on the extension's Chrome Web Store page.

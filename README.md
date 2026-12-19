# Plain Feed for YouTube™

A browser extension that hides Shorts and the "Most relevant" and "Explore more topics" shelves on YouTube.

## What it hides

Each item below can be toggled independently from the extension's popup.

### Hide Shorts (default: enabled)

Hides the Shorts shelf (ja: ショート) on the Home and Subscriptions feeds.

### Hide Shorts in search (default: enabled)

Hides the Shorts shelf on search results pages.

### Hide Shorts in the sidebar (default: enabled)

Hides the Shorts entry in the left sidebar on all pages.

### Hide "Most relevant" (default: enabled)

Hides the "Most relevant" shelf (ja: 「関連が強い」) on the Subscriptions feed.

### Hide "Explore more topics" (default: enabled)

Hides the "Explore more topics" shelf (ja: 「その他のトピック」) wherever it appears (typically the Home page).

## Installation

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome.
3. Turn on Developer mode (top right).
4. Click "Load unpacked" and select the repository root.
5. Visit `https://www.youtube.com/` or `https://www.youtube.com/feed/subscriptions` to verify.

## Settings

Click the toolbar icon to open the popup and toggle any of the items above.
Settings are saved as you change them and sync across the devices signed in to
the same Chrome profile. Reload an open YouTube tab if a change does not show up
right away.

## Releasing

Bump `version` in `manifest.json`, then push a matching `v<version>` tag.
GitHub Actions publishes it to the Chrome Web Store.

## License

This software is licensed under the MIT license. See [LICENSE](LICENSE) for details.

## Disclaimer

"YouTube" is a trademark of Google LLC. This extension is not affiliated with or endorsed by Google.
This extension is not affiliated with YouTube / Google LLC in any way.
Use at your own risk. The developer is not responsible for any damages incurred through the use of this extension.

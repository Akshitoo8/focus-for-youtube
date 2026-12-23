# Chrome Web Store Listing — Focus for YouTube™

> Last Updated: 2026-12-23
> Extension ID: `lfabolnaijljkeoleoecoalhfplhijcn`

## Store Listing

**Extension Name** [REQUIRED]
`Focus for YouTube™`

**Short Description** [REQUIRED] *(124 / 132 chars)*
`Block YouTube Shorts, Home Feed, Comments, Recommendations & Playables. Redirect YouTube to Subscriptions or any focus page.`

**Detailed Description** [REQUIRED] *(Plain text for CWS — no markdown)*
```
Take back control of your time on YouTube by blocking Shorts, the Home Feed, Comments, Recommended videos, and distracting pages.

Focus for YouTube™ lets you turn YouTube into an intentional tool for learning, subscriptions, and search—without algorithmic rabbit holes.

FEATURES
• Hide Distractions & Feeds — Hide Home Feed videos (while keeping the search bar), the Recommended sidebar (Up Next), Comments, End Screens & Cards, and Shorts across search results and feeds.
• Block Distracting Pages — Remove sidebar links and automatically redirect away from Shorts, Home, Playables, Trending, Explore, History, Watch Later, Gaming, Live, Music, Movies & TV, Sports, or Podcasts.
• Custom Default Page — Open YouTube directly to Subscriptions, Watch Later, History, or any focus page you choose.
• Logo Redirect — Optionally make the YouTube logo take you straight to your chosen default page instead of Home.
• Instant & Flicker-Free — Hides blocked elements before the page flashes and applies changes immediately to open YouTube tabs.
• Light & Dark Mode — Clean, lightweight popup with theme support that syncs your preferences across your Chrome browsers.

HOW TO USE
1. Click the Focus for YouTube™ icon in your Chrome toolbar.
2. Choose your Default Page (for example, Subscriptions).
3. Toggle on any distractions to hide (such as Home Feed Videos, Recommended Sidebar, or Shorts Everywhere) or specific pages to block.
4. Changes take effect immediately on any open YouTube tab.

PRIVACY
Focus for YouTube™ does not collect, track, or sell your personal data or browsing history. Your settings stay in your browser and optionally sync across your signed-in Chrome devices.

PERMISSIONS
• "Read and change your data on www.youtube.com" — Needed solely to hide the YouTube sections you toggle off and redirect blocked YouTube pages to your chosen default page. The extension never runs on any other website.
• Storage — Saves your blocked-page and display preferences.

SUPPORT
Questions, bug reports, or feature requests? Email akshitvikram@gmail.com or visit the support hub on the Chrome Web Store listing.

Version 1.1.0 — Added instant toggles for Home Feed Videos, Recommended Sidebar, Comments, End Screens, and Shorts in Search; flicker-free hiding; smoother in-page navigation redirects; and 7-language listing support.
```

**Category** [REQUIRED]
`Productivity > Tools`

**Single Purpose** [REQUIRED]
`Blocks distracting YouTube sections and redirects blocked YouTube pages to a user-selected focus page.`

**Primary Language** [REQUIRED]
`English` (with localized `manifest.json` metadata in `en`, `de`, `pt_BR`, `es`, `fr`, `hi`, `tr`)

---

## Graphics & Assets

| Asset | Dimensions | Status | Filename / Notes |
|-------|-----------|--------|------------------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `icons/128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 | ✅ Ready | Title card: "Reclaim Your Focus on YouTube™" |
| Screenshot 2 [RECOMMENDED] | 1280×800 | ✅ Ready | "REMOVE SECTIONS THAT DISTRACT" |
| Screenshot 3 [RECOMMENDED] | 1280×800 | ✅ Ready | "REDIRECT TO WHERE IT MATTERS" |
| Screenshot 4 | 1280×800 | ✅ Ready | `store-assets/screenshot-4-popup-v1.1.0.png` (Light & Dark Mode v1.1.0 popup) |
| Small Promo Tile [RECOMMENDED] | 440×280 | ✅ Ready | Uploaded in CWS Console |
| Marquee Promo Tile | 1400×560 | ✅ Ready | Uploaded in CWS Console |

---

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `storage` | permissions | Stores the user's selected blocked pages, hidden YouTube UI elements, default redirect page, logo-redirect toggle, and light/dark popup theme locally and via Chrome's built-in sync. |
| `declarativeNetRequest` | permissions | Redirects top-level navigation from user-blocked YouTube URLs (such as `/shorts` or `/`) directly to the user's chosen default YouTube page before the distracting page loads. |
| `https://www.youtube.com/*` | host_permissions | Strictly scoped to `www.youtube.com` so the extension can hide user-selected YouTube UI elements (Shorts shelves, Home feed, comments, recommendations, end screens, sidebar links) and handle in-page YouTube navigation redirects. |

---

## Privacy & Data Use

### Data Collection
**Does the extension collect user data?** No

| Data Type | Collected? | Transmitted Off-Device? | Purpose | Shared with Third Parties? |
|-----------|-----------|------------------------|---------|---------------------------|
| Personally identifiable info | No | No | — | No |
| Health info | No | No | — | No |
| Financial info | No | No | — | No |
| Authentication info | No | No | — | No |
| Personal communications | No | No | — | No |
| Location | No | No | — | No |
| Web history | No | No | — | No |
| User activity | No | No | — | No |
| Website content | No | No | — | No |

*Note: User preferences (`blockedPages`, `hiddenElements`, `defaultPage`, `logoRedirect`, `theme`) are stored using Chrome's `storage.sync` (handled by Chrome's built-in browser sync if the user is signed in) and `storage.local` (`installedAt`, `reviewPromptDismissed`). Zero telemetry or external requests are made by the extension.*

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

---

## Privacy Policy & URLs

* **Privacy Policy URL [REQUIRED]:** `https://akshitoo8.github.io/focus-for-youtube/privacy.html` *(source at `docs/privacy.html`)*
* **Homepage / Official URL [RECOMMENDED]:** `https://akshitoo8.github.io/focus-for-youtube/` *(source at `docs/index.html`)*
* **Support URL:** `https://github.com/Akshitoo8/focus-for-youtube/issues` (or `https://akshitoo8.github.io/focus-for-youtube/#support`)

---

## Distribution & Developer Info

* **Visibility:** Public
* **Regions:** All regions (Free of charge)
* **Publisher Name [REQUIRED]:** `Akshit`
* **Contact Email [REQUIRED]:** `akshitvikram@gmail.com`
* **Trader Status:** Non-trader

---

## Featured Badge Readiness Checklist

- [x] Manifest V3 with zero deprecated APIs
- [x] Strictly minimal permissions (`storage`, `declarativeNetRequest`, `https://www.youtube.com/*` only — no `<all_urls>`, no `tabs`)
- [x] Clean, responsive popup UI with light & dark mode
- [x] All store graphics present (`128×128` icon, 4 screenshots, `440×280` small promo tile, `1400×560` marquee tile)
- [ ] Live Privacy Policy URL & Homepage URL entered in CWS Developer Console (enable GitHub Pages from `docs/`)
- [ ] Submit Featured badge self-nomination via Chrome Web Store Developer Support form once `v1.1.0` + URLs are live

### Featured Badge Self-Nomination Pitch (Ready to Paste)
Submit at `https://support.google.com/chrome_webstore/contact/one_stop_support` (`My item` → `I want to nominate my extension to receive a Featured badge`):
> Focus for YouTube™ (`lfabolnaijljkeoleoecoalhfplhijcn`) is a Manifest V3 extension that helps users stay focused on YouTube by hiding distracting sections (Shorts, Home Feed, Comments, Recommendations, End Screens) and redirecting blocked YouTube pages to a chosen focus page. It uses strictly minimal permissions (`storage`, `declarativeNetRequest`, and `https://www.youtube.com/*` only), collects zero personal data, supports light/dark mode and 7 languages (`en`, `de`, `pt_BR`, `es`, `fr`, `hi`, `tr`), and includes complete store graphics and a public privacy policy.

---

## Cross-Browser Distribution
* **Chrome Web Store & Microsoft Edge Add-ons:** `FocusForYT_1.1.0.zip` (Manifest V3 service worker).
* **Firefox Add-ons (AMO):** `FocusForYT_1.1.0_firefox.zip` (Manifest V3 event page `background.scripts` + `browser_specific_settings.gecko`).

---

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| `1.1.0` | `2026-12-23` | Added 5 distraction toggles (Home Feed, Recommendations, Comments, End Screens, Shorts in Search); CSS-first flicker-free hiding; SPA navigation redirect hooks; serialized dynamic rule cleanup fix; 14-day review banner; 7-locale `_locales/` i18n. | Submitted (Pending review, auto-publish) |
| `1.0.1` | `2026-06-15` | Previous production release. | Published |
| `0.0.3` | `2025-04-20` | Early FocusForYT release. | Superseded |
| `0.0.1` | `2025-04-02` | Initial Chrome Web Store release. | Superseded |

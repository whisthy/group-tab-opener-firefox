# Group Tab Opener (Csoportos lapnyitó)

A Firefox extension to launch groups of websites as background tabs, with
optional per-site muting, multiple profiles, and a localized / themable UI.

Available on Firefox Add-ons:
<https://addons.mozilla.org/firefox/addon/group-tab-opener/>

Source code: <https://github.com/whisthy/group-tab-opener-firefox>

---

## Install

### From Firefox Add-ons (recommended)

1. Open <https://addons.mozilla.org/firefox/addon/group-tab-opener/>
2. Click **Add to Firefox**.
3. Confirm the permission prompt.

Updates are delivered automatically by Firefox. The extension is signed by
Mozilla and works in both regular and private windows.

### From source (development)

```bash
git clone https://github.com/whisthy/group-tab-opener-firefox.git
cd group-tab-opener-firefox

Then in Firefox, open about:debugging → This Firefox →
Load Temporary Add-on… and select manifest.json.

    Temporary builds are unsigned and must be reloaded after restarting Firefox.

Features

    Unlimited profiles — each with its own list of sites.

    Per-site settings — display name, URL, and "start muted" flag.

    Reordering — move sites inside a profile, and reorder profiles too.

    Popup launcher — the first 4 profiles appear as buttons; the rest are
    available in a More… dropdown (auto-launches on selection).

    Safety check — asks for confirmation when a profile would open more
    than 9 tabs at once.

    Localized UI — Automatic (browser), English, Magyar.

    Theme — Automatic (browser), Light, Dark.

    Local storage only — all data lives in browser.storage.local.

    Non-destructive — deleting a profile or site only removes it from the
    extension's list; already-open tabs are never closed.

Usage

    Open Settings from the popup.

    Create one or more profiles.

    Add sites to each profile (name, URL, optional mute).

    Reorder profiles and sites with the Up / Down buttons.

    Open the popup and click a profile button (or pick one from More…).

    All sites open as background tabs in the current window. Muted sites
    start muted.

Deleting a profile or site only removes it from the extension's list;
already-open tabs are not closed.
Popup

    The first 4 profiles appear as buttons.

    Remaining profiles are under More…; selecting one launches it
    immediately.

    If the selected profile would open more than 9 tabs, a confirmation
    dialog appears.

Settings

    Profiles — create, rename, delete, and reorder.

    Sites — add, edit, reorder, remove; toggle per-site mute.

    Appearance — language and theme.

    Changes are saved automatically.

Localization

The UI ships with English and Magyar (Hungarian).

    By default the language follows the browser
    (browser.i18n.getUILanguage()).

    The user can override it in Settings → Language (Automatic / English /
    Magyar). An explicit choice is persisted across sessions.

    The same rule applies to the theme (Automatic / Light / Dark), which
    follows the browser's prefers-color-scheme when set to Automatic.

To add a new language:

    Add a new entry to the TRANSLATIONS object in common.js.

    Add a matching <option> to the #language select in options.html.

Privacy

Group Tab Opener does not collect, transmit, or share any data.

    All profiles, sites, and preferences are stored locally via
    browser.storage.local.

    No analytics, telemetry, remote fonts, or external requests.

    No host permissions and no background scripts.

Permissions
Permission	Why it is needed
tabs	Create background tabs and mute them per site.
storage	Persist profiles, sites, and UI preferences locally.

No <all_urls> host permission is requested.
Compatibility

    Firefox 109 or newer (Manifest V3).

    Tested on Firefox Desktop (Windows, macOS, Linux).

Release notes
1.0.0 — first public release

    Multiple profiles with reorderable site lists.

    Per-site muting on launch.

    Popup with the first 4 profiles as buttons and a More… dropdown.

    Confirmation dialog when more than 9 tabs would be opened.

    Language switcher (Automatic / English / Magyar).

    Theme switcher (Automatic / Light / Dark).

    Fully local storage; no telemetry.

Full changelog:
https://github.com/whisthy/group-tab-opener-firefox/releases
Contributing

    Issues — https://github.com/whisthy/group-tab-opener-firefox/issues

    Discussions — https://github.com/whisthy/group-tab-opener-firefox/discussions

License

MIT License. See
LICENSE.
Links

    Firefox Add-ons: https://addons.mozilla.org/firefox/addon/group-tab-opener/

    Source: https://github.com/whisthy/group-tab-opener-firefox

    Issues: https://github.com/whisthy/group-tab-opener-firefox/issues
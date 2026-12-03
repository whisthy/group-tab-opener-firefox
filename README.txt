# Group Tab Opener (Csoportos lapnyitó)

A Firefox extension to launch groups of websites as background tabs, with
optional per-site muting, multiple profiles, and localized / themable UI.

---

## Features

- **Unlimited profiles** — each with its own list of sites.
- **Per-site settings** — display name, URL, and "start muted" flag.
- **Reordering** — move sites inside a profile, and reorder profiles too.
- **Popup launcher** — the first 4 profiles appear as buttons; the rest are
  available in a *More…* dropdown (auto-launches on selection).
- **Safety check** — prompts for confirmation when a profile would open more
  than 9 tabs at once.
- **Localized UI** — Automatic (browser), English, Magyar.
- **Theme** — Automatic (browser), Light, Dark.
- **Local storage only** — all data lives in `browser.storage.local`.
- **Non-destructive** — deleting a profile/site only removes it from the
  extension's list; open tabs are never closed.

---

## Installation (temporary / development)

1. Open `about:debugging` in Firefox.
2. Go to **This Firefox**.
3. Click **Load Temporary Add-on…**.
4. Select `manifest.json` from the unpacked folder.
5. The extension icon appears in the toolbar. Use **Settings** to manage profiles.

> **Note:** this is an unsigned development build. After restarting Firefox
> the add-on must be reloaded. Permanent installation requires a signature
> from Mozilla (AMO).

---

## Usage

1. Open **Settings** from the popup.
2. Create one or more profiles.
3. Add sites to each profile (name, URL, optional mute).
4. Reorder profiles and sites with the **Up** / **Down** buttons.
5. Open the popup and click a profile button (or pick one from **More…**).
6. All sites open as background tabs in the current window. Muted sites
   start muted.

Deleting a profile or site only removes it from the extension's list;
already-open tabs are not closed.

---

## Project structure

| File | Purpose |
| --- | --- |
| `manifest.json` | Manifest V3 declaration. |
| `popup.html` / `popup.js` | Toolbar popup UI. |
| `options.html` / `options.js` | Settings page. |
| `common.js` | Shared i18n + theme helpers. |

---

## Localization

The UI ships with **English** and **Magyar (Hungarian)**. By default the
language follows the browser (`browser.i18n.getUILanguage()`), but the user
can override it in Settings. An explicit choice is persisted.

To add a new language, extend the `TRANSLATIONS` object in `common.js` and
add a corresponding `<option>` to the `#language` select in `options.html`.

---

## Persisted settings

Stored under `browser.storage.local`:

| Key | Type | Description |
| --- | --- | --- |
| `profiles` | `Array<{id, name, sites[]}>` | Profile definitions. |
| `lastProfileId` | `string` | Last launched profile id. |
| `language` | `"auto" \| "en" \| "hu"` | UI language. |
| `theme` | `"auto" \| "light" \| "dark"` | UI theme. |

---

## Version

The version is defined in `manifest.json` and rendered dynamically in the
Settings footer via `browser.runtime.getManifest().version`.

---

## License

See the repository for license information.
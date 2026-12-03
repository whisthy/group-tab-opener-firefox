/* Shared i18n + theme helpers */

const TRANSLATIONS = {
  en: {
    // popup
    popupMore: 'More…',
    popupSettings: 'Settings',
    popupNoProfiles: 'Create a profile first in Settings.',
    popupNoSites: 'This profile has no sites yet.',
    popupConfirmMany: 'This profile would open {count} tabs at once. Continue?',
    popupCancelled: 'Opening cancelled.',
    popupOpening: 'Opening tabs…',
    popupOpened: '{count} tabs opened.',

    // options
    optTitle: 'Group Tab Opener – Settings',
    optIntro: 'Profiles and sites are stored locally in Firefox.',
    optPreferencesHeading: 'Appearance and language',
    optLanguage: 'Language',
    optTheme: 'Theme',
    optAuto: 'Automatic',
    optThemeLight: 'Light',
    optThemeDark: 'Dark',
    optProfiles: 'Profiles',
    optProfilesAria: 'Profile to edit',
    optUp: 'Up',
    optDown: 'Down',
    optRename: 'Rename',
    optDeleteProfile: 'Delete profile',
    optNewProfilePlaceholder: 'New profile name',
    optAddProfile: 'New profile',
    optSitesHeading: 'Sites in profile "{name}"',
    optSitesHeadingNoProfile: 'Sites',
    optNoProfile: 'No profile selected.',
    optNoSites: 'This profile has no sites yet.',
    optSiteName: 'Display name',
    optSiteUrl: 'https://example.com',
    optSiteMuted: 'Start muted',
    optSiteRemove: 'Remove from profile',
    optAddSiteHeading: 'Add a site',
    optAddSiteButton: 'Add',
    optStatusInvalidUrl: 'Please enter a valid http or https URL.',
    optStatusProfileCreated: 'Profile created.',
    optStatusProfileRenamed: 'Profile renamed.',
    optStatusProfileDeleted: 'Profile deleted.',
    optStatusSiteAdded: 'Site added.',
    optStatusProfileOrderChanged: 'Profile order updated.',
    optStatusNameRequired: 'Please enter a name for the new profile.',
    optStatusNameEmpty: 'Profile name cannot be empty.',
    optRenamePrompt: 'New profile name:',
    optDeleteConfirm: 'Delete profile "{name}" and its site list? Open tabs will not be closed.',
    optCreateProfileFirst: 'Create a profile first.',
    optFooterVersion: 'Version {version}'
  },
  hu: {
    popupMore: 'Továbbiak…',
    popupSettings: 'Beállítások',
    popupNoProfiles: 'Előbb hozz létre egy profilt a Beállításokban.',
    popupNoSites: 'Ebben a profilban még nincs weboldal.',
    popupConfirmMany: 'Ez a profil {count} lapot nyitna meg egyszerre. Biztosan folytatod?',
    popupCancelled: 'Megnyitás megszakítva.',
    popupOpening: 'Lapok megnyitása…',
    popupOpened: '{count} lap megnyitva.',

    optTitle: 'Csoportos lapnyitó – Beállítások',
    optIntro: 'A profilok és weboldalak a Firefoxban, helyben tárolódnak.',
    optPreferencesHeading: 'Megjelenés és nyelv',
    optLanguage: 'Nyelv',
    optTheme: 'Téma',
    optAuto: 'Automatikus',
    optThemeLight: 'Világos',
    optThemeDark: 'Sötét',
    optProfiles: 'Profilok',
    optProfilesAria: 'Szerkesztendő profil',
    optUp: 'Fel',
    optDown: 'Le',
    optRename: 'Átnevezés',
    optDeleteProfile: 'Profil törlése',
    optNewProfilePlaceholder: 'Új profil neve',
    optAddProfile: 'Új profil',
    optSitesHeading: 'Weboldalak a(z) „{name}” profilban',
    optSitesHeadingNoProfile: 'Weboldalak',
    optNoProfile: 'Nincs kiválasztott profil.',
    optNoSites: 'Ebben a profilban még nincs weboldal.',
    optSiteName: 'Megjelenő név',
    optSiteUrl: 'https://pelda.hu',
    optSiteMuted: 'Némítva',
    optSiteRemove: 'Eltávolítás a profilból',
    optAddSiteHeading: 'Weboldal hozzáadása',
    optAddSiteButton: 'Hozzáadás',
    optStatusInvalidUrl: 'Érvényes http vagy https webcímet adj meg.',
    optStatusProfileCreated: 'Profil létrehozva.',
    optStatusProfileRenamed: 'Profil átnevezve.',
    optStatusProfileDeleted: 'Profil törölve.',
    optStatusSiteAdded: 'Weboldal hozzáadva.',
    optStatusProfileOrderChanged: 'Profil sorrendje módosítva.',
    optStatusNameRequired: 'Adj nevet az új profilnak.',
    optStatusNameEmpty: 'A profil neve nem lehet üres.',
    optRenamePrompt: 'A profil új neve:',
    optDeleteConfirm: 'Törlöd a(z) „{name}” profilt és a benne tárolt weboldal-listát? A már megnyitott fülek nem záródnak be.',
    optCreateProfileFirst: 'Előbb hozz létre egy profilt.',
    optFooterVersion: 'Verzió {version}'
  }
};

/* ---------- language ---------- */

function detectBrowserLang() {
  let ui = '';
  try {
    if (typeof browser !== 'undefined' && browser.i18n && browser.i18n.getUILanguage) {
      ui = browser.i18n.getUILanguage();
    }
  } catch (_) { /* ignore */ }
  if (!ui) ui = navigator.language || 'en';
  return ui.toLowerCase().startsWith('hu') ? 'hu' : 'en';
}

let __lang = 'en';

async function initI18n() {
  const data = await browser.storage.local.get({ language: 'auto' });
  const stored = data.language;
  __lang = (stored === 'en' || stored === 'hu') ? stored : detectBrowserLang();
  document.documentElement.lang = __lang;
  return __lang;
}

function t(key, vars) {
  let str = TRANSLATIONS[__lang] && TRANSLATIONS[__lang][key];
  if (str === undefined) str = TRANSLATIONS.en[key];
  if (str === undefined) str = key;
  if (vars) {
    for (const k of Object.keys(vars)) {
      str = str.split(`{${k}}`).join(String(vars[k]));
    }
  }
  return str;
}

function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder));
  });
  root.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.setAttribute('title', t(el.dataset.i18nTitle));
  });
  root.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel));
  });
}

/* ---------- theme ---------- */

function detectBrowserTheme() {
  return (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}

let __themeMode = 'auto';

async function initTheme() {
  const data = await browser.storage.local.get({ theme: 'auto' });
  __themeMode = ['auto', 'light', 'dark'].includes(data.theme) ? data.theme : 'auto';
  applyTheme();
  if (window.matchMedia) {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const handler = () => { if (__themeMode === 'auto') applyTheme(); };
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else if (mq.addListener) mq.addListener(handler);
  }
}

function applyTheme() {
  const effective = (__themeMode === 'auto') ? detectBrowserTheme() : __themeMode;
  document.documentElement.dataset.theme = effective;
}
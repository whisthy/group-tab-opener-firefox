const $ = id => document.getElementById(id);
let profiles = [];
let selectedId = null;
const makeId = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);
const status = message => { $('status').textContent = message; };

async function save() { await browser.storage.local.set({ profiles }); }
function selectedProfile() { return profiles.find(p => p.id === selectedId); }
function validUrl(value) { try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol); } catch { return false; } }

function updateFooter() {
  const version = browser.runtime.getManifest().version;
  $('footerVersion').textContent = t('optFooterVersion', { version });
}

async function render() {
  $('profiles').replaceChildren();
  for (const p of profiles) {
    const option = document.createElement('option');
    option.value = p.id;
    option.textContent = p.name;
    $('profiles').append(option);
  }
  if (!profiles.some(p => p.id === selectedId)) selectedId = profiles[0]?.id || null;
  $('profiles').value = selectedId || '';

  const idx = profiles.findIndex(p => p.id === selectedId);
  $('profileUp').disabled = idx <= 0;
  $('profileDown').disabled = idx < 0 || idx >= profiles.length - 1;

  renderSites();
}

function renderSites() {
  const host = $('sites');
  host.replaceChildren();
  const profile = selectedProfile();

  $('sitesHeading').textContent = profile
    ? t('optSitesHeading', { name: profile.name })
    : t('optSitesHeadingNoProfile');

  if (!profile) { host.textContent = t('optNoProfile'); return; }
  if (!profile.sites.length) { host.textContent = t('optNoSites'); return; }

  profile.sites.forEach((site, index) => {
    const card = document.createElement('div'); card.className = 'site';
    const main = document.createElement('div'); main.className = 'site-main';

    const name = document.createElement('input');
    name.type = 'text'; name.value = site.name || '';
    name.placeholder = t('optSiteName');
    name.setAttribute('aria-label', t('optSiteName'));

    const url = document.createElement('input');
    url.type = 'url'; url.value = site.url || '';
    url.placeholder = t('optSiteUrl');
    url.setAttribute('aria-label', 'URL');

    const muteLabel = document.createElement('label');
    const mute = document.createElement('input');
    mute.type = 'checkbox'; mute.checked = !!site.muted;
    muteLabel.append(mute, ' ' + t('optSiteMuted'));

    name.addEventListener('change', async () => { site.name = name.value.trim(); await save(); });
    url.addEventListener('change', async () => {
      if (!validUrl(url.value)) { status(t('optStatusInvalidUrl')); url.value = site.url; return; }
      site.url = url.value.trim(); await save();
    });
    mute.addEventListener('change', async () => { site.muted = mute.checked; await save(); });

    main.append(name, url, muteLabel);
    card.append(main);

    const controls = document.createElement('div'); controls.className = 'row';
    const up = document.createElement('button');
    up.textContent = t('optUp'); up.disabled = index === 0;
    up.addEventListener('click', () => moveSite(index, -1));

    const down = document.createElement('button');
    down.textContent = t('optDown'); down.disabled = index === profile.sites.length - 1;
    down.addEventListener('click', () => moveSite(index, 1));

    const remove = document.createElement('button');
    remove.textContent = t('optSiteRemove');
    remove.addEventListener('click', async () => {
      profile.sites.splice(index, 1); await save(); renderSites();
    });

    controls.append(up, down, remove);
    card.append(controls);
    host.append(card);
  });
}

async function moveSite(index, delta) {
  const sites = selectedProfile().sites;
  const target = index + delta;
  [sites[index], sites[target]] = [sites[target], sites[index]];
  await save(); renderSites();
}

async function moveProfile(delta) {
  const index = profiles.findIndex(p => p.id === selectedId);
  if (index < 0) return;
  const target = index + delta;
  if (target < 0 || target >= profiles.length) return;
  [profiles[index], profiles[target]] = [profiles[target], profiles[index]];
  await save(); await render(); status(t('optStatusProfileOrderChanged'));
}

/* ---------- event handlers ---------- */

$('profiles').addEventListener('change', () => {
  selectedId = $('profiles').value; render(); status('');
});
$('profileUp').addEventListener('click', () => moveProfile(-1));
$('profileDown').addEventListener('click', () => moveProfile(1));

$('addProfile').addEventListener('click', async () => {
  const name = $('profileName').value.trim();
  if (!name) return status(t('optStatusNameRequired'));
  const p = { id: makeId(), name, sites: [] };
  profiles.push(p); selectedId = p.id;
  $('profileName').value = '';
  await save(); await render(); status(t('optStatusProfileCreated'));
});

$('rename').addEventListener('click', async () => {
  const p = selectedProfile(); if (!p) return;
  const name = prompt(t('optRenamePrompt'), p.name);
  if (name === null) return;
  if (!name.trim()) return status(t('optStatusNameEmpty'));
  p.name = name.trim(); await save(); await render(); status(t('optStatusProfileRenamed'));
});

$('deleteProfile').addEventListener('click', async () => {
  const p = selectedProfile(); if (!p) return;
  if (!confirm(t('optDeleteConfirm', { name: p.name }))) return;
  profiles = profiles.filter(x => x.id !== p.id);
  selectedId = profiles[0]?.id || null;
  await save(); await render(); status(t('optStatusProfileDeleted'));
});

$('addSite').addEventListener('click', async () => {
  const p = selectedProfile();
  if (!p) return status(t('optCreateProfileFirst'));
  const url = $('siteUrl').value.trim();
  if (!validUrl(url)) return status(t('optStatusInvalidUrl'));
  p.sites.push({
    id: makeId(),
    name: $('siteName').value.trim() || url,
    url,
    muted: $('siteMuted').checked
  });
  $('siteName').value = ''; $('siteUrl').value = ''; $('siteMuted').checked = false;
  await save(); renderSites(); status(t('optStatusSiteAdded'));
});

$('language').addEventListener('change', async () => {
  await browser.storage.local.set({ language: $('language').value });
  await initI18n();
  applyTranslations();
  updateFooter();
  status('');
  renderSites();      // translate dynamic site cards + heading
});

$('theme').addEventListener('change', async () => {
  const val = $('theme').value;
  await browser.storage.local.set({ theme: val });
  __themeMode = val;
  applyTheme();
});

/* ---------- init ---------- */

(async () => {
  await initI18n();
  await initTheme();
  applyTranslations();

  const cfg = await browser.storage.local.get({ language: 'auto', theme: 'auto' });
  $('language').value = ['auto', 'en', 'hu'].includes(cfg.language) ? cfg.language : 'auto';
  $('theme').value    = ['auto', 'light', 'dark'].includes(cfg.theme) ? cfg.theme : 'auto';

  updateFooter();

  const data = await browser.storage.local.get({ profiles: null });
  profiles = data.profiles || [{ id: makeId(), name: 'Default', sites: [] }];
  selectedId = profiles[0]?.id || null;
  await save();
  await render();
})();
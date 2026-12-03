const profileList = document.getElementById('profileList');
const moreSelect  = document.getElementById('more');
const status      = document.getElementById('status');

async function loadProfiles() {
  const data = await browser.storage.local.get({ profiles: [] });
  const profiles = data.profiles || [];

  profileList.replaceChildren();
  moreSelect.replaceChildren();
  moreSelect.hidden = true;

  if (!profiles.length) {
    status.textContent = t('popupNoProfiles');
    return;
  }

  const first = profiles.slice(0, 4);
  const rest  = profiles.slice(4);

  for (const p of first) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = p.name;
    btn.addEventListener('click', () => launchProfile(p.id));
    profileList.append(btn);
  }

  if (rest.length) {
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = t('popupMore');
    moreSelect.append(placeholder);
    for (const p of rest) {
      const opt = document.createElement('option');
      opt.value = p.id;
      opt.textContent = p.name;
      moreSelect.append(opt);
    }
    moreSelect.hidden = false;
  }
}

async function launchProfile(profileId) {
  status.textContent = '';
  const { profiles = [] } = await browser.storage.local.get('profiles');
  const profile = profiles.find(p => p.id === profileId);
  if (!profile) return;

  const urls = (profile.sites || []).filter(site => site.url);
  if (!urls.length) {
    status.textContent = t('popupNoSites');
    return;
  }

  if (urls.length > 9) {
    if (!confirm(t('popupConfirmMany', { count: urls.length }))) {
      status.textContent = t('popupCancelled');
      return;
    }
  }

  await browser.storage.local.set({ lastProfileId: profile.id });
  status.textContent = t('popupOpening');
  const currentWindow = await browser.windows.getCurrent();
  let opened = 0;
  for (const site of urls) {
    try {
      const tab = await browser.tabs.create({ url: site.url, active: false, windowId: currentWindow.id });
      opened++;
      if (site.muted) {
        try { await browser.tabs.update(tab.id, { muted: true }); }
        catch (error) { console.error('Failed to mute tab:', site.url, error); }
      }
    } catch (error) {
      console.error('Failed to open tab:', site.url, error);
    }
  }
  status.textContent = t('popupOpened', { count: opened });
}

moreSelect.addEventListener('change', () => {
  const id = moreSelect.value;
  moreSelect.value = '';
  if (id) launchProfile(id);
});

document.getElementById('settings').addEventListener('click', () => browser.runtime.openOptionsPage());

(async () => {
  await initI18n();
  await initTheme();
  document.getElementById('settings').textContent = t('popupSettings');
  await loadProfiles();
})();
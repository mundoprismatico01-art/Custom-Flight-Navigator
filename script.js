const STORAGE_KEYS = {
  username: 'navigator_username',
  siteTitle: 'navigator_site_title',
  aircraft: 'navigator_aircraft',
  bgConfig: 'navigator_bg_config',
  customLinks: 'navigator_custom_links',
  customSectionTitle: 'navigator_custom_section_title'
};

const DEFAULT_USERNAME = 'Luan Venancio';
const DEFAULT_SITE_TITLE = 'Luanven Tech - Custom Navigator';
const DEFAULT_AIRCRAFT = 'Boeing';
const DEFAULT_CUSTOM_SECTION_TITLE = 'Custom Flight Links';

const DYNAMIC_PRESETS = {
  aviation: ['#0a192f', '#113c6b', '#0077b6'],
  aurora: ['#090d16', '#1e1b4b', '#065f46'],
  sunset: ['#1e1b4b', '#9d174d', '#d97706'],
  purple: ['#1e0338', '#4c1d95', '#0f172a']
};

const AIRCRAFT_IMAGES = {
  Airbus: 'Airbus Aircrafts.jpg',
  Boeing: 'Boeing Aircrafts.jpg',
  Embraer: 'Embraer Aircrafts.jpg',
  Cessna: 'Cessna aircrafts.jpg'
};

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const WEEKDAY_NAMES = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
];

// DOM Elements
const titleEl = document.getElementById('title');
const siteBrandEl = document.getElementById('site-brand');
const cycleSubtitleEl = document.getElementById('cycle-subtitle');
const aircraftBadgeEl = document.getElementById('aircraft-badge');
const aircraftStatusEl = document.getElementById('aircraft-status');
const headerAircraftImgEl = document.getElementById('header-aircraft-img');
const headerAircraftCaptionEl = document.getElementById('header-aircraft-caption');
const creatorBtn = document.getElementById('creator');
const hoursEl = document.getElementById('hours');
const todayEl = document.getElementById('today');

const profileForm = document.getElementById('profile-form');
const usernameInput = document.getElementById('username-input');
const siteTitleInput = document.getElementById('site-title-input');

const aircraftButtons = document.querySelectorAll('.aircraft-btn');
const tabDynamic = document.getElementById('tab-dynamic');
const tabStatic = document.getElementById('tab-static');
const dynamicPanel = document.getElementById('dynamic-bg-panel');
const staticPanel = document.getElementById('static-bg-panel');

const gradColor1 = document.getElementById('grad-color-1');
const gradColor2 = document.getElementById('grad-color-2');
const gradColor3 = document.getElementById('grad-color-3');
const applyCustomGradientBtn = document.getElementById('apply-custom-gradient');

const staticColorPicker = document.getElementById('static-color-picker');
const applyStaticColorBtn = document.getElementById('apply-static-color');

const addLinkForm = document.getElementById('add-link-form');
const customSectionTitleForm = document.getElementById('custom-section-title-form');
const customSectionTitleInput = document.getElementById('custom-section-title-input');
const customNavTitleEl = document.getElementById('custom-nav-title');
const customSectionOptionEl = document.getElementById('custom-section-option');
const newLinkTitleInput = document.getElementById('new-link-title');
const newLinkUrlInput = document.getElementById('new-link-url');
const newLinkCategorySelect = document.getElementById('new-link-category');
const customLinksListEl = document.getElementById('custom-links-list');
const emptyLinksHintEl = document.getElementById('empty-links-hint');

// State helpers
function getUsername() {
  return localStorage.getItem(STORAGE_KEYS.username) || DEFAULT_USERNAME;
}

function getSiteTitle() {
  return localStorage.getItem(STORAGE_KEYS.siteTitle) || DEFAULT_SITE_TITLE;
}

function getAircraft() {
  return localStorage.getItem(STORAGE_KEYS.aircraft) || DEFAULT_AIRCRAFT;
}

function getCustomSectionTitle() {
  return localStorage.getItem(STORAGE_KEYS.customSectionTitle) || DEFAULT_CUSTOM_SECTION_TITLE;
}

function applyCustomSectionTitleUI() {
  const sectionTitle = getCustomSectionTitle();
  if (customNavTitleEl) customNavTitleEl.textContent = sectionTitle;
  if (customSectionOptionEl) customSectionOptionEl.textContent = sectionTitle;
  if (customSectionTitleInput) customSectionTitleInput.value = sectionTitle;
}

function getDayCycleInfo(hour) {
  if (hour >= 5 && hour < 12) {
    return {
      greeting: 'Good Morning',
      className: 'cycle-morning',
      subtitle: 'Morning Departure • Sunrise Horizon'
    };
  }
  if (hour >= 12 && hour < 18) {
    return {
      greeting: 'Good Afternoon',
      className: 'cycle-afternoon',
      subtitle: 'Cruise Altitude • Clear Blue Skies'
    };
  }
  return {
    greeting: 'Good Evening',
    className: 'cycle-evening',
    subtitle: 'Night Approach • Instrument Flight Rules'
  };
}

function updateClockAndDate() {
  const now = new Date();
  const hoursNum = now.getHours();
  const hours = String(hoursNum).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');

  hoursEl.innerHTML = `<strong id="Anhour">${hours}</strong><span class="clock-sep">:</span><strong id="Aminute">${minutes}</strong><span class="clock-sep">:</span><strong id="Asecond">${seconds}</strong>`;

  const weekday = WEEKDAY_NAMES[now.getDay()];
  const monthName = MONTH_NAMES[now.getMonth()];
  const day = String(now.getDate()).padStart(2, '0');
  const year = now.getFullYear();
  todayEl.innerHTML = `Today Is: ${weekday}, <strong id="month">${monthName}</strong> <strong id="day">${day}</strong>, <strong id="year">${year}</strong>`;

  const cycle = getDayCycleInfo(hoursNum);
  const username = getUsername();
  titleEl.textContent = `${cycle.greeting}, ${username}!`;
  cycleSubtitleEl.textContent = cycle.subtitle;

  document.body.classList.remove('cycle-morning', 'cycle-afternoon', 'cycle-evening');
  document.body.classList.add(cycle.className);
}

function applyProfileUI() {
  const username = getUsername();
  const siteTitle = getSiteTitle();
  document.title = siteTitle;
  siteBrandEl.textContent = siteTitle;
  usernameInput.value = username;
  siteTitleInput.value = siteTitle;
  updateClockAndDate();
}

function applyAircraftUI(aircraft) {
  aircraftBadgeEl.textContent = `✈ ${aircraft}`;
  aircraftStatusEl.innerHTML = `Current fleet preference: <strong>${aircraft}</strong>`;
  if (headerAircraftImgEl && AIRCRAFT_IMAGES[aircraft]) {
    headerAircraftImgEl.src = AIRCRAFT_IMAGES[aircraft];
    headerAircraftImgEl.alt = `Favorite aircraft: ${aircraft}`;
  }
  if (headerAircraftCaptionEl) {
    headerAircraftCaptionEl.textContent = aircraft;
  }
  aircraftButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.aircraft === aircraft);
  });
}

function applyBackgroundConfig(config) {
  if (config.mode === 'static') {
    document.body.classList.add('static-bg');
    document.body.style.background = config.staticColor;
    staticColorPicker.value = config.staticColor;
    tabStatic.classList.add('active');
    tabDynamic.classList.remove('active');
    staticPanel.classList.remove('hidden');
    dynamicPanel.classList.add('hidden');
  } else {
    const [c1, c2, c3] = config.colors || DYNAMIC_PRESETS.aviation;
    document.body.classList.remove('static-bg');
    document.body.style.setProperty('--bg-grad-1', c1);
    document.body.style.setProperty('--bg-grad-2', c2);
    document.body.style.setProperty('--bg-grad-3', c3);
    document.body.style.background = `linear-gradient(-45deg, ${c1}, ${c2}, ${c3}, #041c32)`;
    document.body.style.backgroundSize = '400% 400%';

    gradColor1.value = c1;
    gradColor2.value = c2;
    gradColor3.value = c3;
    tabDynamic.classList.add('active');
    tabStatic.classList.remove('active');
    dynamicPanel.classList.remove('hidden');
    staticPanel.classList.add('hidden');
  }
  localStorage.setItem(STORAGE_KEYS.bgConfig, JSON.stringify(config));
}

function loadBackgroundConfig() {
  const saved = localStorage.getItem(STORAGE_KEYS.bgConfig);
  if (saved) {
    try {
      applyBackgroundConfig(JSON.parse(saved));
      return;
    } catch {
      // Fallback to default below
    }
  }
  applyBackgroundConfig({ mode: 'dynamic', colors: DYNAMIC_PRESETS.aviation, staticColor: '#0b192c' });
}

// Custom Links Management
function getCustomLinks() {
  const saved = localStorage.getItem(STORAGE_KEYS.customLinks);
  if (!saved) return [];
  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }
}

function saveCustomLinks(links) {
  localStorage.setItem(STORAGE_KEYS.customLinks, JSON.stringify(links));
}

function renderCustomLinks() {
  document.querySelectorAll('.custom-link-row').forEach((el) => el.remove());

  const links = getCustomLinks();
  const hasMyCustomLinks = links.some((l) => l.category === 'CustomLinksNav');
  emptyLinksHintEl.style.display = hasMyCustomLinks ? 'none' : 'block';

  links.forEach((link) => {
    const targetNav = document.getElementById(link.category) || document.getElementById('CustomLinksNav');
    const linksContainer = targetNav.querySelector('.nav-links');

    const row = document.createElement('div');
    row.className = 'nav-link-row custom-link-row';

    const anchor = document.createElement('a');
    anchor.href = link.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.className = 'nav-link custom-link-item';

    try {
      const hostname = new URL(link.url).hostname;
      const logo = document.createElement('img');
      logo.className = 'link-logo';
      logo.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostname)}&sz=64`;
      logo.alt = `${link.title} logo`;
      logo.onerror = () => {
        logo.style.display = 'none';
      };
      anchor.appendChild(logo);
    } catch {
      // Skip logo if URL cannot be parsed
    }

    const label = document.createElement('span');
    label.textContent = link.title;
    anchor.appendChild(label);

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'delete-link-btn';
    deleteBtn.title = `Remove ${link.title}`;
    deleteBtn.textContent = '×';
    deleteBtn.addEventListener('click', () => {
      const updated = getCustomLinks().filter((item) => item.id !== link.id);
      saveCustomLinks(updated);
      renderCustomLinks();
    });

    row.appendChild(anchor);
    row.appendChild(deleteBtn);
    linksContainer.appendChild(row);
  });
}

// Event Listeners
creatorBtn.addEventListener('click', () => {
  alert(`${getUsername()} • Favorite Aircraft: ${getAircraft()} • ${getSiteTitle()}`);
});

profileForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const newName = usernameInput.value.trim();
  const newTitle = siteTitleInput.value.trim();
  if (newName) localStorage.setItem(STORAGE_KEYS.username, newName);
  if (newTitle) localStorage.setItem(STORAGE_KEYS.siteTitle, newTitle);
  applyProfileUI();
});

aircraftButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selected = btn.dataset.aircraft;
    localStorage.setItem(STORAGE_KEYS.aircraft, selected);
    applyAircraftUI(selected);
  });
});

tabDynamic.addEventListener('click', () => {
  tabDynamic.classList.add('active');
  tabStatic.classList.remove('active');
  dynamicPanel.classList.remove('hidden');
  staticPanel.classList.add('hidden');
});

tabStatic.addEventListener('click', () => {
  tabStatic.classList.add('active');
  tabDynamic.classList.remove('active');
  staticPanel.classList.remove('hidden');
  dynamicPanel.classList.add('hidden');
});

document.querySelectorAll('.bg-preset').forEach((btn) => {
  btn.addEventListener('click', () => {
    const presetColors = DYNAMIC_PRESETS[btn.dataset.preset] || DYNAMIC_PRESETS.aviation;
    applyBackgroundConfig({
      mode: 'dynamic',
      colors: presetColors,
      staticColor: staticColorPicker.value
    });
  });
});

applyCustomGradientBtn.addEventListener('click', () => {
  applyBackgroundConfig({
    mode: 'dynamic',
    colors: [gradColor1.value, gradColor2.value, gradColor3.value],
    staticColor: staticColorPicker.value
  });
});

document.querySelectorAll('.static-preset').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyBackgroundConfig({
      mode: 'static',
      colors: [gradColor1.value, gradColor2.value, gradColor3.value],
      staticColor: btn.dataset.color
    });
  });
});

applyStaticColorBtn.addEventListener('click', () => {
  applyBackgroundConfig({
    mode: 'static',
    colors: [gradColor1.value, gradColor2.value, gradColor3.value],
    staticColor: staticColorPicker.value
  });
});

customSectionTitleForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const newSectionTitle = customSectionTitleInput.value.trim();
  if (newSectionTitle) {
    localStorage.setItem(STORAGE_KEYS.customSectionTitle, newSectionTitle);
    applyCustomSectionTitleUI();
  }
});

addLinkForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = newLinkTitleInput.value.trim();
  const url = newLinkUrlInput.value.trim();
  const category = newLinkCategorySelect.value;

  if (!title || !url) return;

  const links = getCustomLinks();
  links.push({
    id: Date.now().toString(),
    title,
    url,
    category
  });
  saveCustomLinks(links);
  renderCustomLinks();
  addLinkForm.reset();
});

// Initialize on load
applyProfileUI();
applyAircraftUI(getAircraft());
applyCustomSectionTitleUI();
loadBackgroundConfig();
renderCustomLinks();
setInterval(updateClockAndDate, 1000);

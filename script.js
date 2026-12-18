(() => {
  'use strict';

  const body = document.body;
  const header = document.querySelector('[data-header]');
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];

  const updateHeader = () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 32);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const closeMenu = () => {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
    header?.classList.remove('menu-active');
    body.classList.remove('menu-open');
  };

  menuToggle?.addEventListener('click', () => {
    const willOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(willOpen));
    menuToggle.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
    nav?.classList.toggle('is-open', willOpen);
    header?.classList.toggle('menu-active', willOpen);
    body.classList.toggle('menu-open', willOpen);
  });

  navLinks.forEach((link) => link.addEventListener('click', closeMenu));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  // Countdown and in-trip day state. Dates use India Standard Time.
  const countdown = document.querySelector('[data-countdown]');
  const tripStart = new Date('2026-12-19T00:00:00+05:30');
  const tripEnd = new Date('2026-12-27T00:00:00+05:30');
  const oneDay = 24 * 60 * 60 * 1000;

  const updateCountdown = () => {
    if (!countdown) return;
    const now = new Date();
    const value = countdown.querySelector('.countdown-value');
    const label = countdown.querySelector('.countdown-label');

    if (now < tripStart) {
      const days = Math.max(1, Math.ceil((tripStart - now) / oneDay));
      value.textContent = days.toLocaleString('en-IN');
      label.textContent = days === 1 ? 'day until Rajasthan' : 'days until Rajasthan';
      return;
    }

    if (now < tripEnd) {
      const dayNumber = Math.min(8, Math.floor((now - tripStart) / oneDay) + 1);
      value.textContent = `Day ${dayNumber}`;
      label.textContent = 'of the journey';
      document.querySelector(`#day-${dayNumber}`)?.classList.add('is-today');
      return;
    }

    value.textContent = '8 days';
    label.textContent = 'to remember';
  };

  updateCountdown();

  // Reveal sections only when motion is welcome.
  const revealItems = document.querySelectorAll('.reveal:not(.is-visible)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Tarusi's birthday countdown and 22 December celebration mode (India time).
  const birthdaySection = document.querySelector('[data-birthday-section]');
  const birthdayTitle = document.querySelector('[data-birthday-title]');
  const birthdayNote = document.querySelector('[data-birthday-note]');
  const birthdayStatus = document.querySelector('[data-birthday-status]');
  const birthdayDayWord = document.querySelector('[data-birthday-day-word]');
  const birthdayDayNote = document.querySelector('[data-birthday-day-note]');
  const birthdayNumbers = {
    days: document.querySelector('[data-birthday-days]'),
    hours: document.querySelector('[data-birthday-hours]'),
    minutes: document.querySelector('[data-birthday-minutes]'),
    seconds: document.querySelector('[data-birthday-seconds]')
  };
  const birthdayStart = new Date('2026-12-22T00:00:00+05:30').getTime();
  const birthdayEnd = new Date('2026-12-23T00:00:00+05:30').getTime();
  const birthdayPreview = new URLSearchParams(window.location.search).get('birthday-preview') === '1';
  let birthdayConfettiStarted = false;
  let birthdayStatusMinute = '';

  const setBirthdaySectionState = (state) => {
    birthdaySection?.classList.remove('is-counting', 'is-birthday', 'is-past');
    birthdaySection?.classList.add(state);
  };

  const launchBirthdayConfetti = () => {
    if (birthdayConfettiStarted || reducedMotion) return;
    birthdayConfettiStarted = true;
    const layer = document.createElement('div');
    layer.className = 'birthday-confetti';
    layer.setAttribute('aria-hidden', 'true');
    const colors = ['#f6c0cd', '#f7d69d', '#fff4de', '#d97791', '#ffffff'];

    for (let index = 0; index < 30; index += 1) {
      const piece = document.createElement('span');
      const isHeart = index % 6 === 0;
      piece.className = isHeart ? 'confetti-piece confetti-heart' : 'confetti-piece';
      if (isHeart) piece.textContent = '♥';
      piece.style.setProperty('--confetti-x', `${(index * 37) % 101}vw`);
      piece.style.setProperty('--confetti-delay', `${(index % 10) * 0.12}s`);
      piece.style.setProperty('--confetti-duration', `${5.2 + (index % 7) * 0.45}s`);
      piece.style.setProperty('--confetti-drift', `${-65 + (index % 9) * 16}px`);
      piece.style.setProperty('--confetti-rotation', `${180 + (index % 8) * 55}deg`);
      piece.style.setProperty('--confetti-color', colors[index % colors.length]);
      layer.append(piece);
    }

    body.append(layer);
    window.setTimeout(() => layer.remove(), 9500);
  };

  const updateBirthdayCountdown = () => {
    if (!birthdaySection || !birthdayTitle || !birthdayNote) return;
    const now = Date.now();
    const birthdayIsToday = birthdayPreview || (now >= birthdayStart && now < birthdayEnd);
    body.classList.toggle('birthday-mode', birthdayIsToday);
    body.classList.toggle('birthday-preview', birthdayPreview);

    if (birthdayIsToday) {
      setBirthdaySectionState('is-birthday');
      birthdayTitle.textContent = 'Happy Birthday, Tarusi!';
      birthdayNote.textContent = 'May this Udaipur morning begin a year full of beautiful places, loud laughter and us.';
      if (birthdayDayWord) birthdayDayWord.textContent = 'Today';
      if (birthdayDayNote) birthdayDayNote.textContent = 'Her day, in the City of Lakes ♥';
      if (birthdayStatus) birthdayStatus.textContent = 'Happy Birthday, Tarusi!';
      launchBirthdayConfetti();
      return;
    }

    if (now < birthdayStart) {
      setBirthdaySectionState('is-counting');
      const remaining = birthdayStart - now;
      const days = Math.floor(remaining / oneDay);
      const hours = Math.floor((remaining % oneDay) / (60 * 60 * 1000));
      const minutes = Math.floor((remaining % (60 * 60 * 1000)) / (60 * 1000));
      const seconds = Math.floor((remaining % (60 * 1000)) / 1000);
      const values = { days, hours, minutes, seconds };
      Object.entries(values).forEach(([key, value]) => {
        if (birthdayNumbers[key]) birthdayNumbers[key].textContent = String(value).padStart(2, '0');
      });
      const minuteKey = `${days}-${hours}-${minutes}`;
      if (birthdayStatus && minuteKey !== birthdayStatusMinute) {
        birthdayStatusMinute = minuteKey;
        birthdayStatus.textContent = `${days} days, ${hours} hours and ${minutes} minutes until Tarusi's birthday.`;
      }
      return;
    }

    setBirthdaySectionState('is-past');
    birthdayTitle.textContent = 'A birthday to remember';
    birthdayNote.textContent = 'Udaipur · 22 December 2026 · One lovely chapter of this journey.';
    if (birthdayDayWord) birthdayDayWord.textContent = 'Celebrated';
    if (birthdayDayNote) birthdayDayNote.textContent = 'Birthday memories, safely collected ♥';
    if (birthdayStatus) birthdayStatus.textContent = 'Tarusi’s birthday was celebrated on 22 December 2026.';
  };

  updateBirthdayCountdown();
  window.setInterval(updateBirthdayCountdown, 1000);

  if (!('IntersectionObserver' in window) || reducedMotion) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -45px' });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  // Destination filters.
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const dayCards = [...document.querySelectorAll('.day-card[data-city]')];

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      dayCards.forEach((card) => {
        const cities = card.dataset.city.split(' ');
        card.hidden = filter !== 'all' && !cities.includes(filter);
        if (!card.hidden) card.classList.add('is-visible');
      });
    });
  });

  // Device-local checklist progress.
  const storageKey = 'rajasthan-2026-checklist-v1';
  const checkboxes = [...document.querySelectorAll('[data-task]')];

  const readProgress = () => {
    try {
      return JSON.parse(localStorage.getItem(storageKey) || '{}');
    } catch {
      return {};
    }
  };

  const writeProgress = (progress) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(progress));
    } catch {
      // The itinerary remains usable when storage is unavailable.
    }
  };

  const updateDayProgress = (details) => {
    const dayTasks = [...details.querySelectorAll('[data-task]')];
    const completed = dayTasks.filter((task) => task.checked).length;
    const label = details.querySelector('[data-progress]');
    if (!label) return;
    label.textContent = completed === dayTasks.length && dayTasks.length > 0
      ? 'Done ✓'
      : `${completed} / ${dayTasks.length}`;
  };

  const savedProgress = readProgress();
  checkboxes.forEach((checkbox) => {
    checkbox.checked = Boolean(savedProgress[checkbox.dataset.task]);
    checkbox.addEventListener('change', () => {
      const progress = readProgress();
      progress[checkbox.dataset.task] = checkbox.checked;
      writeProgress(progress);
      const details = checkbox.closest('.day-details');
      if (details) updateDayProgress(details);
    });
  });

  document.querySelectorAll('.day-details').forEach(updateDayProgress);

  // Live trip gallery. Public GitHub Pages repositories need no token.
  const gallery = document.querySelector('[data-gallery]');
  const galleryDays = document.querySelector('[data-gallery-days]');
  const galleryTotal = document.querySelector('[data-gallery-total]');
  const galleryNav = document.querySelector('[data-gallery-nav]');
  const mapStops = [...document.querySelectorAll('[data-map-date]')];
  const mapCurrent = document.querySelector('[data-map-current]');
  const memoryAlbum = document.querySelector('[data-memory-album]');
  const memoryAlbumHint = memoryAlbum?.querySelector('.memory-album-label p');
  const photoDialog = document.querySelector('[data-photo-dialog]');
  const photoDialogImage = document.querySelector('[data-photo-image]');
  const photoDialogCaption = document.querySelector('[data-photo-caption]');
  const photoDialogPosition = document.querySelector('[data-photo-position]');
  const photoDialogClose = document.querySelector('[data-photo-close]');
  const photoDialogPrevious = document.querySelector('[data-photo-prev]');
  const photoDialogNext = document.querySelector('[data-photo-next]');

  const tripPhotoDays = [
    { date: '2026-12-19', number: '01', weekday: 'Saturday', label: '19 December', place: 'Jodhpur → Jaisalmer' },
    { date: '2026-12-20', number: '02', weekday: 'Sunday', label: '20 December', place: 'Jaisalmer → Jodhpur' },
    { date: '2026-12-21', number: '03', weekday: 'Monday', label: '21 December', place: 'Jodhpur → Udaipur' },
    { date: '2026-12-22', number: '04', weekday: 'Tuesday', label: '22 December', place: 'Udaipur' },
    { date: '2026-12-23', number: '05', weekday: 'Wednesday', label: '23 December', place: 'Udaipur → Jaipur' },
    { date: '2026-12-24', number: '06', weekday: 'Thursday', label: '24 December', place: 'Khatu Shyam Ji + Jaipur' },
    { date: '2026-12-25', number: '07', weekday: 'Friday', label: '25 December', place: 'Jaipur' },
    { date: '2026-12-26', number: '08', weekday: 'Saturday', label: '26 December', place: 'Jaipur departure' }
  ];

  const tripDayByDate = new Map(tripPhotoDays.map((day) => [day.date, day]));
  const supportedPhoto = /\.(?:avif|gif|jpe?g|png|webp)$/i;
  const safeRepositoryName = /^[a-z0-9](?:[a-z0-9_.-]{0,99})$/i;
  let tripPhotos = [];
  let activePhotoIndex = 0;

  const inferGitHubRepository = () => {
    const configuredOwner = body.dataset.githubOwner?.trim() || '';
    const configuredRepo = body.dataset.githubRepo?.trim() || '';
    const configuredBranch = body.dataset.githubBranch?.trim() || '';

    if (configuredOwner && configuredRepo) {
      if (!safeRepositoryName.test(configuredOwner) || !safeRepositoryName.test(configuredRepo)) return null;
      return { owner: configuredOwner, repo: configuredRepo, branch: configuredBranch };
    }

    const hostMatch = window.location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i);
    if (!hostMatch) return null;

    const owner = hostMatch[1];
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const firstPart = pathParts[0] && !/^index\.html?$/i.test(pathParts[0]) ? pathParts[0] : '';
    const repo = firstPart || `${owner}.github.io`;

    if (!safeRepositoryName.test(owner) || !safeRepositoryName.test(repo)) return null;
    return { owner, repo, branch: configuredBranch };
  };

  const fetchJson = async (url) => {
    const response = await fetch(url, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28'
      }
    });
    if (!response.ok) throw new Error(`GitHub request failed with ${response.status}`);
    return response.json();
  };

  const readTripPhotoPaths = async (repository) => {
    const ownerPart = encodeURIComponent(repository.owner);
    const repoPart = encodeURIComponent(repository.repo);
    const apiBase = `https://api.github.com/repos/${ownerPart}/${repoPart}`;
    let branch = repository.branch;

    if (!branch) {
      const repoData = await fetchJson(apiBase);
      branch = typeof repoData.default_branch === 'string' ? repoData.default_branch : '';
    }

    if (!branch || branch.length > 255) throw new Error('The repository branch could not be determined');

    const tree = await fetchJson(`${apiBase}/git/trees/${encodeURIComponent(branch)}?recursive=1`);
    const entries = Array.isArray(tree.tree) ? tree.tree : [];
    const photos = [];

    for (const entry of entries) {
      if (entry?.type !== 'blob' || typeof entry.path !== 'string' || entry.path.length > 500) continue;
      const parts = entry.path.split('/');
      if (parts.length !== 4 || parts[0] !== 'assets' || parts[1] !== 'trip-photos') continue;

      const date = parts[2];
      const filename = parts[3];
      if (!tripDayByDate.has(date) || !supportedPhoto.test(filename)) continue;
      if (/[\u0000-\u001f\u007f]/.test(filename)) continue;

      const safePath = parts.map((part) => encodeURIComponent(part)).join('/');
      const src = `https://raw.githubusercontent.com/${ownerPart}/${repoPart}/${encodeURIComponent(branch)}/${safePath}`;
      photos.push({ date, filename, src });
      if (photos.length >= 300) break;
    }

    return photos.sort((a, b) => a.date.localeCompare(b.date) || a.filename.localeCompare(b.filename, undefined, { numeric: true }));
  };

  const readBundledTripPhotos = () => {
    const entries = Array.isArray(window.RAJASTHAN_TRIP_PHOTOS) ? window.RAJASTHAN_TRIP_PHOTOS : [];
    const photos = [];

    for (const entry of entries) {
      if (!entry || typeof entry.path !== 'string' || entry.path.length > 500) continue;
      const parts = entry.path.split('/');
      if (parts.length !== 4 || parts[0] !== 'assets' || parts[1] !== 'trip-photos') continue;

      const date = parts[2];
      const filename = parts[3];
      if (!tripDayByDate.has(date) || !supportedPhoto.test(filename)) continue;
      if (/[\u0000-\u001f\u007f]/.test(filename)) continue;

      const safePath = parts.map((part) => encodeURIComponent(part)).join('/');
      const src = new URL(safePath, document.baseURI).href;
      photos.push({ date, filename, src });
      if (photos.length >= 300) break;
    }

    return photos.sort((a, b) => a.date.localeCompare(b.date) || a.filename.localeCompare(b.filename, undefined, { numeric: true }));
  };

  const captionFromFilename = (filename) => {
    const stem = filename.replace(/\.[^.]+$/, '');
    const words = stem
      .replace(/^\d{1,3}[\s._-]*/, '')
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!words) return 'Trip memory';
    return words.charAt(0).toUpperCase() + words.slice(1);
  };

  const makeElement = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const updatePhotoDialog = () => {
    const photo = tripPhotos[activePhotoIndex];
    if (!photo || !photoDialogImage || !photoDialogCaption || !photoDialogPosition) return;
    photoDialogImage.src = photo.src;
    photoDialogImage.alt = `${photo.caption}, ${photo.day.place}`;
    photoDialogCaption.textContent = `${photo.caption} · ${photo.day.label}`;
    photoDialogPosition.textContent = `${activePhotoIndex + 1} / ${tripPhotos.length}`;
    const hasMultiplePhotos = tripPhotos.length > 1;
    if (photoDialogPrevious) photoDialogPrevious.hidden = !hasMultiplePhotos;
    if (photoDialogNext) photoDialogNext.hidden = !hasMultiplePhotos;
  };

  const openPhotoDialog = (index) => {
    if (!photoDialog || !tripPhotos[index]) return;
    activePhotoIndex = index;
    updatePhotoDialog();
    if (typeof photoDialog.showModal === 'function') photoDialog.showModal();
    else photoDialog.setAttribute('open', '');
    body.classList.add('dialog-open');
  };

  const closePhotoDialog = () => {
    if (!photoDialog) return;
    if (typeof photoDialog.close === 'function') photoDialog.close();
    else photoDialog.removeAttribute('open');
    body.classList.remove('dialog-open');
    photoDialogImage?.removeAttribute('src');
  };

  const stepPhoto = (direction) => {
    if (tripPhotos.length < 2) return;
    activePhotoIndex = (activePhotoIndex + direction + tripPhotos.length) % tripPhotos.length;
    updatePhotoDialog();
  };

  const selectPhotoDay = (date, scrollToAlbum = false) => {
    const selectedDay = tripDayByDate.get(date);
    if (!selectedDay || !galleryDays) return;

    let selectedArticle = null;
    galleryDays.querySelectorAll('.memory-day').forEach((article) => {
      const active = article.dataset.photoDate === date;
      article.hidden = !active;
      article.classList.toggle('is-active', active);
      if (active) selectedArticle = article;
    });

    mapStops.forEach((stop) => {
      const active = stop.dataset.mapDate === date;
      stop.classList.toggle('is-active', active);
      stop.setAttribute('aria-pressed', String(active));
    });

    if (mapCurrent) mapCurrent.textContent = `Day ${Number(selectedDay.number)} · ${selectedDay.label}`;
    if (memoryAlbumHint && selectedArticle) {
      const count = Number(selectedArticle.dataset.photoCount || 0);
      memoryAlbumHint.textContent = `${count} ${count === 1 ? 'photograph' : 'photographs'} from ${selectedDay.place}`;
    }

    if (scrollToAlbum && window.matchMedia('(max-width: 860px)').matches) {
      memoryAlbum?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  mapStops.forEach((stop) => {
    stop.addEventListener('click', () => selectPhotoDay(stop.dataset.mapDate, true));
  });

  const renderTripGallery = (photos) => {
    if (!gallery || !galleryDays || !galleryTotal || !galleryNav || photos.length === 0) return;
    const grouped = new Map(tripPhotoDays.map((day) => [day.date, []]));
    photos.forEach((photo) => grouped.get(photo.date)?.push(photo));
    tripPhotos = [];
    galleryDays.replaceChildren();

    mapStops.forEach((stop) => {
      const count = grouped.get(stop.dataset.mapDate)?.length || 0;
      stop.disabled = count === 0;
      stop.classList.toggle('has-photos', count > 0);
      stop.setAttribute('aria-pressed', 'false');
      const day = tripDayByDate.get(stop.dataset.mapDate);
      if (day) stop.setAttribute('aria-label', `Day ${Number(day.number)}, ${day.label}, ${count} ${count === 1 ? 'photo' : 'photos'}`);
    });

    let firstAvailableDate = '';

    tripPhotoDays.forEach((day) => {
      const dayPhotos = grouped.get(day.date) || [];
      if (dayPhotos.length === 0) return;

      if (!firstAvailableDate) firstAvailableDate = day.date;
      const article = makeElement('article', 'memory-day');
      article.dataset.photoDate = day.date;
      article.dataset.photoCount = String(dayPhotos.length);
      article.hidden = true;
      const heading = makeElement('header', 'memory-day-head');
      const headingCopy = makeElement('div');
      headingCopy.append(
        makeElement('p', 'memory-day-kicker', `Day ${day.number} · ${day.weekday}`),
        makeElement('h3', '', `${day.label} · ${day.place}`)
      );
      heading.append(headingCopy, makeElement('span', 'memory-day-count', `${dayPhotos.length} ${dayPhotos.length === 1 ? 'photo' : 'photos'}`));

      const grid = makeElement('div', 'memory-grid');
      dayPhotos.forEach((photo, index) => {
        const caption = captionFromFilename(photo.filename);
        const galleryIndex = tripPhotos.length;
        const completePhoto = { ...photo, caption, day };
        tripPhotos.push(completePhoto);

        const button = makeElement('button', 'memory-photo');
        button.type = 'button';
        button.setAttribute('aria-label', `Open photo: ${caption}`);
        if (dayPhotos.length === 1) button.classList.add('memory-photo-solo');
        else if (dayPhotos.length === 2) button.classList.add('memory-photo-pair');
        else if (index % 7 === 0) button.classList.add('memory-photo-wide');
        else if (index % 7 === 4) button.classList.add('memory-photo-tall');

        const image = makeElement('img');
        image.src = photo.src;
        image.alt = `${caption}, ${day.place}`;
        image.loading = 'lazy';
        image.decoding = 'async';
        image.addEventListener('error', () => button.classList.add('is-unavailable'), { once: true });

        button.append(image, makeElement('span', 'memory-photo-caption', caption));
        button.addEventListener('click', () => openPhotoDialog(galleryIndex));
        grid.append(button);
      });

      article.append(heading, grid);
      galleryDays.append(article);
    });

    galleryTotal.textContent = `${tripPhotos.length} ${tripPhotos.length === 1 ? 'photograph' : 'photographs'} collected`;
    if (firstAvailableDate) selectPhotoDay(firstAvailableDate);
    gallery.hidden = false;
    gallery.classList.add('has-route');
    galleryNav.hidden = false;
  };

  const loadTripGallery = async () => {
    const bundledPhotos = readBundledTripPhotos();
    const repository = inferGitHubRepository();

    if (!repository) {
      renderTripGallery(bundledPhotos);
      return;
    }

    try {
      const githubPhotos = await readTripPhotoPaths(repository);
      renderTripGallery(githubPhotos.length > 0 ? githubPhotos : bundledPhotos);
    } catch {
      // The checked-in manifest keeps the gallery available if GitHub is rate-limited.
      renderTripGallery(bundledPhotos);
    }
  };

  photoDialogClose?.addEventListener('click', closePhotoDialog);
  photoDialogPrevious?.addEventListener('click', () => stepPhoto(-1));
  photoDialogNext?.addEventListener('click', () => stepPhoto(1));
  photoDialog?.addEventListener('cancel', () => body.classList.remove('dialog-open'));
  photoDialog?.addEventListener('click', (event) => {
    if (event.target === photoDialog) closePhotoDialog();
  });
  document.addEventListener('keydown', (event) => {
    if (!photoDialog?.open) return;
    if (event.key === 'ArrowLeft') stepPhoto(-1);
    if (event.key === 'ArrowRight') stepPhoto(1);
  });

  loadTripGallery();

  // Photo credits dialog.
  const creditsDialog = document.querySelector('[data-credits-dialog]');
  const creditOpeners = document.querySelectorAll('[data-credits-open]');
  const creditCloser = document.querySelector('[data-credits-close]');

  const openCredits = () => {
    if (!creditsDialog) return;
    if (typeof creditsDialog.showModal === 'function') {
      creditsDialog.showModal();
    } else {
      creditsDialog.setAttribute('open', '');
    }
    body.classList.add('dialog-open');
  };

  const closeCredits = () => {
    if (!creditsDialog) return;
    if (typeof creditsDialog.close === 'function') {
      creditsDialog.close();
    } else {
      creditsDialog.removeAttribute('open');
    }
    body.classList.remove('dialog-open');
  };

  creditOpeners.forEach((button) => button.addEventListener('click', openCredits));
  creditCloser?.addEventListener('click', closeCredits);
  creditsDialog?.addEventListener('cancel', () => body.classList.remove('dialog-open'));
  creditsDialog?.addEventListener('click', (event) => {
    if (event.target === creditsDialog) closeCredits();
  });

  // Print a complete version, including collapsed checklists.
  const printButtons = document.querySelectorAll('[data-print]');
  let printClosedDetails = [];

  const preparePrint = () => {
    if (printClosedDetails.length > 0) return;
    printClosedDetails = [...document.querySelectorAll('.day-details:not([open])')];
    printClosedDetails.forEach((details) => { details.open = true; });
  };

  const restoreAfterPrint = () => {
    printClosedDetails.forEach((details) => { details.open = false; });
    printClosedDetails = [];
  };

  printButtons.forEach((button) => {
    button.addEventListener('click', () => {
      closeMenu();
      preparePrint();
      window.print();
    });
  });

  window.addEventListener('beforeprint', preparePrint);
  window.addEventListener('afterprint', restoreAfterPrint);

  // Keep the active section visible in desktop navigation.
  const sectionIds = ['overview', 'journey', 'memories', 'stays', 'essentials'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;
      navLinks.forEach((link) => {
        link.classList.toggle('is-current', link.getAttribute('href') === `#${visible.target.id}`);
      });
    }, { rootMargin: '-25% 0px -60%', threshold: [0, 0.1, 0.4] });

    sections.forEach((section) => sectionObserver.observe(section));
  }
})();

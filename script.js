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
  const sectionIds = ['overview', 'journey', 'stays', 'essentials'];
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

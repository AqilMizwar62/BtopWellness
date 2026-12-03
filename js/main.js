function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLabel = document.getElementById('mobile-menu-label');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!mobileMenuBtn || !mobileMenu) return;

  function setMobileMenuState(open) {
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('hidden', !open);
    if (iconOpen) iconOpen.classList.toggle('hidden', open);
    if (iconClose) iconClose.classList.toggle('hidden', !open);
    if (mobileMenuLabel) {
      mobileMenuLabel.textContent = open ? 'Close' : 'Menu';
    }
  }

  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    setMobileMenuState(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuState(false));
  });

  document.addEventListener('click', (event) => {
    const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    if (isOpen && !mobileMenu.contains(event.target) && !mobileMenuBtn.contains(event.target)) {
      setMobileMenuState(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
      setMobileMenuState(false);
      mobileMenuBtn.focus();
    }
  });
}

function initFlipCards() {
  const flipCards = document.querySelectorAll('.flip-card');

  function setCardFlipped(card, flipped, moveFocus) {
    const front = card.querySelector('.flip-card-front');
    const back = card.querySelector('.flip-card-back');
    const frontTrigger = front ? front.querySelector('[data-flip-trigger]') : null;
    const backTrigger = back ? back.querySelector('[data-flip-trigger]') : null;

    card.setAttribute('data-flipped', String(flipped));

    if (front) {
      front.inert = flipped;
      if (flipped) {
        front.setAttribute('aria-hidden', 'true');
      } else {
        front.removeAttribute('aria-hidden');
      }
    }

    if (back) {
      back.inert = !flipped;
      if (!flipped) {
        back.setAttribute('aria-hidden', 'true');
      } else {
        back.removeAttribute('aria-hidden');
      }
    }

    if (frontTrigger) {
      frontTrigger.setAttribute('aria-expanded', String(flipped));
    }
    if (backTrigger) {
      backTrigger.setAttribute('aria-expanded', String(flipped));
    }

    if (moveFocus) {
      const nextFocusTarget = flipped ? backTrigger : frontTrigger;
      if (nextFocusTarget) {
        nextFocusTarget.focus();
      }
    }
  }

  flipCards.forEach((card) => {
    setCardFlipped(card, card.getAttribute('data-flipped') === 'true', false);

    let startX = 0;
    let startY = 0;
    let justSwiped = false;

    card.addEventListener('pointerdown', (event) => {
      if (event.target.closest('[data-select-program], a')) return;
      startX = event.clientX;
      startY = event.clientY;
    });

    card.addEventListener('pointerup', (event) => {
      if (event.target.closest('[data-select-program], a')) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      if (Math.abs(dx) >= 45 && Math.abs(dy) < 40) {
        const isFlipped = card.getAttribute('data-flipped') === 'true';
        justSwiped = true;
        setCardFlipped(card, !isFlipped, false);
        setTimeout(() => { justSwiped = false; }, 120);
      }
    });

    card.addEventListener('click', (event) => {
      if (justSwiped) return;
      if (event.target.closest('[data-select-program], a')) return;
      const isFlipped = card.getAttribute('data-flipped') === 'true';
      const wasTrigger = Boolean(event.target.closest('[data-flip-trigger]'));
      setCardFlipped(card, !isFlipped, wasTrigger || event.detail === 0);
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && card.getAttribute('data-flipped') === 'true') {
        event.stopPropagation();
        setCardFlipped(card, false, true);
      }
    });
  });
}

function initProgramSelection() {
  const programSelectButtons = document.querySelectorAll('[data-select-program]');
  const selectedServiceNote = document.getElementById('selected-service-note');
  const contactSection = document.getElementById('contact');
  const contactWhatsappBtn = document.getElementById('contact-whatsapp-btn');
  const contactEmailBtn = document.getElementById('contact-email-btn');
  const floatingWhatsappBtn = document.getElementById('floating-whatsapp-btn');

  programSelectButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const chosen = button.getAttribute('data-select-program');
      if (chosen) {
        if (selectedServiceNote) {
          selectedServiceNote.textContent = `Selected enquiry: ${chosen}`;
          selectedServiceNote.classList.remove('hidden');
        }
        const message = `Hello BTOP Wellness, I would like to enquire about: ${chosen}`;
        const waUrl = `https://wa.me/60109240858?text=${encodeURIComponent(message)}`;
        if (contactWhatsappBtn) {
          contactWhatsappBtn.href = waUrl;
        }
        if (floatingWhatsappBtn) {
          floatingWhatsappBtn.href = waUrl;
        }
        if (contactEmailBtn) {
          contactEmailBtn.href = `mailto:btopmalaysia@gmail.com?subject=${encodeURIComponent(`Enquiry: ${chosen}`)}`;
        }
      }
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (contactWhatsappBtn) {
        // Delay focus slightly so smooth scrolling does not fight the viewport jump
        setTimeout(() => contactWhatsappBtn.focus({ preventScroll: true }), 250);
      }
    });
  });
}

function initDialogs() {
  let lastDialogTrigger = null;

  document.querySelectorAll('[data-open-dialog]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const dialogId = trigger.getAttribute('data-open-dialog');
      const dialog = dialogId ? document.getElementById(dialogId) : null;
      if (!dialog || typeof dialog.showModal !== 'function') return;
      lastDialogTrigger = trigger;
      dialog.showModal();
    });
  });

  document.querySelectorAll('dialog').forEach((dialog) => {
    dialog.querySelectorAll('[data-close-dialog]').forEach((closeBtn) => {
      closeBtn.addEventListener('click', () => dialog.close());
    });

    // Native <dialog> does not close on backdrop clicks unless the click target is the dialog element itself
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener('close', () => {
      if (lastDialogTrigger && typeof lastDialogTrigger.focus === 'function') {
        lastDialogTrigger.focus();
        lastDialogTrigger = null;
      }
    });
  });
}

function initTrainingTabs() {
  const trainingTabs = Array.from(document.querySelectorAll('.training-tab'));
  const trainingPanels = trainingTabs
    .map((tab) => document.getElementById(tab.getAttribute('aria-controls') || ''))
    .filter(Boolean);

  function activateTrainingTab(nextTab, moveFocus) {
    trainingTabs.forEach((tab) => {
      const isSelected = tab === nextTab;
      const idxEl = tab.querySelector('[data-tab-index]');
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');

      tab.classList.toggle('bg-brand-800', isSelected);
      tab.classList.toggle('text-white', isSelected);
      tab.classList.toggle('border-brand-800', isSelected);

      tab.classList.toggle('bg-white', !isSelected);
      tab.classList.toggle('text-ink-900', !isSelected);
      tab.classList.toggle('border-mineral-500', !isSelected);
      tab.classList.toggle('hover:bg-mineral-100', !isSelected);
      tab.classList.toggle('active:bg-mineral-200', !isSelected);

      if (idxEl) {
        idxEl.classList.toggle('text-brand-200', isSelected);
        idxEl.classList.toggle('text-brand-800', !isSelected);
      }
    });

    trainingPanels.forEach((panel) => {
      const isMatch = panel.id === nextTab.getAttribute('aria-controls');
      panel.classList.toggle('hidden', !isMatch);
    });

    if (moveFocus) {
      nextTab.focus();
    }
  }

  trainingTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTrainingTab(tab, false));

    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
        nextIndex = (index + 1) % trainingTabs.length;
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
        nextIndex = (index - 1 + trainingTabs.length) % trainingTabs.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = trainingTabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        activateTrainingTab(trainingTabs[nextIndex], true);
      }
    });
  });
}

function initScrollSpy() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const currentId = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${currentId}`;
          link.classList.toggle('text-brand-800', isMatch);
          link.classList.toggle('font-semibold', isMatch);
          link.classList.toggle('underline', isMatch);
          link.classList.toggle('underline-offset-8', isMatch);
          link.classList.toggle('text-ink-600', !isMatch);
          if (isMatch) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      });
    },
    { root: null, rootMargin: '-20% 0px -65% 0px', threshold: 0 }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

function initFloatingWhatsApp() {
  const floatingBtn = document.getElementById('floating-whatsapp-btn');
  const homeSection = document.getElementById('home');
  const contactSection = document.getElementById('contact');
  const footerEl = document.querySelector('footer');
  if (!floatingBtn || !homeSection || typeof IntersectionObserver !== 'function') return;

  let isHomeVisible = true;
  let isContactVisible = false;
  let isFooterVisible = false;

  function syncFloatingState() {
    const visible = !isHomeVisible && !isContactVisible && !isFooterVisible;
    floatingBtn.classList.toggle('opacity-100', visible);
    floatingBtn.classList.toggle('translate-y-0', visible);
    floatingBtn.classList.toggle('pointer-events-auto', visible);
    floatingBtn.classList.toggle('opacity-0', !visible);
    floatingBtn.classList.toggle('translate-y-3', !visible);
    floatingBtn.classList.toggle('pointer-events-none', !visible);
  }

  const visibilityObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.target === homeSection) isHomeVisible = entry.isIntersecting;
        if (entry.target === contactSection) isContactVisible = entry.isIntersecting;
        if (entry.target === footerEl) isFooterVisible = entry.isIntersecting;
      });
      syncFloatingState();
    },
    { threshold: 0.05 }
  );

  visibilityObserver.observe(homeSection);
  if (contactSection) visibilityObserver.observe(contactSection);
  if (footerEl) visibilityObserver.observe(footerEl);
}

function initScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || typeof IntersectionObserver !== 'function') {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  document.documentElement.classList.add('js-reveal');

  const vh = window.innerHeight || document.documentElement.clientHeight;
  targets.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.95) {
      el.classList.add('is-visible');
    }
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      revealObserver.observe(el);
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initFlipCards();
  initProgramSelection();
  initDialogs();
  initTrainingTabs();
  initScrollSpy();
  initFloatingWhatsApp();
  initScrollReveal();
});

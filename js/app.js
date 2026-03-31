/* ============================================================================
   BLASTTAX PROTOTYPE — App Shell & Navigation
   ============================================================================
   Handles screen transitions, navigation state, and shared interactions.
   ============================================================================ */

const App = {
  currentScreen: null,
  history: [],
  screens: {},

  /* ── Navigation ──────────────────────────────────────────────────────────── */

  navigateTo(screenId, options = {}) {
    const { animate = 'slide-left', replace = false, data = {} } = options;

    if (this.currentScreen === screenId) return;

    // Store in history
    if (!replace && this.currentScreen) {
      this.history.push(this.currentScreen);
    }

    const prev = document.querySelector('.screen-view.active');
    const next = document.getElementById(screenId);

    if (!next) {
      console.warn(`Screen "${screenId}" not found`);
      return;
    }

    // Perform transition
    if (prev) {
      prev.classList.add('exiting', `exit-${animate}`);
      setTimeout(() => {
        prev.classList.remove('active', 'exiting', `exit-${animate}`);
        prev.style.display = 'none';
      }, 400);
    }

    next.style.display = 'flex';
    next.classList.add('entering', `enter-${animate}`);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        next.classList.add('active');
        next.classList.remove('entering', `enter-${animate}`);
      });
    });

    this.currentScreen = screenId;
    this.updateBottomNav(screenId);

    // Trigger screen-specific animations
    setTimeout(() => this.triggerEntryAnimations(next), 100);
  },

  goBack() {
    if (this.history.length === 0) return;
    const prev = this.history.pop();
    this.navigateTo(prev, { animate: 'slide-right', replace: true });
  },

  /* ── Bottom Nav ──────────────────────────────────────────────────────────── */

  updateBottomNav(screenId) {
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      item.classList.remove('active');
      if (item.dataset.screen === screenId || item.dataset.screens?.includes(screenId)) {
        item.classList.add('active');
      }
    });
  },

  /* ── Entry Animations ────────────────────────────────────────────────────── */

  triggerEntryAnimations(container) {
    const animElements = container.querySelectorAll('[data-anim]');
    animElements.forEach((el, i) => {
      const delay = el.dataset.animDelay || (i * 80);
      const type = el.dataset.anim || 'fade-up';

      el.style.opacity = '0';
      el.style.transform = type === 'fade-up' ? 'translateY(16px)' :
                           type === 'fade-scale' ? 'scale(0.95)' :
                           type === 'fade-down' ? 'translateY(-12px)' :
                           'none';

      setTimeout(() => {
        el.style.transition = `all 500ms cubic-bezier(0.25, 0.1, 0.25, 1)`;
        el.style.opacity = '1';
        el.style.transform = 'none';
      }, parseInt(delay));
    });
  },

  /* ── Utility: Animated Counter ───────────────────────────────────────────── */

  animateCounter(element, target, duration = 1500) {
    const start = 0;
    const startTime = performance.now();
    const prefix = element.dataset.prefix || '';
    const suffix = element.dataset.suffix || '';

    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const value = Math.round(start + (target - start) * eased);
      element.textContent = prefix + value.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  },

  /* ── Utility: Ripple Effect ──────────────────────────────────────────────── */

  addRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      left: ${x}px;
      top: ${y}px;
      border-radius: 50%;
      background: rgba(0, 61, 165, 0.1);
      pointer-events: none;
      animation: ripple 600ms ease-out forwards;
    `;

    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  },

  /* ── Utility: Haptic-style feedback ──────────────────────────────────────── */

  hapticFeedback(element) {
    element.style.transition = 'transform 80ms ease';
    element.style.transform = 'scale(0.97)';
    setTimeout(() => {
      element.style.transform = 'scale(1)';
    }, 80);
  },

  /* ── Option Card Selection ───────────────────────────────────────────────── */

  selectOption(card, group) {
    document.querySelectorAll(`.option-card[data-group="${group}"]`).forEach(c => {
      c.classList.remove('selected');
    });
    card.classList.add('selected');
    this.hapticFeedback(card);
  },

  /* ── Progress Bar ────────────────────────────────────────────────────────── */

  setProgress(barId, percent) {
    const bar = document.getElementById(barId);
    if (bar) {
      bar.style.width = `${percent}%`;
    }
  },

  /* ── Toast ───────────────────────────────────────────────────────────────── */

  showToast(message, type = 'info', duration = 3000) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    const icon = type === 'success' ? 'fa-check-circle' :
                 type === 'error' ? 'fa-exclamation-circle' :
                 type === 'warning' ? 'fa-exclamation-triangle' :
                 'fa-info-circle';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i> ${message}`;

    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.animation = 'fadeIn 300ms ease reverse forwards';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  /* ── Init ─────────────────────────────────────────────────────────────────── */

  init() {
    // Set up back buttons
    document.querySelectorAll('[data-back]').forEach(btn => {
      btn.addEventListener('click', () => this.goBack());
    });

    // Set up navigation links
    document.querySelectorAll('[data-navigate]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const screen = el.dataset.navigate;
        const anim = el.dataset.anim || 'slide-left';
        this.navigateTo(screen, { animate: anim });
      });
    });

    // Set up option cards
    document.querySelectorAll('.option-card[data-group]').forEach(card => {
      card.addEventListener('click', () => {
        this.selectOption(card, card.dataset.group);
      });
    });

    // Set up bottom nav
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const screen = item.dataset.screen;
        if (screen) this.navigateTo(screen, { animate: 'fade' });
      });
    });

    // Animated counters
    document.querySelectorAll('[data-counter]').forEach(el => {
      const target = parseInt(el.dataset.counter);
      const delay = parseInt(el.dataset.counterDelay) || 0;
      setTimeout(() => this.animateCounter(el, target), delay);
    });

    // Add ripple to buttons
    document.querySelectorAll('.btn, .card-interactive').forEach(el => {
      el.addEventListener('click', (e) => this.addRipple(e, el));
    });

    // Show first screen
    const firstScreen = document.querySelector('.screen-view');
    if (firstScreen) {
      firstScreen.style.display = 'flex';
      firstScreen.classList.add('active');
      this.currentScreen = firstScreen.id;
      this.triggerEntryAnimations(firstScreen);
    }
  }
};

/* Screen transition styles (injected) */
const transitionCSS = document.createElement('style');
transitionCSS.textContent = `
  .screen-view {
    display: none;
    flex-direction: column;
    flex: 1;
    position: relative;
    overflow-y: auto;
    overflow-x: hidden;
  }

  .screen-view.active {
    display: flex;
  }

  /* Slide left (forward) */
  .screen-view.entering.enter-slide-left {
    animation: screenSlideInRight 400ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
  }

  .screen-view.exiting.exit-slide-left {
    animation: screenSlideOutLeft 400ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
  }

  /* Slide right (back) */
  .screen-view.entering.enter-slide-right {
    animation: screenSlideInLeft 400ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
  }

  .screen-view.exiting.exit-slide-right {
    animation: screenSlideOutRight 400ms cubic-bezier(0.25, 0.1, 0.25, 1) forwards;
  }

  /* Fade */
  .screen-view.entering.enter-fade {
    animation: screenFadeIn 350ms ease forwards;
  }

  .screen-view.exiting.exit-fade {
    animation: screenFadeOut 250ms ease forwards;
  }

  @keyframes screenSlideInRight {
    from { transform: translateX(30%); opacity: 0; }
    to   { transform: translateX(0); opacity: 1; }
  }

  @keyframes screenSlideOutLeft {
    from { transform: translateX(0); opacity: 1; }
    to   { transform: translateX(-15%); opacity: 0; }
  }

  @keyframes screenSlideInLeft {
    from { transform: translateX(-30%); opacity: 0; }
    to   { transform: translateX(0); opacity: 1; }
  }

  @keyframes screenSlideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to   { transform: translateX(15%); opacity: 0; }
  }

  @keyframes screenFadeIn {
    from { opacity: 0; transform: scale(0.98); }
    to   { opacity: 1; transform: scale(1); }
  }

  @keyframes screenFadeOut {
    from { opacity: 1; }
    to   { opacity: 0; }
  }
`;
document.head.appendChild(transitionCSS);

// Auto-init on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());

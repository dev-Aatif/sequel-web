document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initLedgerTabs();
  initUpNextToggles();
  initRedPillScale();
});

function initMobileNav() {
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('is-open', !open);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false');
      menu.classList.remove('is-open');
    });
  });
}

function initLedgerTabs() {
  const tabs = Array.from(document.querySelectorAll('.ledger-tab[role="tab"]'));
  const panels = Array.from(document.querySelectorAll('.ledger-panel[role="tabpanel"]'));
  if (!tabs.length || !panels.length) return;

  const activate = (tab, moveFocus) => {
    const targetId = tab.getAttribute('aria-controls');
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute('aria-selected', String(selected));
      t.setAttribute('tabindex', selected ? '0' : '-1');
    });
    panels.forEach((p) => {
      p.hidden = p.id !== targetId;
    });
    if (moveFocus) tab.focus({ preventScroll: true });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab, false));
    tab.addEventListener('keydown', (e) => {
      let nextIndex = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIndex = 0;
      else if (e.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex !== null) {
        e.preventDefault();
        activate(tabs[nextIndex], true);
      }
    });
  });
}

function initUpNextToggles() {
  document.querySelectorAll('.watch-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pressed = btn.getAttribute('aria-pressed') === 'true';
      const next = !pressed;
      btn.setAttribute('aria-pressed', String(next));
      btn.textContent = next ? 'Watched' : 'Mark watched';
    });
  });
}

function initRedPillScale() {
  const slider = document.getElementById('redpill-range');
  const readout = document.getElementById('redpill-score');
  const tier = document.getElementById('redpill-tier');
  if (slider && readout && tier) {
    const labelFor = (val) => {
      if (val >= 9.0) return 'Absolute Cinema';
      if (val >= 7.5) return 'Visual Feast';
      if (val >= 6.0) return 'Worth the Watch';
      if (val >= 4.0) return 'Mixed Signals';
      return 'Skip the Screening';
    };
    const update = () => {
      const val = parseFloat(slider.value);
      readout.textContent = `${val.toFixed(1)} / 10.0`;
      tier.textContent = labelFor(val);
    };
    slider.addEventListener('input', update);
    update();
  }

  document.querySelectorAll('.chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      const active = chip.getAttribute('aria-pressed') === 'true';
      chip.setAttribute('aria-pressed', String(!active));
    });
  });
}

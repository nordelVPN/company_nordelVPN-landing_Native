const locales = {
  "en": ["English", "gb"],
  "ru": ["Русский", "ru"],
  "pl": ["Polski", "pl"],
  "uk": ["Українська", "ua"],
  "lt": ["Lietuvių", "lt"],
  "tr": ["Türkçe", "tr"],
  "ro": ["Română", "ro"],
  "de": ["Deutsch", "de"],
  "sk": ["Slovenčina", "sk"],
  "hr": ["Hrvatski", "hr"],
  "sr": ["Srpski", "rs"],
  "bg": ["Български", "bg"],
  "hu": ["Magyar", "hu"]
};

function languageFlag(code) {
  const flag = document.createElement('span');
  flag.className = 'locale-picker-flag';
  flag.dataset.flag = locales[code]?.[1] || '';
  flag.setAttribute('aria-hidden', 'true');
  return flag;
}

function enhanceLanguageSelect(select) {
  if (!select.ownerDocument?.defaultView?.HTMLElement?.prototype.showPopover) return;

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'locale-picker-trigger';
  const panel = document.createElement('div');
  panel.className = 'locale-picker-panel';
  panel.id = 'locale-picker-' + document.querySelectorAll('.locale-picker-panel').length;
  panel.setAttribute('popover', 'auto');
  trigger.setAttribute('popovertarget', panel.id);
  trigger.setAttribute('aria-controls', panel.id);
  trigger.setAttribute('aria-expanded', 'false');

  const choices = Array.from(select.options, ({ value, textContent }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'locale-picker-option';
    button.lang = value;
    button.dataset.locale = value;
    const label = document.createElement('span');
    label.textContent = locales[value]?.[0] || textContent;
    button.append(languageFlag(value), label);
    button.addEventListener('click', () => {
      const savedY = window.scrollY;
      select.value = value;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      panel.hidePopover();
      trigger.focus({ preventScroll: true });
      if (window.scrollY !== savedY) window.scrollTo(0, savedY);
    });
    panel.append(button);
    return button;
  });

  function sync() {
    const code = select.value;
    const name = locales[code]?.[0] || code;
    const label = select.getAttribute('aria-label') || 'Language';
    trigger.replaceChildren(languageFlag(code), code.toUpperCase());
    trigger.setAttribute('aria-label', label + ': ' + name);
    choices.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.locale === code));
    });
  }

  function positionPanel() {
    const anchor = trigger.getBoundingClientRect();
    const viewport = document.documentElement;
    const below = viewport.clientHeight - anchor.bottom - 16;
    const above = anchor.top - 16;
    const openAbove = below < 180 && above > below;
    panel.style.maxHeight = 'min(17rem, ' + Math.max(0, openAbove ? above : below) + 'px)';
    panel.style.left = Math.max(8, Math.min(anchor.right - panel.offsetWidth,
      viewport.clientWidth - panel.offsetWidth - 8)) + 'px';
    panel.style.top = (openAbove ? anchor.top - panel.offsetHeight - 8 : anchor.bottom + 8) + 'px';
  }

  function closeOnEscape(event) {
    if (event.key !== 'Escape' || !panel.matches(':popover-open')) return;
    event.preventDefault();
    event.stopPropagation();
    panel.hidePopover();
    trigger.focus({ preventScroll: true });
  }

  panel.addEventListener('keydown', closeOnEscape);
  trigger.addEventListener('keydown', closeOnEscape);
  panel.addEventListener('toggle', () => {
    const open = panel.matches(':popover-open');
    trigger.setAttribute('aria-expanded', String(open));
    if (open) {
      positionPanel();
      const selected = panel.querySelector('[aria-pressed="true"]');
      selected?.focus({ preventScroll: true });
      if (selected) panel.scrollTop = selected.offsetTop - panel.clientHeight / 2 + selected.offsetHeight / 2;
      window.addEventListener('resize', positionPanel);
      window.addEventListener('scroll', positionPanel, true);
    } else {
      window.removeEventListener('resize', positionPanel);
      window.removeEventListener('scroll', positionPanel, true);
    }
  });

  const original = select.closest('label') || select;
  original.classList.add('locale-picker-original');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  original.after(trigger, panel);
  document.addEventListener('languagechange', sync);
  sync();
}

module.exports = enhanceLanguageSelect;

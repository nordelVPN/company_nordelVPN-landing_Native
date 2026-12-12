(() => {
  const form = document.querySelector('[data-password-form]');
  if (!form) return;

  const labels = {
    en: ['Current Password', 'New Password', 'Confirm New Password', 'Show password', 'Hide password'],
    ru: ['Текущий пароль', 'Новый пароль', 'Подтвердите новый пароль', 'Показать пароль', 'Скрыть пароль'],
    de: ['Aktuelles Passwort', 'Neues Passwort', 'Neues Passwort bestätigen', 'Passwort anzeigen', 'Passwort ausblenden'],
    pl: ['Obecne hasło', 'Nowe hasło', 'Potwierdź nowe hasło', 'Pokaż hasło', 'Ukryj hasło'],
    uk: ['Поточний пароль', 'Новий пароль', 'Підтвердьте новий пароль', 'Показати пароль', 'Приховати пароль'],
    lt: ['Dabartinis slaptažodis', 'Naujas slaptažodis', 'Patvirtinkite naują slaptažodį', 'Rodyti slaptažodį', 'Slėpti slaptažodį'],
    tr: ['Mevcut parola', 'Yeni parola', 'Yeni parolayı doğrulayın', 'Parolayı göster', 'Parolayı gizle'],
    ro: ['Parola actuală', 'Parola nouă', 'Confirmă parola nouă', 'Afișează parola', 'Ascunde parola'],
    sk: ['Aktuálne heslo', 'Nové heslo', 'Potvrďte nové heslo', 'Zobraziť heslo', 'Skryť heslo'],
    hr: ['Trenutačna lozinka', 'Nova lozinka', 'Potvrdite novu lozinku', 'Prikaži lozinku', 'Sakrij lozinku'],
    sr: ['Trenutna lozinka', 'Nova lozinka', 'Potvrdite novu lozinku', 'Prikaži lozinku', 'Sakrij lozinku'],
    bg: ['Текуща парола', 'Нова парола', 'Потвърдете новата парола', 'Покажи паролата', 'Скрий паролата'],
    hu: ['Jelenlegi jelszó', 'Új jelszó', 'Új jelszó megerősítése', 'Jelszó megjelenítése', 'Jelszó elrejtése']
  };

  const fields = [...form.querySelectorAll('.account-password-field')].map((field) => {
    const input = field.querySelector('input');
    const toggle = field.querySelector('button');
    const label = field.querySelector('label');
    const sync = () => {
      if (!input.value) input.type = 'password';
      const visible = input.type === 'text';
      const copy = labels[document.documentElement.lang.toLowerCase().split('-')[0]] || labels.en;
      label.textContent = copy[Number(field.dataset.passwordField)];
      toggle.hidden = !input.value;
      toggle.setAttribute('aria-pressed', String(visible));
      toggle.setAttribute('aria-label', copy[visible ? 4 : 3]);
    };
    ['input', 'change', 'focus'].forEach((event) => input.addEventListener(event, sync));
    toggle.addEventListener('click', () => {
      if (!input.value) return;
      input.type = input.type === 'password' ? 'text' : 'password';
      sync();
    });
    sync();
    return { input, sync };
  });

  const maskAll = () => fields.forEach(({ input, sync }) => {
    input.type = 'password';
    sync();
  });
  form.addEventListener('reset', () => requestAnimationFrame(maskAll));
  document.addEventListener('languagechange', () => requestAnimationFrame(() => fields.forEach(({ sync }) => sync())));
  window.addEventListener('pageshow', maskAll);
})();

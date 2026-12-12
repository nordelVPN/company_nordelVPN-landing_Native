require('../styles/privacy-consent.scss');

const messages = {
  en: ["I agree to the","Privacy Policy","and","Terms of Use","Please confirm your agreement before continuing."],
  ru: ["Я принимаю","Политику конфиденциальности","и","Условия использования","Подтвердите согласие, чтобы продолжить."],
  pl: ["Akceptuję","Politykę prywatności","i","Warunki korzystania","Potwierdź zgodę, aby kontynuować."],
  uk: ["Я приймаю","Політику конфіденційності","та","Умови використання","Підтвердьте згоду, щоб продовжити."],
  lt: ["Sutinku su","privatumo politika","ir","naudojimo sąlygomis","Norėdami tęsti, patvirtinkite savo sutikimą."],
  tr: ["Kabul ediyorum:","Gizlilik Politikası","ve","Kullanım Koşulları","Devam etmek için onayınızı belirtin."],
  ro: ["Accept","Politica de confidențialitate","și","Condițiile de utilizare","Confirmați acordul pentru a continua."],
  de: ["Ich akzeptiere die","Datenschutzerklärung","und die","Nutzungsbedingungen","Bitte bestätigen Sie Ihre Zustimmung, um fortzufahren."],
  sk: ["Súhlasím so zásadami","ochrany osobných údajov","a s","podmienkami používania","Ak chcete pokračovať, potvrďte svoj súhlas."],
  hr: ["Prihvaćam","Pravila privatnosti","i","Uvjete korištenja","Potvrdite svoj pristanak za nastavak."],
  sr: ["Prihvatam","Politiku privatnosti","i","Uslove korišćenja","Potvrdite saglasnost da biste nastavili."],
  bg: ["Приемам","Политиката за поверителност","и","Условията за ползване","Потвърдете съгласието си, за да продължите."],
  hu: ["Elfogadom ezeket a dokumentumokat:","Adatvédelmi szabályzat","és","Felhasználási feltételek","A folytatáshoz erősítse meg, hogy elfogadja a feltételeket."],
};

const EXEMPT_FORM_SELECTOR = '[data-search-form], [data-profile-form], [data-form="profile"], #profile-edit, [data-password-form], [data-vpns-no-consent]';
const EXEMPT_FIELD = {
  exempt: true,
  input: {
    checked: true,
    hasAttribute: () => false,
    setAttribute() {},
    removeAttribute() {},
    focus() {},
  },
  error: {},
  privacy: {},
  terms: {},
  prefix: {},
  conjunction: {},
};

const fields = new WeakMap();
let nextId = 0;

function translate(field) {
  if (!field || field.exempt) return;
  const language = document.documentElement.lang.toLowerCase().split('-')[0];
  const [prefix, privacy, conjunction, terms, error] = messages[language] || messages.en;
  field.prefix.textContent = prefix;
  field.privacy.textContent = privacy;
  field.conjunction.textContent = conjunction;
  field.terms.textContent = terms;
  field.error.textContent = field.input.hasAttribute('aria-invalid') ? error : '';
}

function addConsent(form) {
  if (fields.has(form)) return fields.get(form);
  if (form.matches?.(EXEMPT_FORM_SELECTOR) || form.querySelector?.('.search-row')) {
    fields.set(form, EXEMPT_FIELD);
    return EXEMPT_FIELD;
  }

  const existing = form.querySelector('input[type="checkbox"][name="accept_terms"]');
  const note = form.querySelector('.portal-consent-note');
  const input = existing || document.createElement('input');
  const oldLabel = existing?.closest('label');
  const block = document.createElement('div');
  block.className = 'privacy-consent';
  block.innerHTML = `
    <label class="privacy-consent__label">
      <span class="privacy-consent__copy">
        <span data-consent-prefix data-vpns-orig-en="I agree to the"></span>
        <a href="./privacy.html" data-vpns-orig-en="Privacy Policy"></a><span data-consent-terms hidden>
          <span data-consent-conjunction data-vpns-orig-en="and"></span> <a href="./terms.html" data-vpns-orig-en="Terms of Use"></a></span>.
      </span>
    </label>
    <p class="privacy-consent__error" aria-live="polite"></p>`;

  const label = block.querySelector('label');
  const error = block.querySelector('p');
  input.type = 'checkbox';
  input.name = existing ? 'accept_terms' : 'privacy_consent';
  input.required = true;
  error.id = 'privacy-consent-error-' + (++nextId);
  input.setAttribute('aria-describedby', error.id);
  label.prepend(input);

  const termsGroup = block.querySelector('[data-consent-terms]');
  termsGroup.hidden = !(existing || note?.querySelector('a[href$="terms.html"]'));
  const action = form.querySelector('button[type="submit"], [data-plan-action], input[type="submit"]');
  if (oldLabel) oldLabel.replaceWith(block);
  else if (action) action.before(block);
  else form.append(block);
  note?.remove();

  const [privacy, terms] = block.querySelectorAll('a');
  const field = {
    input, error, privacy, terms,
    prefix: block.querySelector('[data-consent-prefix]'),
    conjunction: block.querySelector('[data-consent-conjunction]'),
  };
  fields.set(form, field);
  translate(field);
  return field;
}

function checkConsent(form, event) {
  const field = addConsent(form);
  if (field.input.checked) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  field.input.setAttribute('aria-invalid', 'true');
  translate(field);
  field.input.focus();
}

document.addEventListener('submit', (event) => {
  if (event.target.matches('form')) checkConsent(event.target, event);
}, true);

document.addEventListener('click', (event) => {
  const action = event.target.closest('button[data-plan-action], [data-support-consent]');
  if (!action) return;
  const form = action.form || action.closest('.vpn-sup-panel')?.querySelector('.vpn-sup-form');
  if (form) checkConsent(form, event);
}, true);

document.addEventListener('invalid', (event) => {
  const form = event.target.form;
  if (form && fields.get(form)?.input === event.target) checkConsent(form, event);
}, true);

function clearError(form) {
  const field = fields.get(form);
  if (!field || field.exempt) return;
  field.input.removeAttribute('aria-invalid');
  translate(field);
}

document.addEventListener('change', (event) => {
  const form = event.target.form;
  if (form && fields.get(form)?.input === event.target && event.target.checked) clearError(form);
});
document.addEventListener('reset', (event) => clearError(event.target));
document.addEventListener('languagechange', () => {
  document.querySelectorAll('form').forEach((form) => translate(addConsent(form)));
});

function initializeConsent() {
  document.querySelectorAll('form').forEach(addConsent);
  new window.MutationObserver((mutations) => {
    mutations.forEach(({ addedNodes }) => {
      addedNodes.forEach((node) => {
        if (node.nodeType !== 1) return;
        if (node.matches('form')) addConsent(node);
        node.querySelectorAll('form').forEach(addConsent);
      });
    });
  }).observe(document.body, { childList: true, subtree: true });
}

if (document.body) initializeConsent();
else document.addEventListener('DOMContentLoaded', initializeConsent, { once: true });

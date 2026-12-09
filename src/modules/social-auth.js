require('../styles/social-auth.scss');

const copy = {
  en: { google: "Continue with Google", apple: "Continue with Apple", or: "or", status: "Coming soon" },
  ru: { google: "Продолжить через Google", apple: "Продолжить через Apple", or: "или", status: "Скоро" },
  pl: { google: "Kontynuuj przez Google", apple: "Kontynuuj przez Apple", or: "lub", status: "Wkrótce" },
  uk: { google: "Продовжити через Google", apple: "Продовжити через Apple", or: "або", status: "Незабаром" },
  lt: { google: "Tęsti su „Google“", apple: "Tęsti su „Apple“", or: "arba", status: "Netrukus" },
  tr: { google: "Google ile devam et", apple: "Apple ile devam et", or: "veya", status: "Yakında" },
  ro: { google: "Continuă cu Google", apple: "Continuă cu Apple", or: "sau", status: "În curând" },
  de: { google: "Mit Google fortfahren", apple: "Mit Apple fortfahren", or: "oder", status: "Demnächst" },
  sk: { google: "Pokračovať cez Google", apple: "Pokračovať cez Apple", or: "alebo", status: "Už čoskoro" },
  hr: { google: "Nastavi s Googleom", apple: "Nastavi s Appleom", or: "ili", status: "Uskoro" },
  sr: { google: "Nastavi preko Google-a", apple: "Nastavi preko Apple-a", or: "ili", status: "Uskoro" },
  bg: { google: "Продължете с Google", apple: "Продължете с Apple", or: "или", status: "Очаквайте скоро" },
  hu: { google: "Folytatás Google-fiókkal", apple: "Folytatás Apple-fiókkal", or: "vagy", status: "Hamarosan" },
};

function translateSocialAuth() {
  const language = document.documentElement.lang.toLowerCase().split('-')[0];
  const text = copy[language] || copy.en;
  document.querySelectorAll('[data-social-copy]').forEach((element) => {
    element.textContent = text[element.dataset.socialCopy];
  });
}

document.addEventListener('languagechange', translateSocialAuth);
translateSocialAuth();

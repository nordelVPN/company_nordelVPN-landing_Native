/* global navigator */
const { getLanguage } = require('./i18n');

function buildDownloadPackages() {
  var ua = (window.navigator && window.navigator.userAgent) || "";
  var primaryOs = /Android/i.test(ua) ? "android" : /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? "ios" : /Mac OS X|Macintosh/i.test(ua) ? "macos" : /Windows/i.test(ua) ? "windows" : /Linux/i.test(ua) ? "linux" : "macos";
  var items = [
    { id: "macos", label: "macOS (Apple Silicon & Intel .dmg)", href: "/releases/nordel/installers/nordel-macos-arm64.dmg" },
    { id: "windows", label: "Windows 10/11 x64 (.exe)", href: "/releases/nordel/installers/nordel-setup-latest-win64.exe" },
    { id: "android", label: "Android & Android TV (.apk)", href: "/releases/nordel/installers/nordel-universal-release.apk" },
    { id: "linux", label: "Linux Debian/Ubuntu (.deb)", href: "/releases/nordel/installers/nordel-latest-amd64.deb" },
    { id: "chrome", label: "Chrome / Edge / Brave (.zip)", href: "/releases/nordel/browser-extensions/nordel-chromium.zip" },
    { id: "firefox", label: "Firefox Add-on (.zip)", href: "/releases/nordel/browser-extensions/nordel-firefox.zip" }
  ];
  items.sort(function (a, b) { return (a.id === primaryOs ? -1 : b.id === primaryOs ? 1 : 0); });
  return { primaryOs: primaryOs, items: items };
}

function injectDownloadsWidget() {
  var anchor = document.getElementById("pricing") || document.getElementById("plans");
  if (!anchor) return;

  var lang = getLanguage();
  var section = document.getElementById("downloads");
  if (section && section.dataset.language === lang) return;

  var copies = {
    pl: {"label":"APLIKACJE I POBIERANIE","title":"NordelVPN <em>na Twoich urządzeniach.</em>","intro":"Wybierz platformę i pobierz aplikację. Na urządzeniach mobilnych Apple i Apple TV zaimportuj połączenie za pomocą kodu QR z konta.","download":"Pobierz","account":"Otwórz konto","extensions":"Rozszerzenia przeglądarki","platforms":["Windows 10 i 11 · x64","Apple Silicon i Intel","iPhone, iPad i Apple TV","Telefony i Android TV","Debian i Ubuntu · amd64"],"firefox":"Dodatek do Firefox"},
    uk: {"label":"ЗАСТОСУНКИ Й ЗАВАНТАЖЕННЯ","title":"NordelVPN <em>на ваших пристроях.</em>","intro":"Виберіть платформу й завантажте застосунок. На мобільних пристроях Apple та Apple TV імпортуйте підключення за QR-кодом з облікового запису.","download":"Завантажити","account":"Відкрити обліковий запис","extensions":"Розширення для браузера","platforms":["Windows 10 і 11 · x64","Apple Silicon і Intel","iPhone, iPad і Apple TV","Телефони й Android TV","Debian і Ubuntu · amd64"],"firefox":"Доповнення для Firefox"},
    lt: {"label":"PROGRAMĖLĖS IR ATSISIUNTIMAI","title":"NordelVPN <em>jūsų įrenginiuose.</em>","intro":"Pasirinkite platformą ir atsisiųskite programėlę. „Apple“ mobiliuosiuose įrenginiuose ir „Apple TV“ importuokite ryšį naudodami paskyros QR kodą.","download":"Atsisiųsti","account":"Atidaryti paskyrą","extensions":"Naršyklės plėtiniai","platforms":["Windows 10 ir 11 · x64","Apple Silicon ir Intel","iPhone, iPad ir Apple TV","Telefonai ir „Android TV“","Debian ir Ubuntu · amd64"],"firefox":"„Firefox“ priedas"},
    tr: {"label":"UYGULAMALAR VE İNDİRMELER","title":"NordelVPN <em>cihazlarınızda.</em>","intro":"Platformunuzu seçin ve uygulamayı indirin. Apple mobil cihazlarında ve Apple TV'de hesabınızdaki QR koduyla bağlantınızı içe aktarın.","download":"İndir","account":"Hesabınızı açın","extensions":"Tarayıcı uzantıları","platforms":["Windows 10 ve 11 · x64","Apple Silicon ve Intel","iPhone, iPad ve Apple TV","Telefonlar ve Android TV","Debian ve Ubuntu · amd64"],"firefox":"Firefox eklentisi"},
    ro: {"label":"APLICAȚII ȘI DESCĂRCĂRI","title":"NordelVPN <em>pe dispozitivele tale.</em>","intro":"Alege platforma și descarcă aplicația. Pe dispozitivele mobile Apple și pe Apple TV, importă conexiunea folosind codul QR din cont.","download":"Descarcă","account":"Deschide contul","extensions":"Extensii de browser","platforms":["Windows 10 și 11 · x64","Apple Silicon și Intel","iPhone, iPad și Apple TV","Telefoane și Android TV","Debian și Ubuntu · amd64"],"firefox":"Extensie Firefox"},
    de: {"label":"APPS UND DOWNLOADS","title":"NordelVPN <em>auf deinen Geräten.</em>","intro":"Wähle deine Plattform und lade die App herunter. Importiere die Verbindung auf Apple-Mobilgeräten und Apple TV mit dem QR-Code aus deinem Konto.","download":"Herunterladen","account":"Konto öffnen","extensions":"Browser-Erweiterungen","platforms":["Windows 10 und 11 · x64","Apple Silicon und Intel","iPhone, iPad und Apple TV","Smartphones und Android TV","Debian und Ubuntu · amd64"],"firefox":"Firefox-Add-on"},
    sk: {"label":"APLIKÁCIE A SŤAHOVANIE","title":"NordelVPN <em>vo vašich zariadeniach.</em>","intro":"Vyberte platformu a stiahnite si aplikáciu. Na mobilných zariadeniach Apple a Apple TV importujte pripojenie pomocou QR kódu z účtu.","download":"Stiahnuť","account":"Otvoriť účet","extensions":"Rozšírenia prehliadača","platforms":["Windows 10 a 11 · x64","Apple Silicon a Intel","iPhone, iPad a Apple TV","Telefóny a Android TV","Debian a Ubuntu · amd64"],"firefox":"Doplnok pre Firefox"},
    hr: {"label":"APLIKACIJE I PREUZIMANJA","title":"NordelVPN <em>na vašim uređajima.</em>","intro":"Odaberite platformu i preuzmite aplikaciju. Na mobilnim uređajima Apple i na Apple TV-u uvezite vezu QR kodom iz računa.","download":"Preuzmi","account":"Otvorite račun","extensions":"Proširenja preglednika","platforms":["Windows 10 i 11 · x64","Apple Silicon i Intel","iPhone, iPad i Apple TV","Telefoni i Android TV","Debian i Ubuntu · amd64"],"firefox":"Dodatak za Firefox"},
    sr: {"label":"APLIKACIJE I PREUZIMANJA","title":"NordelVPN <em>na vašim uređajima.</em>","intro":"Izaberite platformu i preuzmite aplikaciju. Na mobilnim Apple uređajima i na Apple TV-u uvezite vezu QR kodom sa naloga.","download":"Preuzmi","account":"Otvorite nalog","extensions":"Proširenja pregledača","platforms":["Windows 10 i 11 · x64","Apple Silicon i Intel","iPhone, iPad i Apple TV","Telefoni i Android TV","Debian i Ubuntu · amd64"],"firefox":"Dodatak za Firefox"},
    bg: {"label":"ПРИЛОЖЕНИЯ И ИЗТЕГЛЯНИЯ","title":"NordelVPN <em>на вашите устройства.</em>","intro":"Изберете платформа и изтеглете приложението. На мобилни устройства Apple и Apple TV импортирайте връзката с QR кода от акаунта си.","download":"Изтегляне","account":"Отворете акаунта си","extensions":"Разширения за браузъра","platforms":["Windows 10 и 11 · x64","Apple Silicon и Intel","iPhone, iPad и Apple TV","Телефони и Android TV","Debian и Ubuntu · amd64"],"firefox":"Добавка за Firefox"},
    hu: {"label":"ALKALMAZÁSOK ÉS LETÖLTÉSEK","title":"NordelVPN <em>az eszközeiden.</em>","intro":"Válaszd ki a platformot, majd töltsd le az alkalmazást. Apple mobileszközökön és Apple TV-n a fiókod QR-kódjával importáld a kapcsolatot.","download":"Letöltés","account":"Fiók megnyitása","extensions":"Böngészőbővítmények","platforms":["Windows 10 és 11 · x64","Apple Silicon és Intel","iPhone, iPad és Apple TV","Telefonok és Android TV","Debian és Ubuntu · amd64"],"firefox":"Firefox-bővítmény"}
  };
  var copy = copies[lang] || (lang === "ru" ? {
    label: "ПРИЛОЖЕНИЯ",
    title: "NordelVPN <em>на ваших устройствах.</em>",
    intro: "Выберите платформу и скачайте приложение. Для устройств Apple используйте импорт по QR-коду из личного кабинета.",
    download: "Скачать",
    account: "Открыть личный кабинет",
    extensions: "Расширения для браузера",
    platforms: ["Windows 10 и 11 · x64", "Apple Silicon и Intel", "iPhone, iPad и Apple TV", "Телефоны и Android TV", "Debian и Ubuntu · amd64"]
  } : {
    label: "APPS & DOWNLOADS",
    title: "NordelVPN <em>on your devices.</em>",
    intro: "Choose your platform and download the app. On Apple mobile and TV devices, import your connection with a QR code from your account.",
    download: "Download",
    account: "Open your account",
    extensions: "Browser extensions",
    platforms: ["Windows 10 and 11 · x64", "Apple Silicon and Intel", "iPhone, iPad, and Apple TV", "Phones and Android TV", "Debian and Ubuntu · amd64"]
  });
  var downloads = buildDownloadPackages();
  var packages = downloads.items;
  var screens = '<span class="nd-device__screen"><i></i><b>nordel</b></span>';
  var cards = [
    { id: "windows", name: "Windows", type: "laptop", format: "EXE" },
    { id: "macos", name: "macOS", type: "laptop", format: "DMG" },
    { id: "ios", name: "iOS", type: "phone" },
    { id: "android", name: "Android", type: "phone", format: "APK" },
    { id: "linux", name: "Linux", type: "laptop", format: "DEB" }
  ];
  var recommended = downloads.primaryOs;
  var cardMarkup = cards.map(function (card, index) {
    var installer = packages.find(function (item) { return item.id === card.id; });
    var actionClass = "nd-downloads__action" + (card.id === recommended ? " nd-downloads__action--primary" : "");
    var action = installer
      ? '<a class="' + actionClass + '" href="' + installer.href + '" download aria-label="' + copy.download + ' ' + card.name + ' (' + card.format + ')">↓ ' + copy.download + '<span>' + card.format + '</span></a>'
      : '<a class="' + actionClass + '" href="./account.html">' + copy.account + '<span aria-hidden="true">→</span></a>';
    if (card.id === "macos") {
      action = action.replace("<span>DMG</span>", "<span>Apple Silicon · DMG</span>");
      action += '<a class="nd-downloads__action" href="/releases/nordel/installers/nordel-macos-x64.dmg" download>' + copy.download + '<span>Intel · DMG</span></a>';
    }
    return '<article class="nd-downloads__card"><h3>' + card.name + '</h3><p>' + copy.platforms[index] + '</p>'
      + '<div class="nd-downloads__art" aria-hidden="true"><div class="nd-device nd-device--' + card.type + '">' + screens + '</div></div>' + action + '</article>';
  }).join("");

  if (!section) {
    section = document.createElement("section");
    section.id = "downloads";
    section.className = "nd-downloads";
    section.setAttribute("data-vpns-downloads", "true");
    section.setAttribute("aria-labelledby", "downloads-title");
    anchor.before(section);
  }

  section.dataset.language = lang;
  section.innerHTML = '<div class="nd-downloads__hero"><div class="nd-downloads__intro"><p class="nd-downloads__eyebrow">' + copy.label
    + '</p><h2 id="downloads-title">' + copy.title + '</h2><p class="nd-downloads__lead">' + copy.intro
    + '</p></div><div class="nd-downloads__hero-art" aria-hidden="true"><div class="nd-device nd-device--monitor">' + screens
    + '</div><div class="nd-device nd-device--laptop">' + screens + '</div><div class="nd-device nd-device--phone">' + screens
    + '</div></div></div><div class="nd-downloads__grid">' + cardMarkup
    + '</div><div class="nd-downloads__extensions"><h3>' + copy.extensions + '</h3>'
    + packages.filter(function (item) { return item.id === "chrome" || item.id === "firefox"; }).map(function (item) {
      return '<a href="' + item.href + '" download><span aria-hidden="true">↓</span> ' + (item.id === "firefox" ? (copy.firefox || (lang === "ru" ? "Дополнение Firefox" : "Firefox Add-on")) + " (.zip)" : item.label) + '</a>';
    }).join("") + '</div>';
}

injectDownloadsWidget();
document.addEventListener('languagechange', injectDownloadsWidget);

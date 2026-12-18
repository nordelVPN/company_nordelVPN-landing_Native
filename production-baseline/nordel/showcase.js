(() => {
  const app = document.querySelector('.nd-demo');
  if (!app) return;
  const find = selector => app.querySelector(selector);
  const power = find('.nd-power');
  const download = find('a.nd-main');
  const location = find('select');
  const clock = find('time');
  const scene = find('.nd-scene');
  const ru = () => document.documentElement.lang === 'ru';
  const local = () => ['ru', 'en'].includes(document.documentElement.lang);
  const copy = (r, e) => ru() ? r : e;
  const labels = {
    en: ['VPN off', 'Connecting…', 'VPN connected', 'Tap to connect', 'Waiting for server', 'Cancel', 'Server', 'Automatic', 'Amsterdam', 'Frankfurt', 'Helsinki', 'Support', 'Download Nordel'],
    ru: ['VPN выключен', 'Подключаем…', 'VPN подключён', 'Нажмите для подключения', 'Ждём ответа сервера', 'Отменить', 'Сервер', 'Автоматически', 'Амстердам', 'Франкфурт', 'Хельсинки', 'Поддержка', 'Скачать Nordel'],
    pl: ['VPN wyłączony', 'Łączenie…', 'Połączono', 'Dotknij, aby połączyć', 'Czekamy na serwer', 'Anuluj', 'Serwer', 'Automatycznie', 'Amsterdam', 'Frankfurt', 'Helsinki', 'Pomoc', 'Pobierz Nordel'],
    uk: ['VPN вимкнено', 'Підключення…', 'Підключено', 'Натисніть для підключення', 'Чекаємо на сервер', 'Скасувати', 'Сервер', 'Автоматично', 'Амстердам', 'Франкфурт', 'Гельсінкі', 'Підтримка', 'Завантажити Nordel'],
    lt: ['VPN išjungtas', 'Jungiamasi…', 'Prisijungta', 'Palieskite, kad prisijungtumėte', 'Laukiama serverio', 'Atšaukti', 'Serveris', 'Automatiškai', 'Amsterdamas', 'Frankfurtas', 'Helsinkis', 'Pagalba', 'Atsisiųsti Nordel'],
    tr: ['VPN kapalı', 'Bağlanıyor…', 'VPN bağlı', 'Bağlanmak için dokunun', 'Sunucu bekleniyor', 'İptal', 'Sunucu', 'Otomatik', 'Amsterdam', 'Frankfurt', 'Helsinki', 'Destek', 'Nordel’i indir'],
    ro: ['VPN oprit', 'Conectare…', 'VPN conectat', 'Apasă pentru conectare', 'Așteptăm serverul', 'Anulează', 'Server', 'Automat', 'Amsterdam', 'Frankfurt', 'Helsinki', 'Asistență', 'Descarcă Nordel'],
    de: ['VPN aus', 'Verbinden…', 'Verbunden', 'Zum Verbinden tippen', 'Warte auf den Server', 'Abbrechen', 'Server', 'Automatisch', 'Amsterdam', 'Frankfurt', 'Helsinki', 'Hilfe', 'Nordel laden'],
    sk: ['VPN vypnutá', 'Pripájanie…', 'Pripojené', 'Ťuknutím sa pripojíte', 'Čaká sa na server', 'Zrušiť', 'Server', 'Automaticky', 'Amsterdam', 'Frankfurt', 'Helsinki', 'Podpora', 'Stiahnuť Nordel'],
    hr: ['VPN isključen', 'Povezivanje…', 'Povezano', 'Dodirnite za povezivanje', 'Čekamo poslužitelj', 'Odustani', 'Poslužitelj', 'Automatski', 'Amsterdam', 'Frankfurt', 'Helsinki', 'Podrška', 'Preuzmi Nordel'],
    sr: ['VPN isključen', 'Povezivanje…', 'Povezano', 'Dodirnite za povezivanje', 'Čekamo server', 'Otkaži', 'Server', 'Automatski', 'Amsterdam', 'Frankfurt', 'Helsinki', 'Podrška', 'Preuzmi Nordel'],
    bg: ['VPN е изключен', 'Свързване…', 'VPN е свързан', 'Натиснете за свързване', 'Чакаме сървъра', 'Отказ', 'Сървър', 'Автоматично', 'Амстердам', 'Франкфурт', 'Хелзинки', 'Поддръжка', 'Изтеглете Nordel'],
    hu: ['VPN kikapcsolva', 'Kapcsolódás…', 'Csatlakoztatva', 'Érintsd meg a kapcsolódáshoz', 'Várakozás a szerverre', 'Mégse', 'Szerver', 'Automatikus', 'Amszterdam', 'Frankfurt', 'Helsinki', 'Segítség', 'Nordel letöltése']
  };
  const powerLabels = {
    en: ['Connect', 'Disconnect'], ru: ['Подключить', 'Отключить'],
    pl: ['Połącz', 'Rozłącz'], uk: ['Підключити', 'Відключити'],
    lt: ['Prisijungti', 'Atsijungti'], tr: ['Bağlan', 'Bağlantıyı kes'],
    ro: ['Conectare', 'Deconectare'], de: ['Verbinden', 'Verbindung trennen'],
    sk: ['Pripojiť', 'Odpojiť'], hr: ['Poveži', 'Prekini vezu'],
    sr: ['Poveži', 'Prekini vezu'], bg: ['Свързване', 'Прекъсване'],
    hu: ['Csatlakozás', 'Kapcsolat bontása']
  };
  let state = 'off';
  let since = 0;
  let transition;
  let timer;
  let reveal;
  let animation;
  let frame;
  let visible = true;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Nordel-D at 60 fps: waiting, successful connection, connected loop, shutdown.
  function paint() {
    cancelAnimationFrame(frame);
    if (!animation || !visible) return;
    const elapsed = Math.floor((performance.now() - since) * 0.06);
    let index = 0;
    if (state === 'busy') index = elapsed % 144;
    if (state === 'on') index = elapsed < 72 ? 144 + elapsed : 216 + (elapsed - 72) % 240;
    if (state === 'closing') index = 456 + Math.min(elapsed, 59);
    if (reduced.matches) index = state === 'on' ? 216 : 0;
    animation.goToAndStop(index, true);
    if (!reduced.matches && state !== 'off') frame = requestAnimationFrame(paint);
  }
  reduced.addEventListener('change', paint);
  const player = document.createElement('script');
  player.src = './nordel/lottie-light.min.js';
  player.onload = () => {
    animation = window.lottie.loadAnimation({
      container: scene, renderer: 'svg', loop: false, autoplay: false, path: './nordel/Nordel-D.json'
    });
    animation.addEventListener('DOMLoaded', paint);
  };
  document.head.append(player);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    paint();
  }).observe(scene);

  function showState() {
    const lang = document.documentElement.lang;
    const [off, waiting, connected, hint, pending, cancel, server, auto, nl, de, fi, support, getApp] = labels[lang] || labels.en;
    const online = state === 'on';
    const busy = state === 'busy';
    app.classList.toggle('is-online', online);
    app.classList.toggle('is-busy', busy);
    find('[role=status]').textContent = online ? connected : busy ? waiting : off;
    find('.nd-hint').textContent = busy ? pending : hint;
    find('.nd-hint').hidden = online;
    clock.hidden = !online;
    power.setAttribute('aria-label', busy ? cancel : (powerLabels[lang] || powerLabels.en)[online ? 1 : 0]);
    find('.nd-tabs button span').textContent = support;
    find('a.nd-main span').textContent = getApp;
    const regions = new Intl.DisplayNames([lang || 'en'], { type: 'region' });
    const cities = { nl, de, fi };
    for (const option of location.options) {
      const code = option.value;
      option.textContent = code === 'auto' ? auto : regions.of(code.toUpperCase()) + ' · ' + cities[code];
    }
    const automatic = location.value === 'auto';
    const code = automatic ? 'nl' : location.value;
    const chosen = online || !automatic;
    find('.nd-location b').textContent = chosen ? regions.of(code.toUpperCase()) : auto;
    find('.nd-location small').textContent = chosen ? cities[code] + (automatic ? ' · ' + auto : '') : server;
    find('.nd-location svg').style.display = chosen ? 'none' : '';
    find('img').hidden = !chosen;
    find('img').src = './nordel/flag-' + code + '.svg';
    if (local()) find('.nd-guide').textContent = online
      ? copy('Так выглядит активное подключение в приложении. Скачайте Nordel для своего устройства.', 'This is an active connection in the app. Download Nordel for your device.')
      : copy('Выберите сервер и нажмите круглую кнопку, чтобы попробовать Nordel в деморежиме.', 'Choose a server and tap the power button to try the Nordel demo.');
  }

  function changeState(next) {
    clearTimeout(transition);
    clearTimeout(reveal);
    clearInterval(timer);
    state = next;
    since = performance.now();
    download.hidden = true;
    clock.textContent = '00:00:00';
    if (state === 'busy') transition = setTimeout(() => changeState('on'), 2400);
    if (state === 'closing') transition = setTimeout(() => changeState('off'), 1000);
    if (state === 'on') {
      timer = setInterval(() => {
        clock.textContent = new Date(performance.now() - since).toISOString().slice(11, 19);
      }, 1000);
      reveal = setTimeout(() => { download.hidden = false; }, 2500);
    }
    showState();
    paint();
  }
  power.addEventListener('click', () => {
    changeState(state === 'busy' ? 'off' : state === 'on' ? 'closing' : 'busy');
  });
  location.addEventListener('change', () => {
    if (state === 'on' || state === 'busy') changeState('busy');
    else showState();
  });
  find('.nd-tabs button').addEventListener('click', () => {
    const support = document.querySelector('.vpn-sup-fab');
    if (support) support.click();
    else {
      const email = document.querySelector('[data-vpns-footer-support]');
      if (email) email.click();
      else window.location.href = 'mailto:support@nordelvpn.com';
    }
  });

  const pricing = document.querySelector('#pricing');
  const cards = [...pricing.querySelectorAll('.plan')];
  const planTranslations = {
    en: {
      eyebrow: "Nordel plans",
      title: "Choose your subscription length",
      lead: "One subscription for your phone, computer and Android TV.",
      note: "Savings are based on the €7 monthly plan. Only waitlist signup is available for now.",
      names: ["Trial", "1 month", "3 months", "12 months"],
      actions: ["Try Nordel", "Choose 1 month", "Choose 3 months", "Choose 1 year"],
      notes: ["Try before you buy", "Billed for one month", "€15 for 3 months instead of €21", "€55 per year instead of €84"],
      features: ["Up to <b>5 devices</b> at once", "Fastest server selection", "<b>24/7</b> AI support", "Automatic connection checks", "Extensions for Chrome, Edge, Brave and Firefox"],
      quarter: ["Live chat with a specialist", "<b>€1 per device per month</b> with all five connected"],
      annual: ["Manage devices in your account", "<b>Save €29</b> per year"],
      monthly: "per month",
      trial: "for 7 days",
      recommended: "Recommended",
      saving: "Save €6",
      details: "All features",
      devices: "Phones, computers and Android TV.",
      link: "Supported devices"
    },
    ru: {
      eyebrow: "Тарифы Nordel",
      title: "Выберите срок подписки",
      lead: "Одна подписка для телефона, компьютера и Android TV.",
      note: "Экономия указана относительно тарифа за 7 € в месяц. Пока доступна только запись в лист ожидания.",
      names: ["Пробный", "1 месяц", "3 месяца", "12 месяцев"],
      actions: ["Попробовать Nordel", "Выбрать на месяц", "Выбрать на 3 месяца", "Выбрать на год"],
      notes: ["Попробуйте перед покупкой", "Оплата за один месяц", "15 € за 3 месяца вместо 21 €", "55 € за год вместо 84 €"],
      features: ["До <b>5 устройств</b> одновременно", "Выбор самого быстрого сервера", "ИИ-поддержка <b>24/7</b>", "Автоматическая проверка подключения", "Расширения для Chrome, Edge, Brave и Firefox"],
      quarter: ["Помощь специалиста в чате", "<b>1 € в месяц за устройство</b> при подключении всех пяти"],
      annual: ["Управление устройствами в личном кабинете", "<b>29 € экономии</b> за год"],
      monthly: "в месяц",
      trial: "за 7 дней",
      recommended: "Рекомендуем",
      saving: "Выгода 6 €",
      details: "Все возможности",
      devices: "Телефоны, компьютеры и Android TV.",
      link: "Поддерживаемые устройства"
    },
    pl: {
      eyebrow: "Plany Nordel",
      title: "Wybierz okres subskrypcji",
      lead: "Jedna subskrypcja na telefon, komputer i Android TV.",
      note: "Oszczędności liczymy względem planu za 7 € miesięcznie. Obecnie można tylko zapisać się na listę oczekujących.",
      names: ["Okres próbny", "1 miesiąc", "3 miesiące", "12 miesięcy"],
      actions: ["Wypróbuj Nordel", "Wybierz miesiąc", "Wybierz 3 miesiące", "Wybierz rok"],
      notes: ["Wypróbuj przed zakupem", "Płatność za jeden miesiąc", "15 € za 3 miesiące zamiast 21 €", "55 € za rok zamiast 84 €"],
      features: ["Do <b>5 urządzeń</b> jednocześnie", "Wybór najszybszego serwera", "Wsparcie AI <b>24/7</b>", "Automatyczna kontrola połączenia", "Rozszerzenia do Chrome, Edge, Brave i Firefox"],
      quarter: ["Czat ze specjalistą", "<b>1 € miesięcznie za urządzenie</b> przy podłączeniu wszystkich pięciu"],
      annual: ["Zarządzanie urządzeniami na koncie", "<b>Oszczędzasz 29 €</b> rocznie"],
      monthly: "miesięcznie",
      trial: "za 7 dni",
      recommended: "Polecamy",
      saving: "Oszczędzasz 6 €",
      details: "Wszystkie funkcje",
      devices: "Telefony, komputery i Android TV.",
      link: "Obsługiwane urządzenia"
    },
    uk: {
      eyebrow: "Тарифи Nordel",
      title: "Виберіть термін підписки",
      lead: "Одна підписка для телефона, комп’ютера й Android TV.",
      note: "Економію розраховано відносно тарифу за 7 € на місяць. Наразі можна лише записатися до списку очікування.",
      names: ["Пробний", "1 місяць", "3 місяці", "12 місяців"],
      actions: ["Спробувати Nordel", "Вибрати місяць", "Вибрати 3 місяці", "Вибрати рік"],
      notes: ["Спробуйте перед покупкою", "Оплата за один місяць", "15 € за 3 місяці замість 21 €", "55 € за рік замість 84 €"],
      features: ["До <b>5 пристроїв</b> одночасно", "Вибір найшвидшого сервера", "Підтримка ШІ <b>24/7</b>", "Автоматична перевірка з’єднання", "Розширення для Chrome, Edge, Brave і Firefox"],
      quarter: ["Допомога фахівця в чаті", "<b>1 € на місяць за пристрій</b> за підключення всіх п’яти"],
      annual: ["Керування пристроями в кабінеті", "<b>Економія 29 €</b> за рік"],
      monthly: "на місяць",
      trial: "за 7 днів",
      recommended: "Рекомендуємо",
      saving: "Економія 6 €",
      details: "Усі можливості",
      devices: "Телефони, комп’ютери й Android TV.",
      link: "Підтримувані пристрої"
    },
    lt: {
      eyebrow: "Nordel planai",
      title: "Pasirinkite prenumeratos trukmę",
      lead: "Viena prenumerata telefonui, kompiuteriui ir „Android TV“.",
      note: "Sutaupoma suma apskaičiuota lyginant su 7 € mėnesio planu. Kol kas galima tik užsiregistruoti į laukiančiųjų sąrašą.",
      names: ["Bandomasis", "1 mėnuo", "3 mėnesiai", "12 mėnesių"],
      actions: ["Išbandyti Nordel", "Rinktis 1 mėn.", "Rinktis 3 mėn.", "Rinktis metus"],
      notes: ["Išbandykite prieš pirkdami", "Mokestis už vieną mėnesį", "15 € už 3 mėn. vietoj 21 €", "55 € už metus vietoj 84 €"],
      features: ["Iki <b>5 įrenginių</b> vienu metu", "Greičiausio serverio pasirinkimas", "DI pagalba <b>24/7</b>", "Automatinė ryšio patikra", "„Chrome“, „Edge“, „Brave“ ir „Firefox“ plėtiniai"],
      quarter: ["Pokalbis su specialistu", "<b>1 € per mėnesį už įrenginį</b> prijungus visus penkis"],
      annual: ["Įrenginių valdymas paskyroje", "<b>Sutaupote 29 €</b> per metus"],
      monthly: "per mėn.",
      trial: "už 7 dienas",
      recommended: "Rekomenduojame",
      saving: "Sutaupote 6 €",
      details: "Visos funkcijos",
      devices: "Telefonai, kompiuteriai ir „Android TV“.",
      link: "Palaikomi įrenginiai"
    },
    tr: {
      eyebrow: "Nordel planları",
      title: "Abonelik sürenizi seçin",
      lead: "Telefon, bilgisayar ve Android TV için tek abonelik.",
      note: "Tasarruf tutarı aylık 7 € tutarındaki plana göre hesaplanır. Şimdilik yalnızca bekleme listesine kaydolabilirsiniz.",
      names: ["Deneme", "1 ay", "3 ay", "12 ay"],
      actions: ["Nordel’i dene", "1 ay seç", "3 ay seç", "1 yıl seç"],
      notes: ["Satın almadan önce deneyin", "Bir aylık ödeme", "3 ay için 21 € yerine 15 €", "Yıllık 84 € yerine 55 €"],
      features: ["Aynı anda en fazla <b>5 cihaz</b>", "En hızlı sunucu seçimi", "<b>7/24</b> yapay zekâ desteği", "Otomatik bağlantı kontrolü", "Chrome, Edge, Brave ve Firefox uzantıları"],
      quarter: ["Uzmanla canlı sohbet", "Beş cihaz da bağlıyken <b>cihaz başına aylık 1 €</b>"],
      annual: ["Hesabınızdan cihaz yönetimi", "Yılda <b>29 € tasarruf</b>"],
      monthly: "aylık",
      trial: "7 gün için",
      recommended: "Önerilen",
      saving: "6 € tasarruf",
      details: "Tüm özellikler",
      devices: "Telefonlar, bilgisayarlar ve Android TV.",
      link: "Desteklenen cihazlar"
    },
    ro: {
      eyebrow: "Planuri Nordel",
      title: "Alege durata abonamentului",
      lead: "Un singur abonament pentru telefon, computer și Android TV.",
      note: "Economiile se calculează în raport cu planul de 7 € pe lună. Momentan te poți înscrie doar pe lista de așteptare.",
      names: ["Probă", "1 lună", "3 luni", "12 luni"],
      actions: ["Încearcă Nordel", "Alege o lună", "Alege 3 luni", "Alege un an"],
      notes: ["Încearcă înainte de a cumpăra", "Plată pentru o lună", "15 € pentru 3 luni în loc de 21 €", "55 € pe an în loc de 84 €"],
      features: ["Până la <b>5 dispozitive</b> simultan", "Alegerea celui mai rapid server", "Asistență AI <b>24/7</b>", "Verificarea automată a conexiunii", "Extensii pentru Chrome, Edge, Brave și Firefox"],
      quarter: ["Chat cu un specialist", "<b>1 € pe lună per dispozitiv</b> când toate cinci sunt conectate"],
      annual: ["Gestionarea dispozitivelor din cont", "<b>Economisești 29 €</b> pe an"],
      monthly: "pe lună",
      trial: "pentru 7 zile",
      recommended: "Recomandat",
      saving: "Economisești 6 €",
      details: "Toate funcțiile",
      devices: "Telefoane, computere și Android TV.",
      link: "Dispozitive compatibile"
    },
    de: {
      eyebrow: "Nordel-Tarife",
      title: "Wähle deine Abo-Laufzeit",
      lead: "Ein Abo für Smartphone, Computer und Android TV.",
      note: "Die Ersparnis bezieht sich auf den Monatstarif für 7 €. Derzeit kannst du dich nur in die Warteliste eintragen.",
      names: ["Testphase", "1 Monat", "3 Monate", "12 Monate"],
      actions: ["Nordel testen", "1 Monat wählen", "3 Monate wählen", "1 Jahr wählen"],
      notes: ["Vor dem Kauf testen", "Zahlung für einen Monat", "15 € für 3 Monate statt 21 €", "55 € pro Jahr statt 84 €"],
      features: ["Bis zu <b>5 Geräte</b> gleichzeitig", "Auswahl des schnellsten Servers", "KI-Support <b>rund um die Uhr</b>", "Automatische Verbindungsprüfung", "Erweiterungen für Chrome, Edge, Brave und Firefox"],
      quarter: ["Live-Chat mit einer Fachkraft", "<b>1 € pro Gerät und Monat</b> bei fünf verbundenen Geräten"],
      annual: ["Geräte im Konto verwalten", "<b>29 € sparen</b> pro Jahr"],
      monthly: "pro Monat",
      trial: "für 7 Tage",
      recommended: "Empfohlen",
      saving: "6 € sparen",
      details: "Alle Funktionen",
      devices: "Smartphones, Computer und Android TV.",
      link: "Unterstützte Geräte"
    },
    sk: {
      eyebrow: "Programy Nordel",
      title: "Vyberte si dĺžku predplatného",
      lead: "Jedno predplatné pre telefón, počítač a Android TV.",
      note: "Úspora sa počíta oproti programu za 7 € mesačne. Zatiaľ sa môžete len zapísať do poradovníka.",
      names: ["Na skúšku", "1 mesiac", "3 mesiace", "12 mesiacov"],
      actions: ["Vyskúšať Nordel", "Vybrať 1 mesiac", "Vybrať 3 mesiace", "Vybrať rok"],
      notes: ["Vyskúšajte pred kúpou", "Platba za jeden mesiac", "15 € za 3 mesiace namiesto 21 €", "55 € za rok namiesto 84 €"],
      features: ["Až <b>5 zariadení</b> naraz", "Výber najrýchlejšieho servera", "Podpora AI <b>24/7</b>", "Automatická kontrola pripojenia", "Rozšírenia pre Chrome, Edge, Brave a Firefox"],
      quarter: ["Chat so špecialistom", "<b>1 € mesačne za zariadenie</b> pri pripojení všetkých piatich"],
      annual: ["Správa zariadení v účte", "<b>Ušetríte 29 €</b> ročne"],
      monthly: "mesačne",
      trial: "za 7 dní",
      recommended: "Odporúčame",
      saving: "Ušetríte 6 €",
      details: "Všetky funkcie",
      devices: "Telefóny, počítače a Android TV.",
      link: "Podporované zariadenia"
    },
    hr: {
      eyebrow: "Nordel paketi",
      title: "Odaberite trajanje pretplate",
      lead: "Jedna pretplata za telefon, računalo i Android TV.",
      note: "Ušteda se računa u odnosu na paket od 7 € mjesečno. Trenutačno se možete samo prijaviti na listu čekanja.",
      names: ["Probni paket", "1 mjesec", "3 mjeseca", "12 mjeseci"],
      actions: ["Isprobajte Nordel", "Odaberite mjesec", "Odaberite 3 mjeseca", "Odaberite godinu"],
      notes: ["Isprobajte prije kupnje", "Plaćanje za jedan mjesec", "15 € za 3 mjeseca umjesto 21 €", "55 € godišnje umjesto 84 €"],
      features: ["Do <b>5 uređaja</b> istodobno", "Odabir najbržeg poslužitelja", "AI podrška <b>24/7</b>", "Automatska provjera veze", "Proširenja za Chrome, Edge, Brave i Firefox"],
      quarter: ["Razgovor sa stručnjakom uživo", "<b>1 € mjesečno po uređaju</b> kad je spojeno svih pet"],
      annual: ["Upravljanje uređajima na računu", "<b>Ušteda od 29 €</b> godišnje"],
      monthly: "mjesečno",
      trial: "za 7 dana",
      recommended: "Preporučujemo",
      saving: "Ušteda 6 €",
      details: "Sve značajke",
      devices: "Telefoni, računala i Android TV.",
      link: "Podržani uređaji"
    },
    sr: {
      eyebrow: "Nordel paketi",
      title: "Izaberite trajanje pretplate",
      lead: "Jedna pretplata za telefon, računar i Android TV.",
      note: "Ušteda se računa u odnosu na paket od 7 € mesečno. Trenutno se možete samo prijaviti na listu čekanja.",
      names: ["Probni paket", "1 mesec", "3 meseca", "12 meseci"],
      actions: ["Isprobajte Nordel", "Izaberite mesec", "Izaberite 3 meseca", "Izaberite godinu"],
      notes: ["Isprobajte pre kupovine", "Plaćanje za jedan mesec", "15 € za 3 meseca umesto 21 €", "55 € godišnje umesto 84 €"],
      features: ["Do <b>5 uređaja</b> istovremeno", "Izbor najbržeg servera", "AI podrška <b>24/7</b>", "Automatska provera veze", "Proširenja za Chrome, Edge, Brave i Firefox"],
      quarter: ["Ćaskanje sa stručnjakom", "<b>1 € mesečno po uređaju</b> kada je povezano svih pet"],
      annual: ["Upravljanje uređajima na nalogu", "<b>Ušteda od 29 €</b> godišnje"],
      monthly: "mesečno",
      trial: "za 7 dana",
      recommended: "Preporučujemo",
      saving: "Ušteda 6 €",
      details: "Sve funkcije",
      devices: "Telefoni, računari i Android TV.",
      link: "Podržani uređaji"
    },
    bg: {
      eyebrow: "Планове на Nordel",
      title: "Изберете срок на абонамента",
      lead: "Един абонамент за телефон, компютър и Android TV.",
      note: "Икономията е изчислена спрямо плана за 7 € на месец. Засега можете само да се запишете в списъка на чакащите.",
      names: ["Пробен", "1 месец", "3 месеца", "12 месеца"],
      actions: ["Изпробвайте Nordel", "Изберете месец", "Изберете 3 месеца", "Изберете година"],
      notes: ["Опитайте преди покупка", "Плащане за един месец", "15 € за 3 месеца вместо 21 €", "55 € за година вместо 84 €"],
      features: ["До <b>5 устройства</b> едновременно", "Избор на най-бързия сървър", "Поддръжка с ИИ <b>24/7</b>", "Автоматична проверка на връзката", "Разширения за Chrome, Edge, Brave и Firefox"],
      quarter: ["Чат със специалист", "<b>1 € на месец за устройство</b> при свързани пет устройства"],
      annual: ["Управление на устройствата в профила", "<b>Спестявате 29 €</b> годишно"],
      monthly: "на месец",
      trial: "за 7 дни",
      recommended: "Препоръчваме",
      saving: "Спестете 6 €",
      details: "Всички функции",
      devices: "Телефони, компютри и Android TV.",
      link: "Поддържани устройства"
    },
    hu: {
      eyebrow: "Nordel csomagok",
      title: "Válaszd ki az előfizetés időtartamát",
      lead: "Egy előfizetés telefonra, számítógépre és Android TV-re.",
      note: "A megtakarítást a havi 7 € árú csomaghoz viszonyítjuk. Jelenleg csak a várólistára lehet feliratkozni.",
      names: ["Próba", "1 hónap", "3 hónap", "12 hónap"],
      actions: ["Kipróbálom a Nordelt", "1 hónapot kérek", "3 hónapot kérek", "1 évet kérek"],
      notes: ["Próbáld ki vásárlás előtt", "Fizetés egy hónapra", "3 hónapra 21 € helyett 15 €", "Évi 84 € helyett 55 €"],
      features: ["Egyszerre akár <b>5 eszköz</b>", "A leggyorsabb szerver kiválasztása", "AI-támogatás <b>éjjel-nappal</b>", "Automatikus kapcsolatellenőrzés", "Bővítmények Chrome, Edge, Brave és Firefox böngészőkhöz"],
      quarter: ["Élő csevegés szakértővel", "<b>Havi 1 € eszközönként</b> mind az öt eszköz csatlakoztatása esetén"],
      annual: ["Eszközök kezelése a fiókban", "Évi <b>29 € megtakarítás</b>"],
      monthly: "havonta",
      trial: "7 napra",
      recommended: "Ajánlott",
      saving: "6 € kedvezmény",
      details: "Minden funkció",
      devices: "Telefonok, számítógépek és Android TV.",
      link: "Támogatott eszközök"
    }
  };

  function renderPlans() {
    const lang = document.documentElement.lang.split('-')[0];
    const t = planTranslations[lang] || planTranslations.en;
    pricing.querySelector('.eyebrow').textContent = t.eyebrow;
    pricing.querySelector('h2').textContent = t.title;
    pricing.querySelector('.lead').textContent = t.lead;
    const prices = t === planTranslations.en ? ['€0', '€7', '€5', '€4.58'] : ['0 €', '7 €', '5 €', '4,58 €'];
    cards.forEach((card, i) => {
      const button = card.querySelector('[data-checkout-plan]');
      button.removeAttribute('data-i18n-aria-label');
      const list = t.features.slice(0, [1, 2, 5, 5][i]);
      if (i === 2) list.push(...t.quarter);
      if (i === 3) list.push(...t.annual);
      const expanded = card.querySelector('details')?.open;
      const badge = i === 2 ? '<div class="nd-ribbon">' + t.recommended + '</div><span class="nd-saving">' + t.saving + '</span>' : '';
      card.innerHTML = badge + '<h3>' + t.names[i] + '</h3><p class="plan-price"><strong>' + prices[i] + '</strong> ' + (i ? t.monthly : t.trial) + '</p>'
        + '<p class="plan-description">' + t.notes[i] + '</p><ul>' + list.map(item => '<li>' + item + '</li>').join('') + '</ul>'
        + '<details><summary>' + t.details + '</summary><p>' + t.devices + ' ' + t.notes[i] + '</p><a href="#downloads">' + t.link + '</a></details>';
      if (expanded) card.querySelector('details').open = true;
      button.textContent = t.actions[i] + '  →';
      button.setAttribute('aria-label', t.actions[i]);
      card.querySelector('ul').before(button);
    });
  }

  function translate() {
    if (local()) {
      find('.nd-label').textContent = copy('Интерактивное демо', 'Interactive demo');
      find('h2 span').textContent = copy('Подключение', 'Connect');
      find('h2 span:last-child').textContent = copy('в одно нажатие', 'in one tap');
      find('.nd-info span').textContent = copy('В деморежиме ваш IP-адрес не меняется.', 'Demo mode does not change your IP address.');
    }
    showState();
    renderPlans();
  }
  document.addEventListener('languagechange', translate);
  translate();
})();

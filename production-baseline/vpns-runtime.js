/* NordelVPN Phase 27 Unified Runtime (TG-001..TG-012, TG-020) */
(function () {
  "use strict";
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__VPNS_RUNTIME_ACTIVE__) return;
  window.__VPNS_RUNTIME_ACTIVE__ = true;

  var BRAND = "nordel";
  var BRAND_NAME = "NordelVPN";
  var SUPPORT_EMAIL = "support@nordelvpn.com";
  var LANG_STORAGE_KEY = "nordel-language";
  var ACCENT = "#19578d";
  var ON_ACCENT = "#ffffff";
  var SURFACE = "rgba(25, 87, 141, 0.08)";
  var BORDER = "rgba(25, 87, 141, 0.26)";
  var STORAGE_PREFIX = BRAND + "-vpn-portal";
  var HW_KEY = STORAGE_PREFIX + ":hardware_id";
  var REF_KEY = STORAGE_PREFIX + ":ref_code";
  var AUTO_PROMO_KEY = STORAGE_PREFIX + ":auto_promo";
  var ATTR_KEY = "vpn-attribution:v1:" + BRAND;
  var USER_LANG_CHOSEN_KEY = STORAGE_PREFIX + ":user_lang_chosen";
  var PHONE_VERIF_TOKEN_KEY = STORAGE_PREFIX + ":phone_verification_token";
  var SUPPORTED_13 = ["en", "ru", "pl", "uk", "lt", "tr", "ro", "de", "sk", "hr", "sr", "bg", "hu"];
  var DICT_13 = {"en":{"oauthUnavailable":"Provider temporarily unavailable. Please sign in with Email or Phone.","oauthNetworkError":"Network error starting OAuth. Please try Email or Phone.","devNoticeTitle":"We’re in the final stage of development","devNoticeBody":"Your account is active! Full web billing is in its final stage — we will notify you by email as soon as everything launches. You can already download our Android APK and desktop apps below.","downloadApkNow":"Download Android APK","phoneTitleLogin":"Sign in with phone number (SMS)","phoneTitleRegister":"Verify phone number (optional or SMS sign-up)","phoneTitleLink":"Link phone number for SMS sign-in","phonePlaceholder":"+48 500 100 200","phoneSendCode":"Send SMS code","phoneCodePlaceholder":"6-digit code","phoneVerifyBtn":"Verify code","phoneVerifiedReady":"✓ Phone verified — complete registration or sign in.","phoneLinkedOk":"✓ Phone number linked to your account.","consentRequiredSocial":"Please accept the Terms of Use and Privacy Policy above before creating an account.","directSupportLabel":"Direct email support:","myTicketsHeading":"My Support Tickets","writeReplyPlaceholder":"Write a reply...","sendReplyBtn":"Reply","supportSenderAgent":"Support","supportSenderYou":"You","exactMap":{"Signed in as":"Signed in as","Overview & Profile":"Overview & Profile","Subscription":"Subscription","Subscription Summary":"Subscription Summary","Subscription & Plan":"Subscription & Plan","VPN & Servers":"VPN & Servers","VPN Key & Available Servers":"VPN Key & Available Servers","Devices":"Devices","Connected Devices":"Connected Devices","Billing":"Billing","Billing History":"Billing History","Security":"Security","Security & Support":"Security & Support","Need help?":"Need help?","Contact our support team or manage your account security.":"Contact our support team or manage your account security.","Contact Support":"Contact Support","Sign Out":"Sign Out","Display Name":"Display Name","Save Profile":"Save Profile","Current plan":"Current plan","Selected Plan":"Selected Plan","Selected plan":"Selected plan","Continue to Payment":"Continue to Payment","Continue to payment":"Continue to payment","Show":"Show","Copy":"Copy","Location":"Location","Status":"Status","Ping":"Ping","Protocols":"Protocols","Device":"Device","Platform":"Platform","Last Active":"Last Active","Action":"Action","Date":"Date","Plan":"Plan","Amount":"Amount","Revoke All Sessions":"Revoke All Sessions","Current Password":"Current Password","New Password":"New Password","Confirm New Password":"Confirm New Password","Update Password":"Update Password","Support Subject":"Support Subject","Message":"Message","Send Support Request":"Send Support Request","Trial":"Trial","Basic":"Basic","3 Months":"3 Months","Complete":"Complete","Choose Trial":"Choose Trial","Choose Basic":"Choose Basic","Choose 3 Months":"Choose 3 Months","Choose Complete":"Choose Complete","5 devices":"5 devices","Nordel Personal Account":"Nordel Personal Account","Luni Personal Account":"Luni Personal Account","N1X Personal Account":"N1X Personal Account","Kuni Personal Account":"Kuni Personal Account","· Expires:":"· Expires:","Expires:":"Expires:","Trial — €0":"Trial — €0","Trial — €1":"Trial — €1","Basic — €7":"Basic — €7","1 Month — €7":"1 Month — €7","3 Months — €15":"3 Months — €15","12 Months — €55":"12 Months — €55","Complete — €55":"Complete — €55","Loading servers...":"Loading servers...","Loading devices...":"Loading devices...","Loading payments...":"Loading payments...","3 months":"3 months","Choose plan":"Choose plan","Email":"Email","Create account":"Create account","Nordel wishlist":"Nordel wishlist","Continue with Google":"Continue with Google","Continue with Apple":"Continue with Apple","Trial - 1 month":"Trial - 1 month","Once for a new user":"Once for a new user","By continuing, you agree to our":"By continuing, you agree to our","and":"and","Terms of Use":"Terms of Use","Privacy Policy":"Privacy Policy","you@example.com":"you@example.com","Alex":"Alex","Email address":"Email address","Password":"Password","Enter your email address":"Enter your email address","Search for help articles":"Search for help articles","Display name":"Display name","Current password":"Current password","New password (min 8 chars)":"New password (min 8 chars)","Confirm new password":"Confirm new password","Support subject":"Support subject","How can we help?":"How can we help?"}},"ru":{"oauthUnavailable":"Провайдер временно недоступен. Войдите по Email или телефону.","oauthNetworkError":"Ошибка сети при запуске OAuth. Попробуйте Email или телефон.","devNoticeTitle":"Мы на завершающей стадии разработки","devNoticeBody":"Ваш аккаунт создан! Продукт находится на завершающей стадии запуска — мы отправим уведомление на вашу почту сразу после открытия полного доступа. Уже сейчас вы можете скачать Android APK и клиенты ниже.","downloadApkNow":"Скачать Android APK","phoneTitleLogin":"Войти по номеру телефона (SMS)","phoneTitleRegister":"Подтвердить номер телефона (SMS)","phoneTitleLink":"Привязать телефон для входа по SMS","phonePlaceholder":"+7 999 123 45 67","phoneSendCode":"Получить SMS-код","phoneCodePlaceholder":"6-значный код","phoneVerifyBtn":"Подтвердить","phoneVerifiedReady":"✓ Номер подтверждён — завершите создание аккаунта.","phoneLinkedOk":"✓ Номер телефона успешно привязан к аккаунту.","consentRequiredSocial":"Пожалуйста, отметьте согласие с Условиями использования и Политикой конфиденциальности.","directSupportLabel":"Прямая почта поддержки:","myTicketsHeading":"Мои обращения в поддержку","writeReplyPlaceholder":"Написать ответ...","sendReplyBtn":"Отправить","supportSenderAgent":"Поддержка","supportSenderYou":"Вы","exactMap":{"Signed in as":"Вы вошли как","Overview & Profile":"Обзор и профиль","Subscription":"Подписка","Subscription Summary":"Сводка подписки","Subscription & Plan":"Подписка и тариф","VPN & Servers":"VPN и серверы","VPN Key & Available Servers":"VPN-ключ и доступные серверы","Devices":"Устройства","Connected Devices":"Подключённые устройства","Billing":"Платежи","Billing History":"История платежей","Security":"Безопасность","Security & Support":"Безопасность и поддержка","Need help?":"Нужна помощь?","Contact our support team or manage your account security.":"Свяжитесь со службой поддержки или настройте безопасность аккаунта.","Contact Support":"Связаться с поддержкой","Sign Out":"Выйти","Display Name":"Отображаемое имя","Save Profile":"Сохранить профиль","Current plan":"Текущий тариф","Selected Plan":"Выбранный тариф","Selected plan":"Выбранный тариф","Continue to Payment":"Перейти к оплате","Continue to payment":"Перейти к оплате","Show":"Показать","Copy":"Копировать","Location":"Локация","Status":"Статус","Ping":"Пинг","Protocols":"Протоколы","Device":"Устройство","Platform":"Платформа","Last Active":"Активность","Action":"Действие","Date":"Дата","Plan":"Тариф","Amount":"Сумма","Revoke All Sessions":"Завершить все сессии","Current Password":"Текущий пароль","New Password":"Новый пароль","Confirm New Password":"Повторите новый пароль","Update Password":"Обновить пароль","Support Subject":"Тема обращения","Message":"Сообщение","Send Support Request":"Отправить обращение","Trial":"Пробный","Basic":"Базовый (1 мес.)","3 Months":"3 месяца","Complete":"Полный (12 мес.)","Choose Trial":"Выбрать Пробный","Choose Basic":"Выбрать Базовый","Choose 3 Months":"Выбрать 3 месяца","Choose Complete":"Выбрать Полный","5 devices":"5 устройств","Best value":"Выгодный выбор","/ 7 days":"/ 7 дней","/ 1 month":"/ 1 месяц","/ 3 months":"/ 3 месяца","/ 12 months":"/ 12 месяцев","€5 per month":"€5 в месяц","€4.58 per month":"€4.58 в месяц","Nordel Personal Account":"Личный кабинет Nordel","Luni Personal Account":"Личный кабинет Luni","N1X Personal Account":"Личный кабинет N1X","Kuni Personal Account":"Личный кабинет Kuni","· Expires:":"· Действует до:","Expires:":"Действует до:","Trial — €0":"Пробный — €0","Trial — €1":"Пробный — €1","Basic — €7":"Базовый — €7","1 Month — €7":"1 месяц — €7","3 Months — €15":"3 месяца — €15","12 Months — €55":"12 месяцев — €55","Complete — €55":"Полный — €55","Loading servers...":"Загрузка серверов...","Loading devices...":"Загрузка устройств...","Loading payments...":"Загрузка платежей...","3 months":"3 месяца","Choose plan":"Выбрать тариф","Email":"Email","Create account":"Создать аккаунт","Nordel wishlist":"Список ожидания Nordel","Continue with Google":"Продолжить через Google","Continue with Apple":"Продолжить через Apple","Trial - 1 month":"Пробный — 1 месяц","Once for a new user":"Один раз для нового пользователя","By continuing, you agree to our":"Продолжая, вы соглашаетесь с нашими","and":"и","Terms of Use":"Условиями использования","Privacy Policy":"Политикой конфиденциальности","you@example.com":"you@example.com","Alex":"Алексей","Email address":"Адрес электронной почты","Password":"Пароль","Enter your email address":"Введите адрес электронной почты","Search for help articles":"Поиск по статьям помощи","Display name":"Отображаемое имя","Current password":"Текущий пароль","New password (min 8 chars)":"Новый пароль (мин. 8 символов)","Confirm new password":"Подтвердите новый пароль","Support subject":"Тема обращения","How can we help?":"Чем мы можем помочь?"}},"de":{"oauthUnavailable":"Anbieter vorübergehend nicht verfügbar. Bitte melden Sie sich per E-Mail oder Telefon an.","oauthNetworkError":"Netzwerkfehler beim Starten von OAuth. Bitte versuchen Sie E-Mail oder Telefon.","devNoticeTitle":"Wir befinden uns in der letzten Entwicklungsphase","devNoticeBody":"Ihr Konto ist aktiv! Sobald das Produkt vollständig startet, informieren wir Sie per E-Mail. Sie können bereits unten unsere Android-APK und Apps herunterladen.","downloadApkNow":"Android APK herunterladen","phoneTitleLogin":"Mit Telefonnummer anmelden (SMS)","phoneTitleRegister":"Telefonnummer per SMS bestätigen","phoneTitleLink":"Telefonnummer verknüpfen","phonePlaceholder":"+49 151 23456789","phoneSendCode":"SMS-Code senden","phoneCodePlaceholder":"6-stelliger Code","phoneVerifyBtn":"Code prüfen","phoneVerifiedReady":"✓ Nummer bestätigt — Registrierung abschließen.","phoneLinkedOk":"✓ Telefonnummer mit Konto verknüpft.","consentRequiredSocial":"Bitte stimmen Sie den Nutzungsbedingungen und der Datenschutzrichtlinie zu.","directSupportLabel":"Direkter E-Mail-Support:","myTicketsHeading":"Meine Support-Tickets","writeReplyPlaceholder":"Antwort schreiben...","sendReplyBtn":"Antworten","supportSenderAgent":"Support","supportSenderYou":"Sie","exactMap":{"Signed in as":"Angemeldet als","Overview & Profile":"Übersicht & Profil","Subscription":"Abonnement","Subscription Summary":"Abo-Übersicht","Subscription & Plan":"Abonnement & Tarif","VPN & Servers":"VPN & Server","VPN Key & Available Servers":"VPN-Schlüssel & Server","Devices":"Geräte","Connected Devices":"Verbundene Geräte","Billing":"Abrechnung","Billing History":"Zahlungsverlauf","Security":"Sicherheit","Security & Support":"Sicherheit & Support","Need help?":"Hilfe benötigt?","Contact our support team or manage your account security.":"Kontaktieren Sie unser Support-Team oder verwalten Sie Ihre Kontosicherheit.","Contact Support":"Support kontaktieren","Sign Out":"Abmelden","Display Name":"Anzeigename","Save Profile":"Profil speichern","Current plan":"Aktueller Tarif","Selected Plan":"Gewählter Tarif","Selected plan":"Gewählter Tarif","Continue to Payment":"Weiter zur Zahlung","Continue to payment":"Weiter zur Zahlung","Show":"Anzeigen","Copy":"Kopieren","Location":"Standort","Status":"Status","Ping":"Ping","Protocols":"Protokolle","Device":"Gerät","Platform":"Plattform","Last Active":"Zuletzt aktiv","Action":"Aktion","Revoke All Sessions":"Alle Sitzungen beenden","Current Password":"Aktuelles Passwort","New Password":"Neues Passwort","Confirm New Password":"Neues Passwort bestätigen","Update Password":"Passwort aktualisieren","Support Subject":"Betreff","Message":"Nachricht","Send Support Request":"Anfrage senden","Trial":"Testphase","Basic":"Basis (1 Monat)","3 Months":"3 Monate","Complete":"Komplett (12 Monate)","Choose Trial":"Testphase wählen","Choose Basic":"Basis wählen","Choose 3 Months":"3 Monate wählen","Choose Complete":"Komplett wählen","5 devices":"5 Geräte","Nordel Personal Account":"Persönliches Nordel-Konto","Luni Personal Account":"Persönliches Luni-Konto","N1X Personal Account":"Persönliches N1X-Konto","Kuni Personal Account":"Persönliches Kuni-Konto","· Expires:":"· Läuft ab:","Expires:":"Läuft ab:","Trial — €0":"Testphase — €0","Trial — €1":"Testphase — €1","Basic — €7":"Basis — €7","1 Month — €7":"1 Monat — €7","3 Months — €15":"3 Monate — €15","12 Months — €55":"12 Monate — €55","Complete — €55":"Komplett — €55","Loading servers...":"Server werden geladen...","Loading devices...":"Geräte werden geladen...","Loading payments...":"Zahlungen werden geladen...","3 months":"3 Monate","Choose plan":"Tarif wählen","Email":"E-Mail","Create account":"Konto erstellen","Nordel wishlist":"Nordel-Wunschliste","Continue with Google":"Mit Google fortfahren","Continue with Apple":"Mit Apple fortfahren","Trial - 1 month":"Testphase - 1 Monat","Once for a new user":"Einmalig für neue Nutzer","By continuing, you agree to our":"Indem Sie fortfahren, stimmen Sie unseren","and":"und","Terms of Use":"Nutzungsbedingungen","Privacy Policy":"Datenschutzrichtlinie","you@example.com":"sie@example.com","Alex":"Alex","Email address":"E-Mail-Adresse","Password":"Passwort","Enter your email address":"Geben Sie Ihre E-Mail-Adresse ein","Search for help articles":"Hilfeartikel durchsuchen","Display name":"Anzeigename","Current password":"Aktuelles Passwort","New password (min 8 chars)":"Neues Passwort (min. 8 Zeichen)","Confirm new password":"Neues Passwort bestätigen","Support subject":"Support-Betreff","How can we help?":"Wie können wir helfen?"}},"pl":{"oauthUnavailable":"Dostawca jest tymczasowo niedostępny. Zaloguj się przez e-mail lub telefon.","oauthNetworkError":"Błąd sieci podczas uruchamiania OAuth. Użyj e-maila lub telefonu.","devNoticeTitle":"Jesteśmy na końcowym etapie prac","devNoticeBody":"Twoje konto jest aktywne! Powiadomimy Cię e-mailem o pełnym starcie usługi. Już teraz możesz pobrać plik Android APK poniżej.","downloadApkNow":"Pobierz Android APK","phoneTitleLogin":"Zaloguj się numerem telefonu (SMS)","phoneTitleRegister":"Potwierdź numer telefonu (SMS)","phoneTitleLink":"Powiąż numer telefonu","phonePlaceholder":"+48 500 100 200","phoneSendCode":"Wyślij kod SMS","phoneCodePlaceholder":"6-cyfrowy kod","phoneVerifyBtn":"Potwierdź","phoneVerifiedReady":"✓ Numer potwierdzony.","phoneLinkedOk":"✓ Numer telefonu powiązany.","consentRequiredSocial":"Zaakceptuj Regulamin i Politykę prywatności przed rejestracją.","directSupportLabel":"Kontakt e-mail wsparcia:","myTicketsHeading":"Moje zgłoszenia wsparcia","writeReplyPlaceholder":"Napisz odpowiedź...","sendReplyBtn":"Wyślij","supportSenderAgent":"Wsparcie","supportSenderYou":"Ty","exactMap":{"Signed in as":"Zalogowano jako","Overview & Profile":"Przegląd i profil","Subscription":"Subskrypcja","Subscription Summary":"Podsumowanie planu","Subscription & Plan":"Subskrypcja i plan","VPN & Servers":"VPN i serwery","VPN Key & Available Servers":"Klucz VPN i serwery","Devices":"Urządzenia","Connected Devices":"Połączone urządzenia","Billing":"Płatności","Security":"Bezpieczeństwo","Security & Support":"Bezpieczeństwo i wsparcie","Contact Support":"Kontakt ze wsparciem","Sign Out":"Wyloguj się","Trial":"Okres próbny","Basic":"Podstawowy","3 Months":"3 miesiące","Complete":"Pełny (12 mies.)","5 devices":"5 urządzeń","Nordel Personal Account":"Konto osobiste Nordel","Luni Personal Account":"Konto osobiste Luni","N1X Personal Account":"Konto osobiste N1X","Kuni Personal Account":"Konto osobiste Kuni","· Expires:":"· Wygasa:","Expires:":"Wygasa:","Trial — €0":"Próbny — €0","Trial — €1":"Próbny — €1","Basic — €7":"Podstawowy — €7","1 Month — €7":"1 miesiąc — €7","3 Months — €15":"3 miesiące — €15","12 Months — €55":"12 miesięcy — €55","Complete — €55":"Pełny — €55","Loading servers...":"Ładowanie serwerów...","Loading devices...":"Ładowanie urządzeń...","Loading payments...":"Ładowanie płatności...","3 months":"3 miesiące","Choose plan":"Wybierz plan","Email":"Email","Create account":"Utwórz konto","Nordel wishlist":"Lista życzeń Nordel","Continue with Google":"Kontynuuj przez Google","Continue with Apple":"Kontynuuj przez Apple","Trial - 1 month":"Próbny - 1 miesiąc","Once for a new user":"Jednorazowo dla nowego użytkownika","By continuing, you agree to our":"Kontynuując, akceptujesz nasze","and":"oraz","Terms of Use":"Warunki korzystania","Privacy Policy":"Politykę prywatności","you@example.com":"ty@example.com","Alex":"Aleks","Email address":"Adres e-mail","Password":"Hasło","Enter your email address":"Wpisz swój adres e-mail","Search for help articles":"Szukaj artykułów pomocy","Display name":"Wyświetlana nazwa","Current password":"Obecne hasło","New password (min 8 chars)":"Nowe hasło (min. 8 znaków)","Confirm new password":"Potwierdź nowe hasło","Support subject":"Temat zgłoszenia","How can we help?":"W czym możemy pomóc?"}},"uk":{"oauthUnavailable":"Провайдер тимчасово недоступний. Увійдіть через Email або телефон.","oauthNetworkError":"Помилка мережі під час запуску OAuth. Спробуйте Email або телефон.","devNoticeTitle":"Ми на завершальному етапі розробки","devNoticeBody":"Ваш акаунт створено! Ми повідомимо вас електронною поштою про повний запуск. Уже зараз можна завантажити Android APK нижче.","downloadApkNow":"Завантажити Android APK","phoneTitleLogin":"Увійти за номером телефону (SMS)","phoneTitleRegister":"Підтвердити номер телефону (SMS)","phoneTitleLink":"Прив'язати номер телефону","phonePlaceholder":"+380 50 123 4567","phoneSendCode":"Надіслати SMS-код","phoneCodePlaceholder":"6-значний код","phoneVerifyBtn":"Підтвердити","phoneVerifiedReady":"✓ Номер підтверджено.","phoneLinkedOk":"✓ Номер прив'язано до акаунта.","consentRequiredSocial":"Будь ласка, прийміть Умови використання та Політику конфіденційності.","directSupportLabel":"Пошта підтримки:","myTicketsHeading":"Мої звернення в підтримку","writeReplyPlaceholder":"Написати відповідь...","sendReplyBtn":"Надіслати","supportSenderAgent":"Підтримка","supportSenderYou":"Ви","exactMap":{"Signed in as":"Ви увійшли як","Overview & Profile":"Огляд і профіль","Subscription":"Підписка","Subscription Summary":"Зведення підписки","Subscription & Plan":"Підписка і тариф","VPN & Servers":"VPN і сервери","VPN Key & Available Servers":"VPN-ключ і сервери","Devices":"Пристрої","Connected Devices":"Підключені пристрої","Billing":"Платежі","Security":"Безпека","Security & Support":"Безпека та підтримка","Contact Support":"Зв'язатися з підтримкою","Sign Out":"Вийти","Trial":"Пробний","Basic":"Базовий","3 Months":"3 місяці","Complete":"Повний (12 міс.)","5 devices":"5 пристроїв","Nordel Personal Account":"Особистий кабінет Nordel","Luni Personal Account":"Особистий кабінет Luni","N1X Personal Account":"Особистий кабінет N1X","Kuni Personal Account":"Особистий кабінет Kuni","· Expires:":"· Діє до:","Expires:":"Діє до:","Trial — €0":"Пробний — €0","Trial — €1":"Пробний — €1","Basic — €7":"Базовий — €7","1 Month — €7":"1 місяць — €7","3 Months — €15":"3 місяці — €15","12 Months — €55":"12 місяців — €55","Complete — €55":"Повний — €55","Loading servers...":"Завантаження серверів...","Loading devices...":"Завантаження пристроїв...","Loading payments...":"Завантаження платежів...","3 months":"3 місяці","Choose plan":"Обрати тариф","Email":"Email","Create account":"Створити акаунт","Nordel wishlist":"Список очікування Nordel","Continue with Google":"Продовжити з Google","Continue with Apple":"Продовжити з Apple","Trial - 1 month":"Пробний - 1 місяць","Once for a new user":"Один раз для нового користувача","By continuing, you agree to our":"Продовжуючи, ви погоджуєтеся з нашими","and":"та","Terms of Use":"Умовами використання","Privacy Policy":"Політикою конфіденційності","you@example.com":"you@example.com","Alex":"Олексій","Email address":"Електронна пошта","Password":"Пароль","Enter your email address":"Введіть вашу електронну пошту","Search for help articles":"Пошук статей довідки","Display name":"Відображуване ім'я","Current password":"Поточний пароль","New password (min 8 chars)":"Новий пароль (мін. 8 символів)","Confirm new password":"Підтвердіть новий пароль","Support subject":"Тема звернення","How can we help?":"Чим ми можемо допомогти?"}},"lt":{"oauthUnavailable":"Teikėjas laikinai nepasiekiamas. Prisijunkite el. paštu arba telefonu.","oauthNetworkError":"Tinklo klaida paleidžiant OAuth. Bandykite el. paštu arba telefonu.","devNoticeTitle":"Esame paskutiniame kūrimo etape","devNoticeBody":"Jūsų paskyra sukurta! Apie pilną paleidimą pranešime el. paštu. Jau dabar galite atsisiųsti Android APK žemiau.","downloadApkNow":"Atsisiųsti Android APK","phoneTitleLogin":"Prisijungti telefono numeriu (SMS)","phoneTitleRegister":"Patvirtinti telefono numerį (SMS)","phoneTitleLink":"Susieti telefono numerį","phonePlaceholder":"+370 600 12345","phoneSendCode":"Siųsti SMS kodą","phoneCodePlaceholder":"6 skaitmenų kodas","phoneVerifyBtn":"Patvirtinti","phoneVerifiedReady":"✓ Numeris patvirtintas.","phoneLinkedOk":"✓ Numeris susietas.","consentRequiredSocial":"Prašome sutikti su Naudojimo sąlygomis ir Privatumo politika.","directSupportLabel":"Pagalbos el. paštas:","myTicketsHeading":"Mano užklausos","writeReplyPlaceholder":"Rašyti atsakymą...","sendReplyBtn":"Siųsti","supportSenderAgent":"Pagalba","supportSenderYou":"Jūs","exactMap":{"Overview & Profile":"Apžvalga ir profilis","Subscription":"Prenumerata","VPN & Servers":"VPN ir serveriai","Devices":"Įrenginiai","Security":"Saugumas","Security & Support":"Saugumas ir pagalba","Contact Support":"Susisiekti su pagalba","Sign Out":"Atsijungti","Trial":"Bandomasis","Basic":"Bazinis","3 Months":"3 mėnesiai","Complete":"Pilnas (12 mėn.)","Nordel Personal Account":"Nordel asmeninė paskyra","Luni Personal Account":"Luni asmeninė paskyra","N1X Personal Account":"N1X asmeninė paskyra","Kuni Personal Account":"Kuni asmeninė paskyra","· Expires:":"· Galioja iki:","Expires:":"Galioja iki:","Trial — €0":"Bandomasis — €0","Trial — €1":"Bandomasis — €1","Basic — €7":"Bazinis — €7","1 Month — €7":"1 mėnuo — €7","3 Months — €15":"3 mėnesiai — €15","12 Months — €55":"12 mėnesių — €55","Complete — €55":"Pilnas — €55","Loading servers...":"Kraunami serveriai...","Loading devices...":"Kraunami įrenginiai...","Loading payments...":"Kraunami mokėjimai...","3 months":"3 mėnesiai","Choose plan":"Pasirinkti planą","Email":"El. paštas","Create account":"Sukurti paskyrą","Nordel wishlist":"Nordel laukiančiųjų sąrašas","Continue with Google":"Tęsti su Google","Continue with Apple":"Tęsti su Apple","Trial - 1 month":"Bandomasis - 1 mėnuo","Once for a new user":"Vieną kartą naujam vartotojui","By continuing, you agree to our":"Tęsdami sutinkate su mūsų","and":"ir","Terms of Use":"Naudojimo sąlygomis","Privacy Policy":"Privatumo politika","you@example.com":"jus@example.com","Alex":"Aleksas","Email address":"El. pašto adresas","Password":"Slaptažodis","Enter your email address":"Įveskite savo el. pašto adresą","Search for help articles":"Ieškoti pagalbos straipsnių","Display name":"Rodomas vardas","Current password":"Dabartinis slaptažodis","New password (min 8 chars)":"Naujas slaptažodis (min. 8 simb.)","Confirm new password":"Patvirtinkite naują slaptažodį","Support subject":"Pagalbos tema","How can we help?":"Kaip galime padėti?"}},"tr":{"oauthUnavailable":"Sağlayıcı geçici olarak kullanılamıyor. Lütfen E-posta veya Telefon ile giriş yapın.","oauthNetworkError":"OAuth başlatılırken ağ hatası. Lütfen E-posta veya Telefonu deneyin.","devNoticeTitle":"Geliştirmenin son aşamasındayız","devNoticeBody":"Hesabınız oluşturuldu! Tam sürüm hazır olduğunda e-posta ile bilgilendireceğiz. Android APK dosyasını şimdiden indirebilirsiniz.","downloadApkNow":"Android APK İndir","phoneTitleLogin":"Telefon numarasıyla giriş (SMS)","phoneTitleRegister":"Telefon numarasını doğrula (SMS)","phoneTitleLink":"Telefon numarası bağla","phonePlaceholder":"+90 532 123 4567","phoneSendCode":"SMS kodu gönder","phoneCodePlaceholder":"6 haneli kod","phoneVerifyBtn":"Doğrula","phoneVerifiedReady":"✓ Numara doğrulandı.","phoneLinkedOk":"✓ Numara hesaba bağlandı.","consentRequiredSocial":"Lütfen Kullanım Koşulları ve Gizlilik Politikasını kabul edin.","directSupportLabel":"Destek e-postası:","myTicketsHeading":"Destek Taleplerim","writeReplyPlaceholder":"Yanıt yazın...","sendReplyBtn":"Gönder","supportSenderAgent":"Destek","supportSenderYou":"Siz","exactMap":{"Overview & Profile":"Genel Bakış ve Profil","Subscription":"Abonelik","VPN & Servers":"VPN ve Sunucular","Devices":"Cihazlar","Security":"Güvenlik","Security & Support":"Güvenlik ve Destek","Contact Support":"Destekle İletişim","Sign Out":"Çıkış Yap","Trial":"Deneme","Basic":"Temel","3 Months":"3 Ay","Complete":"Tam (12 Ay)","Nordel Personal Account":"Nordel Kişisel Hesap","Luni Personal Account":"Luni Kişisel Hesap","N1X Personal Account":"N1X Kişisel Hesap","Kuni Personal Account":"Kuni Kişisel Hesap","· Expires:":"· Bitiş:","Expires:":"Bitiş:","Trial — €0":"Deneme — €0","Trial — €1":"Deneme — €1","Basic — €7":"Temel — €7","1 Month — €7":"1 Ay — €7","3 Months — €15":"3 Ay — €15","12 Months — €55":"12 Ay — €55","Complete — €55":"Tam — €55","Loading servers...":"Sunucular yükleniyor...","Loading devices...":"Cihazlar yükleniyor...","Loading payments...":"Ödemeler yükleniyor...","3 months":"3 ay","Choose plan":"Plan seç","Email":"E-posta","Create account":"Hesap oluştur","Nordel wishlist":"Nordel bekleme listesi","Continue with Google":"Google ile devam et","Continue with Apple":"Apple ile devam et","Trial - 1 month":"Deneme - 1 ay","Once for a new user":"Yeni kullanıcı için bir kez","By continuing, you agree to our":"Devam ederek şunları kabul etmiş olursunuz:","and":"ve","Terms of Use":"Kullanım Koşulları","Privacy Policy":"Gizlilik Politikası","you@example.com":"siz@example.com","Alex":"Ali","Email address":"E-posta adresi","Password":"Şifre","Enter your email address":"E-posta adresinizi girin","Search for help articles":"Yardım makalelerinde ara","Display name":"Görünen ad","Current password":"Mevcut şifre","New password (min 8 chars)":"Yeni şifre (en az 8 karakter)","Confirm new password":"Yeni şifreyi onayla","Support subject":"Destek konusu","How can we help?":"Nasıl yardımcı olabiliriz?"}},"ro":{"oauthUnavailable":"Furnizorul este temporar indisponibil. Vă rugăm să vă autentificați prin Email sau Telefon.","oauthNetworkError":"Eroare de rețea la pornirea OAuth. Încercați cu Email sau Telefon.","devNoticeTitle":"Suntem în etapa finală de dezvoltare","devNoticeBody":"Contul dvs. este activ! Vă vom anunța prin e-mail imediat ce lansarea este completă. Puteți descărca deja aplicația Android APK mai jos.","downloadApkNow":"Descarcă Android APK","phoneTitleLogin":"Autentificare cu telefon (SMS)","phoneTitleRegister":"Verificare număr de telefon (SMS)","phoneTitleLink":"Asociază numărul de telefon","phonePlaceholder":"+40 712 345 678","phoneSendCode":"Trimite cod SMS","phoneCodePlaceholder":"Cod din 6 cifre","phoneVerifyBtn":"Verifică","phoneVerifiedReady":"✓ Număr verificat.","phoneLinkedOk":"✓ Număr asociat.","consentRequiredSocial":"Vă rugăm să acceptați Termenii și Politica de confidențialitate.","directSupportLabel":"E-mail asistență:","myTicketsHeading":"Tichetele mele","writeReplyPlaceholder":"Scrieți un răspuns...","sendReplyBtn":"Trimite","supportSenderAgent":"Asistență","supportSenderYou":"Dvs.","exactMap":{"Overview & Profile":"Profil și prezentare","Subscription":"Abonament","VPN & Servers":"VPN și servere","Devices":"Dispozitive","Security":"Securitate","Security & Support":"Securitate și asistență","Contact Support":"Contactează asistența","Sign Out":"Deconectare","Trial":"Perioadă de probă","Basic":"De bază","3 Months":"3 luni","Complete":"Complet (12 luni)","Nordel Personal Account":"Cont personal Nordel","Luni Personal Account":"Cont personal Luni","N1X Personal Account":"Cont personal N1X","Kuni Personal Account":"Cont personal Kuni","· Expires:":"· Expiră:","Expires:":"Expiră:","Trial — €0":"Probă — €0","Trial — €1":"Probă — €1","Basic — €7":"De bază — €7","1 Month — €7":"1 lună — €7","3 Months — €15":"3 luni — €15","12 Months — €55":"12 luni — €55","Complete — €55":"Complet — €55","Loading servers...":"Se încarcă serverele...","Loading devices...":"Se încarcă dispozitivele...","Loading payments...":"Se încarcă plățile...","3 months":"3 luni","Choose plan":"Alege planul","Email":"Email","Create account":"Creează cont","Nordel wishlist":"Lista de așteptare Nordel","Continue with Google":"Continuă cu Google","Continue with Apple":"Continuă cu Apple","Trial - 1 month":"Probă - 1 lună","Once for a new user":"O singură dată pentru un utilizator nou","By continuing, you agree to our":"Continuând, sunteți de acord cu","and":"și","Terms of Use":"Termenii de utilizare","Privacy Policy":"Politica de confidențialitate","you@example.com":"tu@example.com","Alex":"Alex","Email address":"Adresă de email","Password":"Parolă","Enter your email address":"Introduceți adresa de email","Search for help articles":"Caută articole de ajutor","Display name":"Nume afișat","Current password":"Parola curentă","New password (min 8 chars)":"Parolă nouă (min. 8 caractere)","Confirm new password":"Confirmă parola nouă","Support subject":"Subiect suport","How can we help?":"Cu ce vă putem ajuta?"}},"sk":{"oauthUnavailable":"Poskytovateľ je dočasne nedostupný. Prihláste sa e-mailom alebo telefónom.","oauthNetworkError":"Chyba siete pri spúšťaní OAuth. Skúste e-mail alebo telefón.","devNoticeTitle":"Sme v záverečnej fáze vývoja","devNoticeBody":"Váš účet je aktívny! O plnom spustení vás budeme informovať e-mailom. Android APK si môžete stiahnuť už teraz nižšie.","downloadApkNow":"Stiahnuť Android APK","phoneTitleLogin":"Prihlásiť sa telefónom (SMS)","phoneTitleRegister":"Overiť telefónne číslo (SMS)","phoneTitleLink":"Prepojiť telefónne číslo","phonePlaceholder":"+421 900 123 456","phoneSendCode":"Odoslať SMS kód","phoneCodePlaceholder":"6-miestny kód","phoneVerifyBtn":"Overiť","phoneVerifiedReady":"✓ Číslo overené.","phoneLinkedOk":"✓ Číslo prepojené.","consentRequiredSocial":"Prosím, súhlaste s Podmienkami používania a Zásadami ochrany súkromia.","directSupportLabel":"E-mail podpory:","myTicketsHeading":"Moje požiadavky na podporu","writeReplyPlaceholder":"Napísať odpoveď...","sendReplyBtn":"Odoslať","supportSenderAgent":"Podpora","supportSenderYou":"Vy","exactMap":{"Overview & Profile":"Prehľad a profil","Subscription":"Predplatné","VPN & Servers":"VPN a servery","Devices":"Zariadenia","Security":"Zabezpečenie","Security & Support":"Zabezpečenie a podpora","Contact Support":"Kontaktovať podporu","Sign Out":"Odhlásiť sa","Trial":"Skúšobný","Basic":"Základný","3 Months":"3 mesiace","Complete":"Kompletný (12 mes.)","Nordel Personal Account":"Osobný účet Nordel","Luni Personal Account":"Osobný účet Luni","N1X Personal Account":"Osobný účet N1X","Kuni Personal Account":"Osobný účet Kuni","· Expires:":"· Vyprší:","Expires:":"Vyprší:","Trial — €0":"Skúšobný — €0","Trial — €1":"Skúšobný — €1","Basic — €7":"Základný — €7","1 Month — €7":"1 mesiac — €7","3 Months — €15":"3 mesiace — €15","12 Months — €55":"12 mesiacov — €55","Complete — €55":"Kompletný — €55","Loading servers...":"Načítavajú sa servery...","Loading devices...":"Načítavajú sa zariadenia...","Loading payments...":"Načítavajú sa platby...","3 months":"3 mesiace","Choose plan":"Vybrať plán","Email":"E-mail","Create account":"Vytvoriť účet","Nordel wishlist":"Zoznam želaní Nordel","Continue with Google":"Pokračovať cez Google","Continue with Apple":"Pokračovať cez Apple","Trial - 1 month":"Skúšobný - 1 mesiac","Once for a new user":"Raz pre nového používateľa","By continuing, you agree to our":"Pokračovaním súhlasíte s našimi","and":"a","Terms of Use":"Podmienkami používania","Privacy Policy":"Zásadami ochrany súkromia","you@example.com":"vy@example.com","Alex":"Alex","Email address":"E-mailová adresa","Password":"Heslo","Enter your email address":"Zadajte svoju e-mailovú adresu","Search for help articles":"Hľadať články pomoci","Display name":"Zobrazované meno","Current password":"Súčasné heslo","New password (min 8 chars)":"Nové heslo (min. 8 znakov)","Confirm new password":"Potvrďte nové heslo","Support subject":"Predmet podpory","How can we help?":"Ako vám môžeme pomôcť?"}},"hr":{"oauthUnavailable":"Pružatelj je privremeno nedostupan. Prijavite se e-poštom ili telefonom.","oauthNetworkError":"Mrežna pogreška pri pokretanju OAuth-a. Pokušajte e-poštom ili telefonom.","devNoticeTitle":"U završnoj smo fazi razvoja","devNoticeBody":"Vaš račun je aktivan! Obavijestit ćemo vas e-poštom čim usluga bude potpuno spremna. Android APK možete preuzeti niže.","downloadApkNow":"Preuzmi Android APK","phoneTitleLogin":"Prijava brojem telefona (SMS)","phoneTitleRegister":"Potvrdi broj telefona (SMS)","phoneTitleLink":"Poveži broj telefona","phonePlaceholder":"+385 91 234 5678","phoneSendCode":"Pošalji SMS kod","phoneCodePlaceholder":"6-znamenkasti kod","phoneVerifyBtn":"Potvrdi","phoneVerifiedReady":"✓ Broj potvrđen.","phoneLinkedOk":"✓ Broj povezan.","consentRequiredSocial":"Prihvatite Uvjete korištenja i Pravila privatnosti.","directSupportLabel":"E-pošta podrške:","myTicketsHeading":"Moji zahtjevi podršci","writeReplyPlaceholder":"Napišite odgovor...","sendReplyBtn":"Pošalji","supportSenderAgent":"Podrška","supportSenderYou":"Vi","exactMap":{"Overview & Profile":"Pregled i profil","Subscription":"Pretplata","VPN & Servers":"VPN i poslužitelji","Devices":"Uređaji","Security":"Sigurnost","Security & Support":"Sigurnost i podrška","Contact Support":"Kontaktiraj podršku","Sign Out":"Odjava","Trial":"Probni","Basic":"Osnovni","3 Months":"3 mjeseca","Complete":"Potpuni (12 mj.)","Nordel Personal Account":"Nordel osobni račun","Luni Personal Account":"Luni osobni račun","N1X Personal Account":"N1X osobni račun","Kuni Personal Account":"Kuni osobni račun","· Expires:":"· Istječe:","Expires:":"Istječe:","Trial — €0":"Probni — €0","Trial — €1":"Probni — €1","Basic — €7":"Osnovni — €7","1 Month — €7":"1 mjesec — €7","3 Months — €15":"3 mjeseca — €15","12 Months — €55":"12 mjeseci — €55","Complete — €55":"Potpuni — €55","Loading servers...":"Učitavanje poslužitelja...","Loading devices...":"Učitavanje uređaja...","Loading payments...":"Učitavanje plaćanja...","3 months":"3 mjeseca","Choose plan":"Odaberi paket","Email":"E-pošta","Create account":"Stvori račun","Nordel wishlist":"Nordel lista želja","Continue with Google":"Nastavi s Googleom","Continue with Apple":"Nastavi s Appleom","Trial - 1 month":"Probni - 1 mjesec","Once for a new user":"Jednom za novog korisnika","By continuing, you agree to our":"Nastavkom prihvaćate naše","and":"i","Terms of Use":"Uvjete korištenja","Privacy Policy":"Politiku privatnosti","you@example.com":"vi@example.com","Alex":"Aleks","Email address":"Adresa e-pošte","Password":"Lozinka","Enter your email address":"Unesite svoju adresu e-pošte","Search for help articles":"Pretraži članke pomoći","Display name":"Ime za prikaz","Current password":"Trenutna lozinka","New password (min 8 chars)":"Nova lozinka (min. 8 znakova)","Confirm new password":"Potvrdite novu lozinku","Support subject":"Predmet podrške","How can we help?":"Kako vam možemo pomoći?"}},"sr":{"oauthUnavailable":"Провајдер је привремено недоступан. Пријавите се имејлом или телефоном.","oauthNetworkError":"Мрежна грешка при покретању OAuth-а. Покушајте имејлом или телефоном.","devNoticeTitle":"У завршној смо фази развоја","devNoticeBody":"Ваш налог је активан! Обавестићемо вас путем е-поште чим услуга буде потпуно спремна. Већ сада можете преузети Android APK испод.","downloadApkNow":"Преузми Android APK","phoneTitleLogin":"Пријава бројем телефона (SMS)","phoneTitleRegister":"Потврди број телефона (SMS)","phoneTitleLink":"Повежи број телефона","phonePlaceholder":"+381 60 123 4567","phoneSendCode":"Пошаљи SMS код","phoneCodePlaceholder":"6-цифрени код","phoneVerifyBtn":"Потврди","phoneVerifiedReady":"✓ Број је потврђен.","phoneLinkedOk":"✓ Број је повезан.","consentRequiredSocial":"Прихватите Услове коришћења и Политику приватности.","directSupportLabel":"Е-пошта подршке:","myTicketsHeading":"Моји захтеви подршци","writeReplyPlaceholder":"Напишите одговор...","sendReplyBtn":"Пошаљи","supportSenderAgent":"Подршка","supportSenderYou":"Ви","exactMap":{"Overview & Profile":"Преглед и профил","Subscription":"Претплата","VPN & Servers":"VPN и сервери","Devices":"Уређаји","Security":"Безбедност","Security & Support":"Безбедност и подршка","Contact Support":"Контактирај подршку","Sign Out":"Одјави се","Trial":"Пробни","Basic":"Основни","3 Months":"3 месеца","Complete":"Комплетни (12 мес.)","Nordel Personal Account":"Nordel лични налог","Luni Personal Account":"Luni лични налог","N1X Personal Account":"N1X лични налог","Kuni Personal Account":"Kuni лични налог","· Expires:":"· Истиче:","Expires:":"Истиче:","Trial — €0":"Пробни — €0","Trial — €1":"Пробни — €1","Basic — €7":"Основни — €7","1 Month — €7":"1 месец — €7","3 Months — €15":"3 месеца — €15","12 Months — €55":"12 месеци — €55","Complete — €55":"Потпуни — €55","Loading servers...":"Учитавање сервера...","Loading devices...":"Учитавање уређаја...","Loading payments...":"Учитавање плаћања...","3 months":"3 месеца","Choose plan":"Изабери пакет","Email":"Имејл","Create account":"Направи налог","Nordel wishlist":"Nordel листа жеља","Continue with Google":"Настави са Google-ом","Continue with Apple":"Настави са Apple-ом","Trial - 1 month":"Пробни - 1 месец","Once for a new user":"Једном за новог корисника","By continuing, you agree to our":"Наставком прихватате наше","and":"и","Terms of Use":"Услове коришћења","Privacy Policy":"Политику приватности","you@example.com":"vi@example.com","Alex":"Алекс","Email address":"Адреса е-поште","Password":"Лозинка","Enter your email address":"Унесите адресу е-поште","Search for help articles":"Претражи чланке помоћи","Display name":"Име за приказ","Current password":"Тренутна лозинка","New password (min 8 chars)":"Нова лозинка (мин. 8 знакова)","Confirm new password":"Потврдите нову лозинку","Support subject":"Тема подршке","How can we help?":"Како можемо да помогнемо?"}},"bg":{"oauthUnavailable":"Доставчикът е временно недостъпен. Влезте с имейл или телефон.","oauthNetworkError":"Мрежова грешка при стартиране на OAuth. Опитайте с имейл или телефон.","devNoticeTitle":"Намираме се в заключителния етап на разработката","devNoticeBody":"Вашият профил е активен! Ще ви уведомим по имейл веднага щом услугата стартира напълно. Вече можете да изтеглите Android APK по-долу.","downloadApkNow":"Изтегли Android APK","phoneTitleLogin":"Вход с телефонен номер (SMS)","phoneTitleRegister":"Потвърди телефонен номер (SMS)","phoneTitleLink":"Свържи телефонен номер","phonePlaceholder":"+359 88 123 4567","phoneSendCode":"Изпрати SMS код","phoneCodePlaceholder":"6-цифрен код","phoneVerifyBtn":"Потвърди","phoneVerifiedReady":"✓ Номерът е потвърден.","phoneLinkedOk":"✓ Номерът е свързан.","consentRequiredSocial":"Моля, приемете Условията за ползване и Политиката за поверителност.","directSupportLabel":"Имейл за поддръжка:","myTicketsHeading":"Моите запитвания","writeReplyPlaceholder":"Напишете отговор...","sendReplyBtn":"Изпрати","supportSenderAgent":"Поддръжка","supportSenderYou":"Вие","exactMap":{"Overview & Profile":"Преглед и профил","Subscription":"Абонамент","VPN & Servers":"VPN и сървъри","Devices":"Устройства","Security":"Сигурност","Security & Support":"Сигурност и поддръжка","Contact Support":"Свържи се с поддръжката","Sign Out":"Изход","Trial":"Пробен","Basic":"Базов","3 Months":"3 месеца","Complete":"Пълен (12 мес.)","Nordel Personal Account":"Личен профил Nordel","Luni Personal Account":"Личен профил Luni","N1X Personal Account":"Личен профил N1X","Kuni Personal Account":"Личен профил Kuni","· Expires:":"· Изтича на:","Expires:":"Изтича на:","Trial — €0":"Пробен — €0","Trial — €1":"Пробен — €1","Basic — €7":"Базов — €7","1 Month — €7":"1 месец — €7","3 Months — €15":"3 месеца — €15","12 Months — €55":"12 месеца — €55","Complete — €55":"Пълен — €55","Loading servers...":"Зареждане на сървъри...","Loading devices...":"Зареждане на устройства...","Loading payments...":"Зареждане на плащания...","3 months":"3 месеца","Choose plan":"Изберете план","Email":"Имейл","Create account":"Създаване на акаунт","Nordel wishlist":"Списък на желанията Nordel","Continue with Google":"Продължете с Google","Continue with Apple":"Продължете с Apple","Trial - 1 month":"Пробен - 1 месец","Once for a new user":"Еднократно за нов потребител","By continuing, you agree to our":"Продължавайки, вие се съгласявате с нашите","and":"и","Terms of Use":"Условия за ползване","Privacy Policy":"Политика за поверителност","you@example.com":"vie@example.com","Alex":"Алекс","Email address":"Имейл адрес","Password":"Парола","Enter your email address":"Въведете вашия имейл адрес","Search for help articles":"Търсене в помощни статии","Display name":"Показвано име","Current password":"Текуща парола","New password (min 8 chars)":"Нова парола (мин. 8 знака)","Confirm new password":"Потвърдете новата парола","Support subject":"Тема на запитването","How can we help?":"Как можем да помогнем?"}},"hu":{"oauthUnavailable":"A szolgáltató átmenetileg nem érhető el. Kérjük, lépjen be e-mailben vagy telefonon.","oauthNetworkError":"Hálózati hiba az OAuth indításakor. Próbálja e-mailben vagy telefonon.","devNoticeTitle":"A fejlesztés utolsó szakaszában járunk","devNoticeBody":"Fiókja aktív! E-mailben értesítjük, amint a teljes szolgáltatás elindul. Az Android APK már most letölthető alább.","downloadApkNow":"Android APK letöltése","phoneTitleLogin":"Bejelentkezés telefonszámmal (SMS)","phoneTitleRegister":"Telefonszám megerősítése (SMS)","phoneTitleLink":"Telefonszám összekapcsolása","phonePlaceholder":"+36 20 123 4567","phoneSendCode":"SMS-kód küldése","phoneCodePlaceholder":"6 jegyű kód","phoneVerifyBtn":"Megerősítés","phoneVerifiedReady":"✓ Telefonszám megerősítve.","phoneLinkedOk":"✓ Telefonszám hozzárendelve.","consentRequiredSocial":"Kérjük, fogadja el a Felhasználási feltételeket és az Adatvédelmi irányelveket.","directSupportLabel":"Támogatási e-mail:","myTicketsHeading":"Támogatási jegyeim","writeReplyPlaceholder":"Írjon választ...","sendReplyBtn":"Küldés","supportSenderAgent":"Támogatás","supportSenderYou":"Ön","exactMap":{"Overview & Profile":"Áttekintés és profil","Subscription":"Előfizetés","VPN & Servers":"VPN és szerverek","Devices":"Eszközök","Security":"Biztonság","Security & Support":"Biztonság és támogatás","Contact Support":"Kapcsolatfelvétel","Sign Out":"Kijelentkezés","Trial":"Próba","Basic":"Alap","3 Months":"3 hónap","Complete":"Teljes (12 hó)","Nordel Personal Account":"Nordel személyes fiók","Luni Personal Account":"Luni személyes fiók","N1X Personal Account":"N1X személyes fiók","Kuni Personal Account":"Kuni személyes fiók","· Expires:":"· Lejár:","Expires:":"Lejár:","Trial — €0":"Próba — €0","Trial — €1":"Próba — €1","Basic — €7":"Alap — €7","1 Month — €7":"1 hónap — €7","3 Months — €15":"3 hónap — €15","12 Months — €55":"12 hónap — €55","Complete — €55":"Teljes — €55","Loading servers...":"Szerverek betöltése...","Loading devices...":"Eszközök betöltése...","Loading payments...":"Fizetések betöltése...","3 months":"3 hónap","Choose plan":"Csomag választása","Email":"E-mail","Create account":"Fiók létrehozása","Nordel wishlist":"Nordel várólista","Continue with Google":"Folytatás Google-lal","Continue with Apple":"Folytatás Apple-lel","Trial - 1 month":"Próba - 1 hónap","Once for a new user":"Egyszer új felhasználónak","By continuing, you agree to our":"A folytatással elfogadja","and":"és","Terms of Use":"Felhasználási feltételeinket","Privacy Policy":"Adatvédelmi irányelveinket","you@example.com":"on@example.com","Alex":"Alex","Email address":"E-mail-cím","Password":"Jelszó","Enter your email address":"Adja meg az e-mail-címét","Search for help articles":"Keresés a súgócikkek között","Display name":"Megjelenített név","Current password":"Jelenlegi jelszó","New password (min 8 chars)":"Új jelszó (min. 8 karakter)","Confirm new password":"Új jelszó megerősítése","Support subject":"Támogatási tárgy","How can we help?":"Miben segíthetünk?"}}};

  var currentPlans = null;
  var currentSiteConfig = {
    launch_mode: "prelaunch_register",
    checkout_enabled: false,
    auth_providers: { google: false, apple: false, phone: true }
  };

  function getLang() {
    var raw = "";
    try {
      raw = window.localStorage.getItem(LANG_STORAGE_KEY) || (document.documentElement && document.documentElement.lang) || "en";
    } catch (_) {
      raw = (document.documentElement && document.documentElement.lang) || "en";
    }
    var code = String(raw || "en").slice(0, 2).toLowerCase();
    return SUPPORTED_13.indexOf(code) !== -1 ? code : "en";
  }

  function getDict() {
    var l = getLang();
    return DICT_13[l] || DICT_13.en;
  }

  function getPortalToken() {
    try { return window.localStorage.getItem(STORAGE_PREFIX + ":token"); } catch (_) { return null; }
  }

  // TG-009: Deduplicated GA4 Funnel Analytics Helper
  function trackGaEvent(eventName, params, dedupeKey) {
    try {
      if (dedupeKey) {
        var seenKey = STORAGE_PREFIX + ":ga_dedupe:" + dedupeKey;
        if (window.localStorage.getItem(seenKey)) return;
        window.localStorage.setItem(seenKey, String(Date.now()));
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, Object.assign({ brand: BRAND }, params || {}));
      } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push(Object.assign({ event: eventName, brand: BRAND }, params || {}));
      }
    } catch (_) {}
  }

  // Flush any pending post-OAuth GA4 sign_up / login event
  (function flushPendingOAuthAnalytics() {
    try {
      var pending = window.sessionStorage.getItem(BRAND + ":pending_ga_auth");
      if (pending) {
        window.sessionStorage.removeItem(BRAND + ":pending_ga_auth");
        var tok = getPortalToken() || "";
        trackGaEvent(pending, { method: "oauth" }, pending === "sign_up" ? ("signup_" + tok.slice(-16)) : null);
      }
    } catch (_) {}
  })();

  // Record explicit user language choice whenever user clicks language picker (TG-005)
  document.addEventListener("click", function (ev) {
    var opt = ev.target && ev.target.closest && ev.target.closest(".locale-picker-option");
    if (opt) {
      try { window.localStorage.setItem(USER_LANG_CHOSEN_KEY, "1"); } catch (_) {}
    }
  }, true);
  document.addEventListener("change", function (ev) {
    if (ev.target && ev.target.matches && ev.target.matches("[data-language-select]") && ev.isTrusted) {
      try { window.localStorage.setItem(USER_LANG_CHOSEN_KEY, "1"); } catch (_) {}
    }
  }, true);

  function applySuggestedGeoLocale(suggested) {
    if (!suggested || SUPPORTED_13.indexOf(suggested) === -1) return;
    try {
      if (window.localStorage.getItem(USER_LANG_CHOSEN_KEY) === "1") return;
      var current = getLang();
      if (current === suggested) return;
      window.localStorage.setItem(LANG_STORAGE_KEY, suggested);
      document.documentElement.lang = suggested;
      var selects = document.querySelectorAll("[data-language-select]");
      selects.forEach(function (sel) {
        sel.value = suggested;
        sel.dispatchEvent(new window.Event("change", { bubbles: true }));
      });
    } catch (_) {}
  }

  function getOrCreateHardwareId() {
    try {
      var existing = window.localStorage.getItem(HW_KEY);
      if (existing && existing.length >= 12) return existing;
      var generated = "web_" + BRAND + "_" + (window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID().replace(/-/g, "") : (Date.now().toString(36) + Math.random().toString(36).slice(2, 14)));
      window.localStorage.setItem(HW_KEY, generated);
      return generated;
    } catch (_) {
      return "web_" + BRAND + "_ephemeral";
    }
  }
  var hardwareId = getOrCreateHardwareId();

  function getSavedAutoPromo() {
    try {
      var raw = JSON.parse(window.localStorage.getItem(AUTO_PROMO_KEY) || "null");
      if (raw && raw.code && (!raw.expiresAt || raw.expiresAt > Date.now())) return raw;
    } catch (_) {}
    return null;
  }

  // Capture referral, promo, and attribution_context
  (function captureReferralAndAttribution() {
    try {
      var url = new URL(window.location.href);
      var ref = url.searchParams.get("ref") || url.searchParams.get("referral");
      if (ref && /^[A-Za-z0-9_-]{2,64}$/.test(ref.trim())) {
        window.localStorage.setItem(REF_KEY, ref.trim().toLowerCase());
      }
      var directPromo = url.searchParams.get("promo") || url.searchParams.get("coupon");
      if (directPromo && /^[A-Za-z0-9_-]{2,64}$/.test(directPromo.trim())) {
        window.localStorage.setItem(AUTO_PROMO_KEY, JSON.stringify({
          code: directPromo.trim().toUpperCase(),
          expiresAt: Date.now() + 30 * 86400 * 1000
        }));
      }
    } catch (_) {}
  })();

  // Intercept same-origin fetch for /register, /login, /checkout to attach hardware_id, phone_verification_token & GA4 events
  var origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (origFetch) {
    window.fetch = function (input, init) {
      var urlStr = typeof input === "string" ? input : (input && input.url ? input.url : "");
      try {
        // Block any accidental legacy AI chat call (TG-012 / A5)
        if (urlStr.indexOf("/_disabled/legacy-chat") !== -1) {
          return Promise.resolve(new Response(JSON.stringify({ disabled: true }), { status: 200 }));
        }
        if (init && init.method && String(init.method).toUpperCase() === "POST" && typeof init.body === "string") {
          if (urlStr.indexOf("/api/v1/portal/auth/register") !== -1 || urlStr.indexOf("/api/v1/portal/checkout") !== -1) {
            var parsed = JSON.parse(init.body);
            if (parsed && typeof parsed === "object") {
              if (!parsed.hardware_id) parsed.hardware_id = hardwareId;
              if (!parsed.hardwareId) parsed.hardwareId = hardwareId;
              var savedRef = window.localStorage.getItem(REF_KEY);
              if (savedRef && !parsed.ref_code) {
                parsed.ref_code = savedRef;
                parsed.referral_code = savedRef;
              }
              if (urlStr.indexOf("/api/v1/portal/auth/register") !== -1) {
                var pvt = window.sessionStorage.getItem(PHONE_VERIF_TOKEN_KEY);
                if (pvt && !parsed.phone_verification_token) {
                  parsed.phone_verification_token = pvt;
                }
                trackGaEvent("sign_up_start", { method: parsed.phone_verification_token ? "phone" : "email" });
              }
              if (urlStr.indexOf("/api/v1/portal/checkout") !== -1) {
                var savedPromo = getSavedAutoPromo();
                if (savedPromo && savedPromo.code && !parsed.promo_code && !parsed.promo_redemption_id) {
                  parsed.promo_code = savedPromo.code;
                }
                trackGaEvent("begin_checkout", { plan_code: parsed.plan_code || parsed.tariffId || "plan", currency: "EUR" });
              }
              init = Object.assign({}, init, { body: JSON.stringify(parsed) });
            }
          } else if (urlStr.indexOf("/api/v1/portal/auth/login") !== -1) {
            trackGaEvent("login", { method: "email" });
          }
        }
      } catch (_) {}

      try {
        if (urlStr.indexOf("/api/v1/portal/") !== -1) {
          var nextHeaders = new Headers((init && init.headers) || {});
          if (!nextHeaders.has("X-VPNS-Locale")) nextHeaders.set("X-VPNS-Locale", getLang());
          init = Object.assign({}, init || {}, { headers: nextHeaders });
        }
      } catch (_) {}

      return origFetch(input, init).then(function (resp) {
        try {
          if (resp.ok && urlStr.indexOf("/api/v1/portal/auth/register") !== -1) {
            window.sessionStorage.removeItem(PHONE_VERIF_TOKEN_KEY);
            resp.clone().json().then(function (d) {
              var uid = (d && d.client && (d.client.id || d.client.email)) || Date.now();
              trackGaEvent("sign_up", { method: "email" }, "signup_" + uid);
            }).catch(function () {});
          }
          if (resp.ok && urlStr.indexOf("/api/v1/portal/checkout") !== -1) {
            resp.clone().json().then(function (d) {
              var pay = d && d.payment;
              if (pay && pay.id && (pay.status === "paid" || pay.status === "succeeded" || pay.status === "completed")) {
                trackGaEvent("purchase", {
                  transaction_id: String(pay.id),
                  value: Number(pay.final_amount_minor || 0) / 100,
                  currency: pay.currency || "EUR"
                }, "purchase_" + pay.id);
              }
            }).catch(function () {});
          }
        } catch (_) {}
        return resp;
      });
    };
  }

  // TG-001: Base64URL + PKCE S256 Challenge Generator for Tab-Bound OAuth
  function toBase64Url(bytes) {
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return window.btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function generateVerifierAndChallenge() {
    var arr = new Uint8Array(32);
    window.crypto.getRandomValues(arr);
    var verifier = toBase64Url(arr);
    return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)).then(function (hashBuf) {
      return {
        verifier: verifier,
        challenge: toBase64Url(new Uint8Array(hashBuf))
      };
    });
  }

  function showPortalAuthMessage(msg, isError) {
    var statusEl = document.querySelector("[data-portal-status]");
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.textContent = msg;
    statusEl.style.borderColor = isError ? "#dc2626" : ACCENT;
  }

  // TG-001: Wire Google & Apple Social Auth Buttons + Phone SMS OTP UI
  function wireSocialAndPhoneAuth() {
    var isRegisterPage = /create-account/i.test(window.location.pathname) || Boolean(document.querySelector("[data-portal-register]"));
    var isLoginPage = /login/i.test(window.location.pathname) || Boolean(document.querySelector("[data-portal-login]"));

    // Display any oauth_error query message cleanly
    try {
      var qp = new URLSearchParams(window.location.search || "");
      var oauthErr = qp.get("oauth_error");
      if (oauthErr && oauthErr !== "oauth_cancelled") {
        showPortalAuthMessage(
          oauthErr === "consent_required"
            ? getDict().consentRequiredSocial
            : ("OAuth: " + oauthErr.replace(/_/g, " ")),
          true
        );
      }
    } catch (_) {}

    document.querySelectorAll("[data-social-provider]").forEach(function (btn) {
      if (btn.getAttribute("data-vpns-oauth-bound") === "1") return;
      btn.setAttribute("data-vpns-oauth-bound", "1");
      btn.removeAttribute("disabled");

      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        var provider = btn.getAttribute("data-social-provider");
        if (provider !== "google" && provider !== "apple") return;

        var intent = isRegisterPage ? "register" : "login";
        var consentBox = document.querySelector('input[name="accept_terms"], input[type="checkbox"][required]');
        if (isRegisterPage && consentBox && !consentBox.checked) {
          showPortalAuthMessage(getDict().consentRequiredSocial, true);
          consentBox.focus();
          return;
        }

        btn.disabled = true;
        trackGaEvent(isRegisterPage ? "sign_up_start" : "login", { method: provider });

        generateVerifierAndChallenge()
          .then(function (pkce) {
            try {
              window.sessionStorage.setItem(BRAND + ":oauth_verifier", pkce.verifier);
              window.sessionStorage.setItem(BRAND + ":oauth_return", isRegisterPage ? "./create-account.html" : "./login.html");
              window.sessionStorage.setItem(BRAND + ":oauth_intent", intent);
            } catch (_) {}

            return origFetch("/api/v1/portal/auth/oauth/" + encodeURIComponent(provider) + "/start", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "X-Brand-Slug": BRAND
              },
              body: JSON.stringify({
                intent: intent,
                language: getLang(),
                browser_challenge: pkce.challenge,
                consent_accepted: isRegisterPage ? true : Boolean(consentBox && consentBox.checked),
                privacy_version: "2026-12",
                terms_version: "2026-12"
              })
            });
          })
          .then(function (r) {
            return r.json().then(function (b) { return { ok: r.ok, body: b }; });
          })
          .then(function (res) {
            btn.disabled = false;
            if (res.ok && res.body && res.body.authorization_url) {
              window.location.assign(res.body.authorization_url);
              return;
            }
            var errMsg = (res.body && ((res.body.error && res.body.error.message) || res.body.message || res.body.code)) || getDict().oauthUnavailable;
            showPortalAuthMessage(errMsg, true);
          })
          .catch(function () {
            btn.disabled = false;
            showPortalAuthMessage(getDict().oauthNetworkError, true);
          });
      });
    });

    // Inject Phone SMS OTP block on login.html, create-account.html, and account.html (#panel-security)
    var socialSec = document.querySelector(".social-auth");
    var secPanel = document.getElementById("panel-security");
    var mountTarget = socialSec || (secPanel && getPortalToken() ? secPanel : null);
    if (!mountTarget || document.querySelector("[data-vpns-phone-auth]")) return;

    var intentMode = socialSec ? (isRegisterPage ? "register" : (isLoginPage ? "login" : "login")) : "link";
    var d = getDict();
    var phoneBox = document.createElement("div");
    phoneBox.className = "vpns-phone-auth";
    phoneBox.setAttribute("data-vpns-phone-auth", intentMode);

    var titleEl = document.createElement("strong");
    titleEl.setAttribute("data-vpns-phone-title", "true");
    titleEl.style.fontSize = "0.9rem";
    titleEl.textContent = intentMode === "login" ? d.phoneTitleLogin : (intentMode === "register" ? d.phoneTitleRegister : d.phoneTitleLink);
    phoneBox.appendChild(titleEl);

    var step1 = document.createElement("div");
    step1.className = "vpns-phone-auth__row";
    var phoneInput = document.createElement("input");
    phoneInput.type = "tel";
    phoneInput.autocomplete = "tel";
    phoneInput.placeholder = d.phonePlaceholder;
    var sendBtn = document.createElement("button");
    sendBtn.type = "button";
    sendBtn.textContent = d.phoneSendCode;
    step1.appendChild(phoneInput);
    step1.appendChild(sendBtn);
    phoneBox.appendChild(step1);

    var step2 = document.createElement("div");
    step2.className = "vpns-phone-auth__row";
    step2.hidden = true;
    var codeInput = document.createElement("input");
    codeInput.type = "text";
    codeInput.inputMode = "numeric";
    codeInput.maxLength = 6;
    codeInput.placeholder = d.phoneCodePlaceholder;
    var verifyBtn = document.createElement("button");
    verifyBtn.type = "button";
    verifyBtn.textContent = d.phoneVerifyBtn;
    step2.appendChild(codeInput);
    step2.appendChild(verifyBtn);
    phoneBox.appendChild(step2);

    var statusNote = document.createElement("div");
    statusNote.style.fontSize = "0.83rem";
    statusNote.hidden = true;
    phoneBox.appendChild(statusNote);

    var activeChallengeId = null;

    sendBtn.addEventListener("click", function () {
      var val = phoneInput.value.trim();
      if (val.length < 7 || !origFetch) return;
      sendBtn.disabled = true;
      var headers = { "Content-Type": "application/json", "Accept": "application/json", "X-Brand-Slug": BRAND };
      var tok = getPortalToken();
      if (intentMode === "link" && tok) headers.Authorization = "Bearer " + tok;

      origFetch("/api/v1/portal/auth/phone/challenge", {
        method: "POST",
        headers: headers,
        body: JSON.stringify({ phone: val, intent: intentMode, locale: getLang() })
      })
        .then(function (r) { return r.json().then(function (b) { return { ok: r.ok, body: b }; }); })
        .then(function (res) {
          sendBtn.disabled = false;
          if (res.ok && res.body && res.body.challenge_id) {
            activeChallengeId = res.body.challenge_id;
            step2.hidden = false;
            codeInput.focus();
            statusNote.hidden = true;
          } else {
            statusNote.hidden = false;
            statusNote.textContent = (res.body && ((res.body.error && res.body.error.message) || res.body.message)) || "SMS request failed.";
          }
        })
        .catch(function () {
          sendBtn.disabled = false;
        });
    });

    verifyBtn.addEventListener("click", function () {
      var codeVal = codeInput.value.trim();
      if (!activeChallengeId || codeVal.length < 4 || !origFetch) return;
      verifyBtn.disabled = true;
      var headers = { "Content-Type": "application/json", "Accept": "application/json", "X-Brand-Slug": BRAND };
      var tok = getPortalToken();
      if (intentMode === "link" && tok) headers.Authorization = "Bearer " + tok;

      origFetch("/api/v1/portal/auth/phone/verify", {
        method: "POST",
        headers: headers,
        body: JSON.stringify({ challenge_id: activeChallengeId, code: codeVal })
      })
        .then(function (r) { return r.json().then(function (b) { return { ok: r.ok, body: b }; }); })
        .then(function (res) {
          verifyBtn.disabled = false;
          if (!res.ok || !res.body) {
            statusNote.hidden = false;
            statusNote.textContent = (res.body && ((res.body.error && res.body.error.message) || res.body.message)) || "Invalid code.";
            return;
          }
          if (res.body.token) {
            try { window.localStorage.setItem(STORAGE_PREFIX + ":token", res.body.token); } catch (_) {}
            trackGaEvent("login", { method: "phone" });
            window.location.replace("./account.html");
            return;
          }
          if (res.body.phone_verification_token) {
            try { window.sessionStorage.setItem(PHONE_VERIF_TOKEN_KEY, res.body.phone_verification_token); } catch (_) {}
            statusNote.hidden = false;
            statusNote.textContent = getDict().phoneVerifiedReady;
            step2.hidden = true;
            return;
          }
          if (res.body.linked || intentMode === "link") {
            statusNote.hidden = false;
            statusNote.textContent = getDict().phoneLinkedOk;
            step2.hidden = true;
          }
        })
        .catch(function () {
          verifyBtn.disabled = false;
        });
    });

    if (socialSec) {
      socialSec.appendChild(phoneBox);
    } else {
      mountTarget.appendChild(phoneBox);
    }
  }

  // TG-006 & TG-003: Full 13-Locale Account Dashboard & Final-Stage Notice Translator
  function translateAccountDashboardDom() {
    var d = getDict();

    // 1. Update development notice banner in account.html (TG-003, TG-008, TG-020)
    var devNotice = document.querySelector(".account-development-notice");
    if (devNotice) {
      if (currentSiteConfig && currentSiteConfig.launch_mode === "live") {
        devNotice.hidden = true;
        devNotice.style.display = "none";
        document.querySelectorAll("[data-billing-ui], [data-account-checkout-form]").forEach(function (el) {
          el.hidden = false;
          el.removeAttribute("hidden");
        });
      } else {
        devNotice.hidden = false;
        devNotice.style.display = "flex";
        var textWrap = devNotice.querySelector("div");
        if (textWrap) {
          textWrap.innerHTML = "";
          var st = document.createElement("strong");
          st.style.display = "block";
          st.style.marginBottom = "4px";
          st.textContent = d.devNoticeTitle;
          var p = document.createElement("p");
          p.style.margin = "0 0 8px";
          p.style.fontSize = "0.9rem";
          p.style.opacity = "0.92";
          p.textContent = d.devNoticeBody;
          var apkLink = document.createElement("a");
          apkLink.href = "/releases/nordel/installers/nordel-universal-release.apk";
          apkLink.setAttribute("download", "");
          apkLink.className = "vpns-dl-btn";
          apkLink.style.cssText = "min-height:38px!important;padding:6px 14px!important;font-size:0.84rem!important;";
          apkLink.textContent = "↓ " + d.downloadApkNow;
          apkLink.addEventListener("click", function () {
            trackGaEvent("cta_download_click", { platform: "android", arch: "universal", source: "account_prelaunch_banner" });
          });
          textWrap.appendChild(st);
          textWrap.appendChild(p);
          textWrap.appendChild(apkLink);
        }
      }
    }

    // 2. Live-sync account.html plan select from /api/v1/public/{brand}/plans (Grid A/B)
    var map = d.exactMap || {};
    if (Array.isArray(currentPlans) && currentPlans.length > 0) {
      document.querySelectorAll("select[data-account-plan-select]").forEach(function (sel) {
        var prevVal = sel.value;
        sel.querySelectorAll("option").forEach(function (opt) {
          var matched = currentPlans.find(function (pl) { return pl.plan_code === opt.value; });
          if (!matched) return;
          var priceEur = matched.price_minor % 100 === 0
            ? "€" + (matched.price_minor / 100)
            : "€" + (matched.price_minor / 100).toFixed(2);
          var localizedName = map[matched.name] || matched.name;
          opt.textContent = localizedName + " — " + priceEur;
          opt.setAttribute("data-vpns-plan-synced", "1");
        });
        if (prevVal) sel.value = prevVal;
      });
    }

    // 3. Translate all exact text matches across all pages (index, login, create-account, account)
    var root = document.body || document.documentElement;
    if (!root) return;
    var selectors = "span, h1, h2, h3, h4, th, td, dt, dd, label, button, a, p, option, strong, small, li, div";
    root.querySelectorAll(selectors).forEach(function (el) {
      if (el.getAttribute("data-vpns-plan-synced") === "1") return;
      if (el.children.length > 0) return;
      var orig = el.getAttribute("data-vpns-orig-en");
      var cur = (el.textContent || "").trim();
      if (!orig) {
        if (Object.prototype.hasOwnProperty.call(DICT_13.en.exactMap, cur) || Object.prototype.hasOwnProperty.call(DICT_13.ru.exactMap, cur)) {
          el.setAttribute("data-vpns-orig-en", cur);
          orig = cur;
        }
      }
      if (orig && map[orig]) {
        el.textContent = map[orig];
      }
    });

    // 4. Translate placeholders on inputs & textareas
    root.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(function (inp) {
      var origPh = inp.getAttribute("data-vpns-orig-placeholder");
      var curPh = (inp.getAttribute("placeholder") || "").trim();
      if (!origPh && curPh) {
        if (Object.prototype.hasOwnProperty.call(DICT_13.en.exactMap, curPh) || Object.prototype.hasOwnProperty.call(DICT_13.ru.exactMap, curPh)) {
          inp.setAttribute("data-vpns-orig-placeholder", curPh);
          origPh = curPh;
        }
      }
      if (origPh && map[origPh]) {
        inp.setAttribute("placeholder", map[origPh]);
      }
    });

    // 5. Translate raw text nodes inside mixed elements (e.g. "· Expires:" inside <p>)
    if (typeof document.createTreeWalker === "function" && typeof NodeFilter !== "undefined") {
      var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
      var textNodes = [];
      var tn;
      while ((tn = walker.nextNode())) textNodes.push(tn);
      textNodes.forEach(function (node) {
        if (!node.parentElement) return;
        var tag = node.parentElement.tagName;
        if (tag === "SCRIPT" || tag === "STYLE") return;
        var raw = node.nodeValue || "";
        var trimmed = raw.trim();
        if (!trimmed) return;
        var origTxt = node.__vpnsOrigText;
        if (!origTxt) {
          if (Object.prototype.hasOwnProperty.call(DICT_13.en.exactMap, trimmed) || Object.prototype.hasOwnProperty.call(DICT_13.ru.exactMap, trimmed)) {
            node.__vpnsOrigText = trimmed;
            origTxt = trimmed;
          }
        }
        if (origTxt && map[origTxt]) {
          var lead = raw.match(/^s*/)[0];
          var trail = raw.match(/s*$/)[0];
          node.nodeValue = lead + map[origTxt] + trail;
        }
      });
    }
  }

  // TG-003 & TG-020: Intercept tariff & guest download clicks in prelaunch_register mode -> fast registration
  document.addEventListener("click", function (ev) {
    var target = ev.target && ev.target.closest && ev.target.closest("[data-checkout-plan], [data-select-plan], [data-plan], [data-wishlist-open], [data-plan-action='register']");
    if (target) {
      var planCode = target.getAttribute("data-checkout-plan") || target.getAttribute("data-select-plan") || target.getAttribute("data-plan") || "plan";
      trackGaEvent("select_plan_click", { plan_code: planCode, launch_mode: currentSiteConfig.launch_mode });

      if (currentSiteConfig.launch_mode === "prelaunch_register" && !getPortalToken()) {
        ev.preventDefault();
        ev.stopPropagation();
        var dlg = document.querySelector("dialog[open]");
        if (dlg && typeof dlg.close === "function") dlg.close();
        window.location.assign("./create-account.html?intent=prelaunch&plan=" + encodeURIComponent(planCode));
        return;
      }
    }

    var dlAnchor = ev.target && ev.target.closest && ev.target.closest("a[href*='/releases/'], [data-download-os]");
    if (dlAnchor) {
      var href = dlAnchor.getAttribute("href") || "";
      trackGaEvent("cta_download_click", {
        href: href,
        launch_mode: currentSiteConfig.launch_mode
      });
      if (currentSiteConfig.launch_mode === "prelaunch_register" && !getPortalToken() && window.location.pathname.indexOf("account") === -1) {
        ev.preventDefault();
        ev.stopPropagation();
        window.location.assign("./create-account.html?intent=prelaunch&target=download");
      }
    }
  }, true);

  // TG-007: Multi-Arch OS-Aware Download Packages (macOS arm64 & x64 separate + Linux .deb & .tar.gz)
  function buildDownloadPackages() {
    var ua = (window.navigator && window.navigator.userAgent) || "";
    var primaryOs = /Android/i.test(ua) ? "android" : /Mac OS X|Macintosh/i.test(ua) ? "macos-arm64" : /Windows/i.test(ua) ? "windows" : /Linux/i.test(ua) ? "linux-deb" : "macos-arm64";
    var items = [
      { id: "macos-arm64", os: "macos", label: "macOS Apple Silicon (M1–M4 .dmg)", href: "/releases/nordel/installers/nordel-macos-arm64.dmg" },
      { id: "macos-x64", os: "macos", label: "macOS Intel (.dmg)", href: "/releases/nordel/installers/nordel-macos-x64.dmg" },
      { id: "windows", os: "windows", label: "Windows 10/11 x64 (.exe)", href: "/releases/nordel/installers/nordel-setup-latest-win64.exe" },
      { id: "android", os: "android", label: "Android & Android TV (.apk)", href: "/releases/nordel/installers/nordel-universal-release.apk" },
      { id: "linux-deb", os: "linux", label: "Linux Debian / Ubuntu (.deb)", href: "/releases/nordel/installers/nordel-latest-amd64.deb" },
      { id: "linux-tar", os: "linux", label: "Linux Portable (.tar.gz)", href: "/releases/nordel/installers/nordel-linux-amd64.tar.gz" },
      { id: "chrome", os: "browser", label: "Chrome / Edge / Brave (.zip)", href: "/releases/nordel/browser-extensions/nordel-chromium.zip" },
      { id: "firefox", os: "browser", label: "Firefox Add-on (.zip)", href: "/releases/nordel/browser-extensions/nordel-firefox.zip" }
    ];
    items.sort(function (a, b) { return a.id === primaryOs ? -1 : (b.id === primaryOs ? 1 : 0); });
    return items;
  }

  function injectOrUpgradeDownloadsWidget() {
    var items = buildDownloadPackages();
    var lang = getLang();

    // Upgrade any existing legacy single-arch .dmg/.deb/.exe links or Kuni disabled platform cards
    document.querySelectorAll("a[href*='/releases/']").forEach(function (a) {
      var h = a.getAttribute("href") || "";
      if (h.indexOf("-macos.dmg") !== -1) {
        a.setAttribute("href", "/releases/" + BRAND + "/installers/" + BRAND + "-macos-arm64.dmg");
      } else if (h.indexOf("win64.exe") !== -1) {
        a.setAttribute("href", "/releases/" + BRAND + "/installers/" + BRAND + "-setup-latest-win64.exe");
      } else if (h.indexOf("amd64.deb") !== -1) {
        a.setAttribute("href", "/releases/" + BRAND + "/installers/" + BRAND + "-latest-amd64.deb");
      }
    });

    // Upgrade Kuni #apps .platform-grid disabled buttons into active brand-styled links
    var kuniGrid = document.querySelector("#apps .platform-grid");
    if (kuniGrid && !kuniGrid.getAttribute("data-vpns-upgraded")) {
      kuniGrid.setAttribute("data-vpns-upgraded", "1");
      kuniGrid.querySelectorAll(".platform-card").forEach(function (card) {
        var title = (card.querySelector("h3") && card.querySelector("h3").textContent || "").toLowerCase();
        var oldBtn = card.querySelector("button.button");
        var verP = card.querySelector(".version-status");
        if (verP) verP.remove();
        if (!oldBtn) return;

        var wrap = document.createElement("div");
        wrap.style.cssText = "display:grid;gap:8px;width:100%;margin-top:auto;";
        if (title.indexOf("macos") !== -1) {
          [
            ["↓ macOS (Apple Silicon M1–M4)", "/releases/" + BRAND + "/installers/" + BRAND + "-macos-arm64.dmg"],
            ["↓ macOS (Intel)", "/releases/" + BRAND + "/installers/" + BRAND + "-macos-x64.dmg"]
          ].forEach(function (pair) {
            var lnk = document.createElement("a");
            lnk.className = "button vpns-dl-btn";
            lnk.href = pair[1];
            lnk.setAttribute("download", "");
            lnk.textContent = pair[0];
            wrap.appendChild(lnk);
          });
        } else if (title.indexOf("linux") !== -1) {
          [
            ["↓ Linux (.deb)", "/releases/" + BRAND + "/installers/" + BRAND + "-latest-amd64.deb"],
            ["↓ Linux (.tar.gz)", "/releases/" + BRAND + "/installers/" + BRAND + "-linux-amd64.tar.gz"]
          ].forEach(function (pair) {
            var lnk = document.createElement("a");
            lnk.className = "button vpns-dl-btn";
            lnk.href = pair[1];
            lnk.setAttribute("download", "");
            lnk.textContent = pair[0];
            wrap.appendChild(lnk);
          });
        } else {
          var href = title.indexOf("windows") !== -1
            ? ("/releases/" + BRAND + "/installers/" + BRAND + "-setup-latest-win64.exe")
            : title.indexOf("android") !== -1
              ? ("/releases/" + BRAND + "/installers/" + BRAND + "-universal-release.apk")
              : "./account.html";
          var lnk = document.createElement("a");
          lnk.className = "button vpns-dl-btn";
          lnk.href = href;
          if (href.indexOf("/releases/") === 0) lnk.setAttribute("download", "");
          lnk.textContent = href === "./account.html" ? "iOS / Apple TV QR →" : ("↓ " + (lang === "ru" ? "Скачать" : "Download"));
          wrap.appendChild(lnk);
        }
        oldBtn.replaceWith(wrap);
      });
    }

    // Ensure complete 8-target multi-arch download bar is available on landing & inside account.html #panel-vpn-access
    var targets = [];
    var existingDl = document.querySelector("[data-vpns-downloads]");
    var pricingAnchor = document.getElementById("pricing") || document.getElementById("plans");
    if (existingDl && !existingDl.querySelector("[data-vpns-multiarch-bar]")) {
      targets.push({ parent: existingDl, append: true });
    } else if (!existingDl && !kuniGrid && pricingAnchor) {
      targets.push({ parent: pricingAnchor.parentNode, before: pricingAnchor });
    }
    var vpnPanel = document.getElementById("panel-vpn-access");
    if (vpnPanel && !vpnPanel.querySelector("[data-vpns-multiarch-bar]")) {
      targets.push({ parent: vpnPanel, append: true });
    }

    targets.forEach(function (t) {
      var sec = document.createElement("div");
      sec.setAttribute("data-vpns-multiarch-bar", "true");
      if (!existingDl && t.before) {
        sec.id = "downloads";
        sec.setAttribute("data-vpns-downloads", "true");
        sec.style.cssText = "max-width:1160px;margin:2.25rem auto;padding:1.5rem;border-radius:18px;border:1px solid " + BORDER + ";background:" + SURFACE + ";";
      } else {
        sec.style.cssText = "margin-top:1.25rem;padding-top:1rem;border-top:1px solid " + BORDER + ";";
      }

      var hdr = document.createElement("div");
      hdr.style.cssText = "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:0.75rem;";
      var h3 = document.createElement("strong");
      h3.style.fontSize = "1.05rem";
      h3.textContent = (lang === "ru" ? "Официальные сборки " : "Official Builds — ") + BRAND_NAME;
      var verBadge = document.createElement("span");
      verBadge.setAttribute("data-vpns-release-version", "true");
      verBadge.style.cssText = "font-size:0.78rem;opacity:0.8;padding:3px 9px;border-radius:999px;border:1px solid " + BORDER + ";";
      verBadge.textContent = "Multi-Arch";
      hdr.appendChild(h3);
      hdr.appendChild(verBadge);
      sec.appendChild(hdr);

      var grid = document.createElement("div");
      grid.className = "vpns-dl-grid";
      items.forEach(function (it, idx) {
        var a = document.createElement("a");
        a.href = it.href;
        a.setAttribute("download", "");
        a.className = idx < 4 ? "vpns-dl-btn" : "vpns-dl-btn vpns-dl-btn--secondary";
        var lbl = document.createElement("span");
        lbl.textContent = it.label;
        var arr = document.createElement("span");
        arr.setAttribute("aria-hidden", "true");
        arr.textContent = "↓";
        a.appendChild(lbl);
        a.appendChild(arr);
        grid.appendChild(a);
      });
      sec.appendChild(grid);

      if (t.before) {
        t.parent.insertBefore(sec, t.before);
      } else {
        t.parent.appendChild(sec);
      }
    });

    // Fetch live auto-incremented version from /releases/<brand>/release-manifest.json
    if (origFetch) {
      origFetch("/releases/" + BRAND + "/release-manifest.json")
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (mf) {
          if (!mf || !mf.version) return;
          document.querySelectorAll("[data-vpns-release-version]").forEach(function (el) {
            el.textContent = "v" + mf.version;
          });
        })
        .catch(function () {});
    }
  }

  // Load site-config (GeoIP suggested_locale + prelaunch_register/live mode + promo banner)
  function loadSiteConfig() {
    if (!origFetch) return;
    origFetch("/api/v1/public/" + encodeURIComponent(BRAND) + "/site-config", {
      headers: { Accept: "application/json", "X-Brand-Slug": BRAND }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) {
        if (!cfg) return;
        currentSiteConfig = cfg;
        if (cfg.suggested_locale) {
          applySuggestedGeoLocale(cfg.suggested_locale);
        }
        translateAccountDashboardDom();
      })
      .catch(function () {});
  }

  function loadBrandPlans() {
    if (!origFetch) return;
    origFetch("/api/v1/public/" + encodeURIComponent(BRAND) + "/plans", {
      headers: { Accept: "application/json", "X-Brand-Slug": BRAND }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.plans)) return;
        currentPlans = data.plans;
        translateAccountDashboardDom();
      })
      .catch(function () {});
  }

  // Account Dashboard Enhancements: iOS QR, TV Pairing, Direct Support Email + Two-Way Tickets (TG-012), Delete Account
  function enhanceAccountDashboard() {
    var vpnPanel = document.getElementById("panel-vpn-access");
    var devPanel = document.getElementById("panel-devices");
    var secPanel = document.getElementById("panel-security");
    var supPanel = document.getElementById("panel-support") || document.getElementById("panel-help") || secPanel;
    if (!vpnPanel && !devPanel && !secPanel && !supPanel) return;

    // Direct email contact bar inside Support section (TG-012)
    if (supPanel && !supPanel.querySelector("[data-vpns-support-email]")) {
      var mailCard = document.createElement("div");
      mailCard.setAttribute("data-vpns-support-email", "true");
      mailCard.style.cssText = "margin:1rem 0;padding:12px 14px;border-radius:12px;border:1px solid " + BORDER + ";background:" + SURFACE + ";display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:0.9rem;";
      var d = getDict();
      var left = document.createElement("span");
      left.textContent = d.directSupportLabel;
      var mailLink = document.createElement("a");
      mailLink.href = "mailto:support@nordelvpn.com";
      mailLink.textContent = SUPPORT_EMAIL;
      mailLink.style.cssText = "color:" + ACCENT + ";font-weight:700;text-decoration:underline;";
      mailCard.appendChild(left);
      mailCard.appendChild(mailLink);
      supPanel.appendChild(mailCard);
    }

    var token = getPortalToken();
    if (!token || !origFetch) return;
    var authHeaders = {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
      "X-Brand-Slug": BRAND
    };

    // Two-Way Support Tickets Thread (TG-012)
    function loadTicketThreads() {
      if (!supPanel) return;
      var container = supPanel.querySelector("[data-vpns-tickets-list]");
      if (!container) {
        container = document.createElement("div");
        container.setAttribute("data-vpns-tickets-list", "true");
        container.style.cssText = "margin-top:1.25rem;display:grid;gap:10px;";
        supPanel.appendChild(container);
      }
      origFetch("/api/v1/portal/support/tickets", { headers: authHeaders })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          var tickets = data && Array.isArray(data.tickets) ? data.tickets : [];
          container.innerHTML = "";
          if (!tickets.length) return;
          var dict = getDict();
          var hdr = document.createElement("h3");
          hdr.style.margin = "0.25rem 0";
          hdr.textContent = dict.myTicketsHeading;
          container.appendChild(hdr);

          tickets.forEach(function (t) {
            var box = document.createElement("div");
            box.style.cssText = "padding:12px;border-radius:12px;border:1px solid " + BORDER + ";background:" + SURFACE + ";display:grid;gap:8px;";
            var top = document.createElement("div");
            top.style.cssText = "display:flex;justify-content:space-between;gap:8px;font-size:0.88rem;";
            var stStrong = document.createElement("strong");
            stStrong.textContent = t.subject;
            var stBadge = document.createElement("span");
            stBadge.textContent = t.status;
            stBadge.style.opacity = "0.75";
            top.appendChild(stStrong);
            top.appendChild(stBadge);
            box.appendChild(top);

            var msgs = Array.isArray(t.messages) && t.messages.length ? t.messages : [{ sender: "client", text: t.message, createdAt: t.createdAt }];
            msgs.forEach(function (m) {
              var bubble = document.createElement("div");
              bubble.style.cssText = "padding:7px 10px;border-radius:8px;font-size:0.84rem;background:" + (m.sender === "support" ? "rgba(34,197,94,0.13)" : "rgba(128,128,128,0.10)") + ";";
              var who = document.createElement("div");
              who.style.cssText = "font-size:0.72rem;opacity:0.75;margin-bottom:2px;";
              who.textContent = (m.sender === "support" ? dict.supportSenderAgent : dict.supportSenderYou) + " · " + String(m.createdAt || "").slice(0, 16).replace("T", " ");
              var txt = document.createElement("div");
              txt.textContent = m.text;
              bubble.appendChild(who);
              bubble.appendChild(txt);
              box.appendChild(bubble);
            });

            if (t.status !== "closed") {
              var replyForm = document.createElement("form");
              replyForm.style.cssText = "display:flex;gap:8px;";
              var replyInp = document.createElement("input");
              replyInp.type = "text";
              replyInp.required = true;
              replyInp.minLength = 2;
              replyInp.placeholder = dict.writeReplyPlaceholder;
              replyInp.style.cssText = "flex:1;padding:7px 10px;border-radius:8px;border:1px solid " + BORDER + ";background:transparent;color:inherit;";
              var replyBtn = document.createElement("button");
              replyBtn.type = "submit";
              replyBtn.textContent = dict.sendReplyBtn;
              replyBtn.style.cssText = "padding:7px 14px;border-radius:8px;border:none;background:" + ACCENT + ";color:" + ON_ACCENT + ";font-weight:700;cursor:pointer;";
              replyForm.appendChild(replyInp);
              replyForm.appendChild(replyBtn);
              replyForm.addEventListener("submit", function (ev) {
                ev.preventDefault();
                var textVal = replyInp.value.trim();
                if (textVal.length < 2) return;
                origFetch("/api/v1/portal/support/tickets/" + encodeURIComponent(t.uuid || t.id) + "/reply", {
                  method: "POST",
                  headers: authHeaders,
                  body: JSON.stringify({ message: textVal })
                }).then(function (r) {
                  if (r.ok) {
                    replyInp.value = "";
                    loadTicketThreads();
                  }
                }).catch(function () {});
              });
              box.appendChild(replyForm);
            }
            container.appendChild(box);
          });
        })
        .catch(function () {});
    }
    loadTicketThreads();

    var supForm = document.querySelector("[data-support-form]");
    if (supForm) {
      supForm.addEventListener("submit", function () {
        setTimeout(loadTicketThreads, 800);
      });
    }

    // iOS / Apple TV QR Card & Account Deletion
    origFetch("/api/v1/portal/me", { headers: authHeaders })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (me) {
        if (!me) return;
        var maxDev = (me.entitlement && me.entitlement.maxDevices) || (me.subscription && me.subscription.device_limit) || 5;
        document.querySelectorAll("[data-devices-count], [data-sdk-devices-count]").forEach(function (el) {
          var used = String(el.textContent || "0").split("/")[0].trim() || "0";
          el.textContent = used + " / " + maxDev;
        });

        var iosUrl = me.ios_subscription_url || (me.subscription && me.subscription.ios_subscription_url) || null;
        var qrDataUrl = me.ios_subscription_qr_data_url || null;
        if (vpnPanel && iosUrl && !vpnPanel.querySelector("[data-vpns-ios-card]")) {
          var card = document.createElement("div");
          card.setAttribute("data-vpns-ios-card", "true");
          card.style.cssText = "margin-top:1.25rem;padding:1.25rem;border-radius:14px;border:1px solid " + BORDER + ";background:" + SURFACE + ";display:grid;gap:0.85rem;";
          var title = document.createElement("h3");
          title.style.margin = "0";
          title.textContent = "iOS / iPadOS / Apple TV — 1-Click Subscription & QR";
          var row = document.createElement("div");
          row.style.cssText = "display:flex;flex-wrap:wrap;gap:16px;align-items:center;";
          if (qrDataUrl) {
            var img = document.createElement("img");
            img.src = qrDataUrl;
            img.width = 144;
            img.height = 144;
            img.alt = "iOS VPN Subscription QR";
            img.style.cssText = "border-radius:10px;background:#fff;padding:6px;";
            row.appendChild(img);
          }
          var urlInput = document.createElement("input");
          urlInput.type = "text";
          urlInput.readOnly = true;
          urlInput.value = iosUrl;
          urlInput.style.cssText = "flex:1;min-width:220px;padding:8px 10px;border-radius:8px;border:1px solid " + BORDER + ";font-family:monospace;font-size:0.8rem;background:transparent;color:inherit;";
          row.appendChild(urlInput);
          card.appendChild(title);
          card.appendChild(row);
          vpnPanel.appendChild(card);
        }
      })
      .catch(function () {});
  }

  // Also ensure direct support email is linked in footer on every page (TG-012)
  function ensureFooterSupportEmail() {
    var footerLegal = document.querySelector(".footer-legal, .site-footer__bottom, footer");
    if (!footerLegal || footerLegal.querySelector("[data-vpns-footer-support]")) return;
    var a = document.createElement("a");
    a.href = "mailto:support@nordelvpn.com";
    a.setAttribute("data-vpns-footer-support", "true");
    a.textContent = SUPPORT_EMAIL;
    a.style.marginInlineStart = "12px";
    footerLegal.appendChild(a);
  }

  function initAll() {
    wireSocialAndPhoneAuth();
    translateAccountDashboardDom();
    injectOrUpgradeDownloadsWidget();
    enhanceAccountDashboard();
    ensureFooterSupportEmail();
    loadSiteConfig();
    loadBrandPlans();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  document.addEventListener("languagechange", function () {
    translateAccountDashboardDom();
  });
})();

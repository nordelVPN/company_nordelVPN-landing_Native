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
  var LEGACY_LANG_KEYS = ["nordelvpn-language"];
  var IS_GRID_A = (BRAND === "nordel" || BRAND === "luni");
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
  var DICT_13 = {"en":{"oauthUnavailable":"Provider temporarily unavailable. Please sign in with Email.","oauthNetworkError":"Network error starting OAuth. Please try signing in with Email.","devNoticeTitle":"We’re in the final stage of development","devNoticeBody":"Your account is active! Full web billing is in its final stage — we will notify you by email as soon as everything launches. You can already download our Android APK and desktop apps below.","downloadApkNow":"Download Android APK","phoneTitleLogin":"Sign in with phone number (SMS)","phoneTitleRegister":"Verify phone number (optional or SMS sign-up)","phoneTitleLink":"Link phone number for SMS sign-in","phonePlaceholder":"+48 500 100 200","phoneSendCode":"Send SMS code","phoneCodePlaceholder":"6-digit code","phoneVerifyBtn":"Verify code","phoneVerifiedReady":"✓ Phone verified — complete registration or sign in.","phoneLinkedOk":"✓ Phone number linked to your account.","consentRequiredSocial":"Please accept the Terms of Use and Privacy Policy above before creating an account.","directSupportLabel":"Direct email support:","myTicketsHeading":"My Support Tickets","writeReplyPlaceholder":"Write a reply...","sendReplyBtn":"Reply","supportSenderAgent":"Support","supportSenderYou":"You","exactMap":{"Signed in as":"Signed in as","Overview & Profile":"Overview & Profile","Subscription":"Subscription","Subscription Summary":"Subscription Summary","Subscription & Plan":"Subscription & Plan","VPN & Servers":"VPN & Servers","VPN Key & Available Servers":"VPN Key & Available Servers","Devices":"Devices","Connected Devices":"Connected Devices","Billing":"Billing","Billing History":"Billing History","Security":"Security","Security & Support":"Security & Support","Need help?":"Need help?","Contact our support team or manage your account security.":"Contact our support team or manage your account security.","Contact Support":"Contact Support","Sign Out":"Sign Out","Display Name":"Display Name","Save Profile":"Save Profile","Current plan":"Current plan","Selected Plan":"Selected Plan","Selected plan":"Selected plan","Continue to Payment":"Continue to Payment","Continue to payment":"Continue to payment","Show":"Show","Copy":"Copy","Location":"Location","Status":"Status","Ping":"Ping","Protocols":"Protocols","Device":"Device","Platform":"Platform","Last Active":"Last Active","Action":"Action","Date":"Date","Plan":"Plan","Amount":"Amount","Revoke All Sessions":"Revoke All Sessions","Current Password":"Current Password","New Password":"New Password","Confirm New Password":"Confirm New Password","Update Password":"Update Password","Support Subject":"Support Subject","Message":"Message","Send Support Request":"Send Support Request","Trial":"Trial","Basic":"Basic","3 Months":"3 Months","Complete":"Complete","Choose Trial":"Choose Trial","Choose Basic":"Choose Basic","Choose 3 Months":"Choose 3 Months","Choose Complete":"Choose Complete","5 devices":"5 devices","Nordel Personal Account":"Nordel Personal Account","Luni Personal Account":"Luni Personal Account","N1X Personal Account":"N1X Personal Account","Kuni Personal Account":"Kuni Personal Account","· Expires:":"· Expires:","Expires:":"Expires:","Trial — €0":"Trial — €0","Trial — €1":"Trial — €1","Basic — €7":"Basic — €7","1 Month — €7":"1 Month — €7","3 Months — €15":"3 Months — €15","12 Months — €55":"12 Months — €55","Complete — €55":"Complete — €55","Loading servers...":"Loading servers...","Loading devices...":"Loading devices...","Loading payments...":"Loading payments...","3 months":"3 months","Choose plan":"Choose plan","Email":"Email","Create account":"Create account","Nordel wishlist":"Nordel wishlist","Continue with Google":"Continue with Google","Continue with Apple":"Continue with Apple","Trial - 1 month":"Trial - 1 month","Once for a new user":"Once for a new user","By continuing, you agree to our":"By continuing, you agree to our","and":"and","Terms of Use":"Terms of Use","Privacy Policy":"Privacy Policy","you@example.com":"you@example.com","Alex":"Alex","Email address":"Email address","Password":"Password","Enter your email address":"Enter your email address","Search for help articles":"Search for help articles","Display name":"Display name","Current password":"Current password","New password (min 8 chars)":"New password (min 8 chars)","Confirm new password":"Confirm new password","Support subject":"Support subject","How can we help?":"How can we help?","expired":"Expired","Expired":"Expired","Statuss":"Status","Kod promocyjny":"Promo code","Promo code":"Promo code","Plan (jeśli wymagany)":"Plan (if required)","Plan (if required)":"Plan (if required)","Csomag (ha szükséges)":"Plan (if required)","Apply Promo & Continue":"Apply Promo & Continue","Apply promo code":"Apply promo code","Verify phone number":"Verify phone number","Support":"Support","Account":"Account","Overview":"Overview","Settings":"Settings","Preferences":"Preferences","Help":"Help","Plans":"Plans","View plans":"View plans","Manage subscription":"Manage subscription","Change plan":"Change plan","Save changes":"Save changes","Save profile":"Save profile","Edit profile":"Edit profile","Account details":"Account details","Password & Sessions":"Password & Sessions","Password and sessions":"Password and sessions","Revoke all sessions":"Revoke all sessions","Update password":"Update password","Support request":"Support request","Send support request":"Send support request","Contact support":"Contact support","Next renewal":"Next renewal","Price":"Price","Billing period":"Billing period","Renewal":"Renewal","Log out":"Log out","Sign out":"Sign out","active":"Active","Active":"Active","trial":"Trial","none":"No active plan","paused":"Paused","Paused":"Paused","canceled":"Canceled","Canceled":"Canceled","Apply":"Apply","Continue to checkout":"Continue to checkout","Legal":"Legal","No servers available for this subscription.":"No servers available for this subscription.","No devices connected.":"No devices connected.","No devices connected yet.":"No devices connected yet.","No payments yet.":"No payments yet.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — 1-Click Subscription & QR"},"signInLabel":"Sign in","createAccountLabel":"Create account","accountLabel":"Account","menuLabel":"Menu","languageLabel":"Language","officialBuilds":"Official Builds","promoHeading":"Promo code","promoPlanLabel":"Plan (if required)","promoApplyBtn":"Apply","promoCheckoutBtn":"Continue to checkout","kuniTopics":{"start":"Download the official app for Windows, macOS, Linux, or Android in the Apps section, or import your iOS/Apple TV configuration via QR code in your Account.","billing":"All plans are priced in EUR (€) for the selected term and protect up to 5 devices simultaneously.","trouble":"Sign in to your account to manage connected devices, reset your password, or submit a support ticket.","contact":"Reach our support team directly from your Account Support tab or by email anytime."},"dlCopy":{"label":"APPS & DOWNLOADS","titleSuffix":"on your devices.","intro":"Choose your platform and download the app.","download":"Download","account":"Open your account","extensions":"Browser extensions","platforms":["Windows 10 and 11 · x64","Apple Silicon and Intel","iPhone, iPad, and Apple TV","Phones and Android TV","Debian and Ubuntu · amd64"],"firefox":"Firefox Add-on"},"planNamesA":{"trial":"Trial","basic":"Basic","monthly":"1 Month","quarterly":"3 Months","complete":"Complete","yearly":"12 Months"},"planNamesB":{"trial":"Trial","monthly":"1 Month","basic":"1 Month","quarterly":"3 Months","yearly":"12 Months","complete":"12 Months"},"iosQrTitle":"iOS / iPadOS / Apple TV — 1-Click Subscription & QR","statusLabels":{"active":"Active","trial":"Trial","expired":"Expired","paused":"Paused","canceled":"Canceled","cancelled":"Canceled","none":"No active plan"},"planLabels":{"trial":"Trial","basic":"Basic","plus":"Plus","complete":"Complete","monthly":"1 Month","quarterly":"3 Months","yearly":"12 Months","1 month":"1 Month","3 months":"3 Months","12 months":"12 Months"},"tierLabels":{"standard":"Standard","pro":"Pro","vip":"VIP","trial":"Trial","basic":"Basic","plus":"Plus","complete":"Complete"},"periodLabels":{"trial":"3 days","basic":"1 month","monthly":"1 month","quarterly":"3 months","plus":"3 months","yearly":"12 months","complete":"12 months"}},"ru":{"oauthUnavailable":"Провайдер временно недоступен. Пожалуйста, войдите по Email.","oauthNetworkError":"Ошибка сети при запуске OAuth. Попробуйте вход по Email.","devNoticeTitle":"Мы на завершающей стадии разработки","devNoticeBody":"Ваш аккаунт создан! Продукт находится на завершающей стадии запуска — мы отправим уведомление на вашу почту сразу после открытия полного доступа. Уже сейчас вы можете скачать Android APK и клиенты ниже.","downloadApkNow":"Скачать Android APK","phoneTitleLogin":"Войти по номеру телефона (SMS)","phoneTitleRegister":"Подтвердить номер телефона (SMS)","phoneTitleLink":"Привязать телефон для входа по SMS","phonePlaceholder":"+7 999 123 45 67","phoneSendCode":"Получить SMS-код","phoneCodePlaceholder":"6-значный код","phoneVerifyBtn":"Подтвердить","phoneVerifiedReady":"✓ Номер подтверждён — завершите создание аккаунта.","phoneLinkedOk":"✓ Номер телефона успешно привязан к аккаунту.","consentRequiredSocial":"Пожалуйста, отметьте согласие с Условиями использования и Политикой конфиденциальности.","directSupportLabel":"Прямая почта поддержки:","myTicketsHeading":"Мои обращения в поддержку","writeReplyPlaceholder":"Написать ответ...","sendReplyBtn":"Отправить","supportSenderAgent":"Поддержка","supportSenderYou":"Вы","exactMap":{"Signed in as":"Вы вошли как","Overview & Profile":"Обзор и профиль","Subscription":"Подписка","Subscription Summary":"Сводка подписки","Subscription & Plan":"Подписка и тариф","VPN & Servers":"VPN и серверы","VPN Key & Available Servers":"VPN-ключ и доступные серверы","Devices":"Устройства","Connected Devices":"Подключённые устройства","Billing":"Платежи","Billing History":"История платежей","Security":"Безопасность","Security & Support":"Безопасность и поддержка","Need help?":"Нужна помощь?","Contact our support team or manage your account security.":"Свяжитесь со службой поддержки или настройте безопасность аккаунта.","Contact Support":"Связаться с поддержкой","Sign Out":"Выйти","Display Name":"Отображаемое имя","Save Profile":"Сохранить профиль","Current plan":"Текущий тариф","Selected Plan":"Выбранный тариф","Selected plan":"Выбранный тариф","Continue to Payment":"Перейти к оплате","Continue to payment":"Перейти к оплате","Show":"Показать","Copy":"Копировать","Location":"Локация","Status":"Статус","Ping":"Пинг","Protocols":"Протоколы","Device":"Устройство","Platform":"Платформа","Last Active":"Активность","Action":"Действие","Date":"Дата","Plan":"Тариф","Amount":"Сумма","Revoke All Sessions":"Завершить все сессии","Current Password":"Текущий пароль","New Password":"Новый пароль","Confirm New Password":"Повторите новый пароль","Update Password":"Обновить пароль","Support Subject":"Тема обращения","Message":"Сообщение","Send Support Request":"Отправить обращение","Trial":"Пробный","Basic":"Базовый (1 мес.)","3 Months":"3 месяца","Complete":"Полный (12 мес.)","Choose Trial":"Выбрать Пробный","Choose Basic":"Выбрать Базовый","Choose 3 Months":"Выбрать 3 месяца","Choose Complete":"Выбрать Полный","5 devices":"5 устройств","Best value":"Выгодный выбор","/ 7 days":"/ 7 дней","/ 1 month":"/ 1 месяц","/ 3 months":"/ 3 месяца","/ 12 months":"/ 12 месяцев","€5 per month":"€5 в месяц","€4.58 per month":"€4.58 в месяц","Nordel Personal Account":"Личный кабинет Nordel","Luni Personal Account":"Личный кабинет Luni","N1X Personal Account":"Личный кабинет N1X","Kuni Personal Account":"Личный кабинет Kuni","· Expires:":"· Действует до:","Expires:":"Действует до:","Trial — €0":"Пробный — €0","Trial — €1":"Пробный — €1","Basic — €7":"Базовый — €7","1 Month — €7":"1 месяц — €7","3 Months — €15":"3 месяца — €15","12 Months — €55":"12 месяцев — €55","Complete — €55":"Полный — €55","Loading servers...":"Загрузка серверов...","Loading devices...":"Загрузка устройств...","Loading payments...":"Загрузка платежей...","3 months":"3 месяца","Choose plan":"Выбрать тариф","Email":"Email","Create account":"Создать аккаунт","Nordel wishlist":"Список ожидания Nordel","Continue with Google":"Продолжить через Google","Continue with Apple":"Продолжить через Apple","Trial - 1 month":"Пробный — 1 месяц","Once for a new user":"Один раз для нового пользователя","By continuing, you agree to our":"Продолжая, вы соглашаетесь с нашими","and":"и","Terms of Use":"Условиями использования","Privacy Policy":"Политикой конфиденциальности","you@example.com":"you@example.com","Alex":"Алексей","Email address":"Адрес электронной почты","Password":"Пароль","Enter your email address":"Введите адрес электронной почты","Search for help articles":"Поиск по статьям помощи","Display name":"Отображаемое имя","Current password":"Текущий пароль","New password (min 8 chars)":"Новый пароль (мин. 8 символов)","Confirm new password":"Подтвердите новый пароль","Support subject":"Тема обращения","How can we help?":"Чем мы можем помочь?","expired":"Истёк","Expired":"Истёк","Statuss":"Статус","Kod promocyjny":"Промокод","Promo code":"Промокод","Plan (jeśli wymagany)":"Тариф (если требуется)","Plan (if required)":"Тариф (если требуется)","Csomag (ha szükséges)":"Тариф (если требуется)","Apply Promo & Continue":"Применить промокод и продолжить","Apply promo code":"Применить промокод","Verify phone number":"Подтвердить номер телефона","Support":"Поддержка","Account":"Аккаунт","Overview":"Обзор","Settings":"Настройки","Preferences":"Параметры","Help":"Помощь","Plans":"Тарифы","View plans":"Смотреть тарифы","Manage subscription":"Управление подпиской","Change plan":"Сменить тариф","Save changes":"Сохранить изменения","Save profile":"Сохранить профиль","Edit profile":"Изменить профиль","Account details":"Данные аккаунта","Password & Sessions":"Пароль и сессии","Password and sessions":"Пароль и сессии","Revoke all sessions":"Завершить все сессии","Update password":"Обновить пароль","Support request":"Обращение в поддержку","Send support request":"Отправить запрос","Contact support":"Связаться с поддержкой","Next renewal":"Следующее продление","Price":"Цена","Billing period":"Период оплаты","Renewal":"Продление","Log out":"Выйти","Sign out":"Выйти","active":"Активна","Active":"Активна","trial":"Триал","none":"Нет активного тарифа","paused":"Приостановлена","Paused":"Приостановлена","canceled":"Отменена","Canceled":"Отменена","Apply":"Применить","Continue to checkout":"Перейти к оплате","Legal":"Правовая информация","No servers available for this subscription.":"Нет доступных серверов для текущей подписки.","No devices connected.":"Нет подключённых устройств.","No devices connected yet.":"Пока нет подключённых устройств.","No payments yet.":"Платежей пока нет.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — подписка в 1 клик и QR-код"},"signInLabel":"Войти","createAccountLabel":"Регистрация","accountLabel":"Аккаунт","menuLabel":"Меню","languageLabel":"Язык","officialBuilds":"Официальные сборки","promoHeading":"Промокод","promoPlanLabel":"Тариф (если нужен)","promoApplyBtn":"Применить","promoCheckoutBtn":"Перейти к оплате","kuniTopics":{"start":"Скачайте официальное приложение для Windows, macOS, Linux или Android в разделе «Приложения» либо подключите iOS / Apple TV по QR-коду в личном кабинете.","billing":"Все тарифы указаны в евро (€) за выбранный период и защищают до 5 устройств одновременно.","trouble":"Войдите в личный кабинет для управления подключёнными устройствами, сброса пароля или отправки обращения в поддержку.","contact":"Свяжитесь с нашей службой поддержки напрямую на вкладке «Поддержка» в личном кабинете или по электронной почте."},"dlCopy":{"label":"ПРИЛОЖЕНИЯ И ЗАГРУЗКИ","titleSuffix":"на ваших устройствах.","intro":"Выберите платформу и скачайте приложение.","download":"Скачать","account":"Открыть личный кабинет","extensions":"Расширения для браузера","platforms":["Windows 10 и 11 · x64","Apple Silicon и Intel","iPhone, iPad и Apple TV","Телефоны и Android TV","Debian и Ubuntu · amd64"],"firefox":"Дополнение Firefox"},"planNamesA":{"trial":"Триал","basic":"Базовый","monthly":"1 месяц","quarterly":"3 месяца","complete":"Полный","yearly":"12 месяцев"},"planNamesB":{"trial":"Триал","monthly":"1 месяц","basic":"1 месяц","quarterly":"3 месяца","yearly":"12 месяцев","complete":"12 месяцев"},"iosQrTitle":"iOS / iPadOS / Apple TV — подписка в 1 клик и QR-код","statusLabels":{"active":"Активна","trial":"Пробный","expired":"Истёк","paused":"Приостановлена","canceled":"Отменена","cancelled":"Отменена","none":"Нет активного тарифа"},"planLabels":{"trial":"Пробный","basic":"Базовый","plus":"Плюс","complete":"Полный","monthly":"1 месяц","quarterly":"3 месяца","yearly":"12 месяцев","1 month":"1 месяц","3 months":"3 месяца","12 months":"12 месяцев"},"tierLabels":{"standard":"стандартный","pro":"про","vip":"VIP","trial":"пробный","basic":"базовый","plus":"плюс","complete":"полный"},"periodLabels":{"trial":"3 дня","basic":"1 мес.","monthly":"1 мес.","quarterly":"3 мес.","plus":"3 мес.","yearly":"12 мес.","complete":"12 мес."}},"de":{"oauthUnavailable":"Anbieter vorübergehend nicht verfügbar. Bitte melden Sie sich per E-Mail an.","oauthNetworkError":"Netzwerkfehler beim Starten von OAuth. Bitte versuchen Sie die Anmeldung per E-Mail.","devNoticeTitle":"Wir befinden uns in der letzten Entwicklungsphase","devNoticeBody":"Ihr Konto ist aktiv! Sobald das Produkt vollständig startet, informieren wir Sie per E-Mail. Sie können bereits unten unsere Android-APK und Apps herunterladen.","downloadApkNow":"Android APK herunterladen","phoneTitleLogin":"Mit Telefonnummer anmelden (SMS)","phoneTitleRegister":"Telefonnummer per SMS bestätigen","phoneTitleLink":"Telefonnummer verknüpfen","phonePlaceholder":"+49 151 23456789","phoneSendCode":"SMS-Code senden","phoneCodePlaceholder":"6-stelliger Code","phoneVerifyBtn":"Code prüfen","phoneVerifiedReady":"✓ Nummer bestätigt — Registrierung abschließen.","phoneLinkedOk":"✓ Telefonnummer mit Konto verknüpft.","consentRequiredSocial":"Bitte stimmen Sie den Nutzungsbedingungen und der Datenschutzrichtlinie zu.","directSupportLabel":"Direkter E-Mail-Support:","myTicketsHeading":"Meine Support-Tickets","writeReplyPlaceholder":"Antwort schreiben...","sendReplyBtn":"Antworten","supportSenderAgent":"Support","supportSenderYou":"Sie","exactMap":{"Signed in as":"Angemeldet als","Overview & Profile":"Übersicht & Profil","Subscription":"Abonnement","Subscription Summary":"Abo-Übersicht","Subscription & Plan":"Abonnement & Tarif","VPN & Servers":"VPN & Server","VPN Key & Available Servers":"VPN-Schlüssel & Server","Devices":"Geräte","Connected Devices":"Verbundene Geräte","Billing":"Abrechnung","Billing History":"Zahlungsverlauf","Security":"Sicherheit","Security & Support":"Sicherheit & Support","Need help?":"Hilfe benötigt?","Contact our support team or manage your account security.":"Kontaktieren Sie unser Support-Team oder verwalten Sie Ihre Kontosicherheit.","Contact Support":"Support kontaktieren","Sign Out":"Abmelden","Display Name":"Anzeigename","Save Profile":"Profil speichern","Current plan":"Aktueller Tarif","Selected Plan":"Gewählter Tarif","Selected plan":"Gewählter Tarif","Continue to Payment":"Weiter zur Zahlung","Continue to payment":"Weiter zur Zahlung","Show":"Anzeigen","Copy":"Kopieren","Location":"Standort","Status":"Status","Ping":"Ping","Protocols":"Protokolle","Device":"Gerät","Platform":"Plattform","Last Active":"Zuletzt aktiv","Action":"Aktion","Revoke All Sessions":"Alle Sitzungen beenden","Current Password":"Aktuelles Passwort","New Password":"Neues Passwort","Confirm New Password":"Neues Passwort bestätigen","Update Password":"Passwort aktualisieren","Support Subject":"Betreff","Message":"Nachricht","Send Support Request":"Anfrage senden","Trial":"Testphase","Basic":"Basis (1 Monat)","3 Months":"3 Monate","Complete":"Komplett (12 Monate)","Choose Trial":"Testphase wählen","Choose Basic":"Basis wählen","Choose 3 Months":"3 Monate wählen","Choose Complete":"Komplett wählen","5 devices":"5 Geräte","Nordel Personal Account":"Persönliches Nordel-Konto","Luni Personal Account":"Persönliches Luni-Konto","N1X Personal Account":"Persönliches N1X-Konto","Kuni Personal Account":"Persönliches Kuni-Konto","· Expires:":"· Läuft ab:","Expires:":"Läuft ab:","Trial — €0":"Testphase — €0","Trial — €1":"Testphase — €1","Basic — €7":"Basis — €7","1 Month — €7":"1 Monat — €7","3 Months — €15":"3 Monate — €15","12 Months — €55":"12 Monate — €55","Complete — €55":"Komplett — €55","Loading servers...":"Server werden geladen...","Loading devices...":"Geräte werden geladen...","Loading payments...":"Zahlungen werden geladen...","3 months":"3 Monate","Choose plan":"Tarif wählen","Email":"E-Mail","Create account":"Konto erstellen","Nordel wishlist":"Nordel-Wunschliste","Continue with Google":"Mit Google fortfahren","Continue with Apple":"Mit Apple fortfahren","Trial - 1 month":"Testphase - 1 Monat","Once for a new user":"Einmalig für neue Nutzer","By continuing, you agree to our":"Indem Sie fortfahren, stimmen Sie unseren","and":"und","Terms of Use":"Nutzungsbedingungen","Privacy Policy":"Datenschutzrichtlinie","you@example.com":"sie@example.com","Alex":"Alex","Email address":"E-Mail-Adresse","Password":"Passwort","Enter your email address":"Geben Sie Ihre E-Mail-Adresse ein","Search for help articles":"Hilfeartikel durchsuchen","Display name":"Anzeigename","Current password":"Aktuelles Passwort","New password (min 8 chars)":"Neues Passwort (min. 8 Zeichen)","Confirm new password":"Neues Passwort bestätigen","Support subject":"Support-Betreff","How can we help?":"Wie können wir helfen?","Date":"Datum","Plan":"Tarif","Amount":"Betrag","expired":"Abgelaufen","Expired":"Abgelaufen","Statuss":"Status","Kod promocyjny":"Aktionscode","Promo code":"Aktionscode","Plan (jeśli wymagany)":"Tarif (falls erforderlich)","Plan (if required)":"Tarif (falls erforderlich)","Csomag (ha szükséges)":"Tarif (falls erforderlich)","Apply Promo & Continue":"Code anwenden & fortfahren","Apply promo code":"Aktionscode anwenden","Verify phone number":"Telefonnummer bestätigen","Support":"Support","Account":"Konto","Overview":"Übersicht","Settings":"Einstellungen","Preferences":"Einstellungen","Help":"Hilfe","Plans":"Tarife","View plans":"Tarife ansehen","Manage subscription":"Abo verwalten","Change plan":"Tarif ändern","Save changes":"Änderungen speichern","Save profile":"Profil speichern","Edit profile":"Profil bearbeiten","Account details":"Kontodetails","Password & Sessions":"Passwort & Sitzungen","Password and sessions":"Passwort & Sitzungen","Revoke all sessions":"Alle Sitzungen beenden","Update password":"Passwort aktualisieren","Support request":"Support-Anfrage","Send support request":"Anfrage senden","Contact support":"Support kontaktieren","Next renewal":"Nächste Verlängerung","Price":"Preis","Billing period":"Abrechnungszeitraum","Renewal":"Verlängerung","Log out":"Abmelden","Sign out":"Abmelden","active":"Aktiv","Active":"Aktiv","trial":"Testversion","none":"Kein aktiver Tarif","paused":"Pausiert","Paused":"Pausiert","canceled":"Gekündigt","Canceled":"Gekündigt","Apply":"Anwenden","Continue to checkout":"Weiter zur Zahlung","Legal":"Rechtliches","No servers available for this subscription.":"Für dieses Abonnement sind keine Server verfügbar.","No devices connected.":"Keine verbundenen Geräte.","No devices connected yet.":"Noch keine verbundenen Geräte.","No payments yet.":"Noch keine Zahlungen.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — 1-Klick-Abo & QR-Code"},"signInLabel":"Anmelden","createAccountLabel":"Konto erstellen","accountLabel":"Konto","menuLabel":"Menü","languageLabel":"Sprache","officialBuilds":"Offizielle Versionen","promoHeading":"Aktionscode","promoPlanLabel":"Tarif (falls erforderlich)","promoApplyBtn":"Anwenden","promoCheckoutBtn":"Weiter zur Zahlung","kuniTopics":{"start":"Lade die offizielle App für Windows, macOS, Linux oder Android im Bereich Apps herunter oder importiere iOS/Apple TV per QR-Code im Konto.","billing":"Alle Tarife werden in EUR (€) für die gewählte Laufzeit abgerechnet und schützen bis zu 5 Geräte gleichzeitig.","trouble":"Melde dich in deinem Konto an, um Geräte zu verwalten, dein Passwort zurückzusetzen oder ein Support-Ticket zu senden.","contact":"Kontaktiere unser Support-Team direkt über den Tab Support in deinem Konto oder per E-Mail."},"dlCopy":{"label":"APPS UND DOWNLOADS","titleSuffix":"auf deinen Geräten.","intro":"Wähle deine Plattform und lade die App herunter.","download":"Herunterladen","account":"Konto öffnen","extensions":"Browser-Erweiterungen","platforms":["Windows 10 und 11 · x64","Apple Silicon und Intel","iPhone, iPad und Apple TV","Smartphones und Android TV","Debian und Ubuntu · amd64"],"firefox":"Firefox-Add-on"},"planNamesA":{"trial":"Testversion","basic":"Basis","monthly":"1 Monat","quarterly":"3 Monate","complete":"Komplett","yearly":"12 Monate"},"planNamesB":{"trial":"Testversion","monthly":"1 Monat","basic":"1 Monat","quarterly":"3 Monate","yearly":"12 Monate","complete":"12 Monate"},"iosQrTitle":"iOS / iPadOS / Apple TV — 1-Klick-Abo & QR-Code","statusLabels":{"active":"Aktiv","trial":"Testphase","expired":"Abgelaufen","paused":"Pausiert","canceled":"Gekündigt","cancelled":"Gekündigt","none":"Kein aktiver Tarif"},"planLabels":{"trial":"Testphase","basic":"Basis","plus":"Plus","complete":"Komplett","monthly":"1 Monat","quarterly":"3 Monate","yearly":"12 Monate","1 month":"1 Monat","3 months":"3 Monate","12 months":"12 Monate"},"tierLabels":{"standard":"Standard","pro":"Pro","vip":"VIP","trial":"Test","basic":"Basis","plus":"Plus","complete":"Komplett"},"periodLabels":{"trial":"3 Tage","basic":"1 Monat","monthly":"1 Monat","quarterly":"3 Monate","plus":"3 Monate","yearly":"12 Monate","complete":"12 Monate"}},"pl":{"oauthUnavailable":"Dostawca jest tymczasowo niedostępny. Zaloguj się przez e-mail.","oauthNetworkError":"Błąd sieci podczas uruchamiania OAuth. Spróbuj zalogować się przez e-mail.","devNoticeTitle":"Jesteśmy na końcowym etapie prac","devNoticeBody":"Twoje konto jest aktywne! Powiadomimy Cię e-mailem o pełnym starcie usługi. Już teraz możesz pobrać plik Android APK poniżej.","downloadApkNow":"Pobierz Android APK","phoneTitleLogin":"Zaloguj się numerem telefonu (SMS)","phoneTitleRegister":"Potwierdź numer telefonu (SMS)","phoneTitleLink":"Powiąż numer telefonu","phonePlaceholder":"+48 500 100 200","phoneSendCode":"Wyślij kod SMS","phoneCodePlaceholder":"6-cyfrowy kod","phoneVerifyBtn":"Potwierdź","phoneVerifiedReady":"✓ Numer potwierdzony.","phoneLinkedOk":"✓ Numer telefonu powiązany.","consentRequiredSocial":"Zaakceptuj Regulamin i Politykę prywatności przed rejestracją.","directSupportLabel":"Kontakt e-mail wsparcia:","myTicketsHeading":"Moje zgłoszenia wsparcia","writeReplyPlaceholder":"Napisz odpowiedź...","sendReplyBtn":"Wyślij","supportSenderAgent":"Wsparcie","supportSenderYou":"Ty","exactMap":{"Signed in as":"Zalogowano jako","Overview & Profile":"Przegląd i profil","Subscription":"Subskrypcja","Subscription Summary":"Podsumowanie planu","Subscription & Plan":"Subskrypcja i plan","VPN & Servers":"VPN i serwery","VPN Key & Available Servers":"Klucz VPN i serwery","Devices":"Urządzenia","Connected Devices":"Połączone urządzenia","Billing":"Płatności","Security":"Bezpieczeństwo","Security & Support":"Bezpieczeństwo i wsparcie","Contact Support":"Kontakt ze wsparciem","Sign Out":"Wyloguj się","Trial":"Okres próbny","Basic":"Podstawowy","3 Months":"3 miesiące","Complete":"Pełny (12 mies.)","5 devices":"5 urządzeń","Nordel Personal Account":"Konto osobiste Nordel","Luni Personal Account":"Konto osobiste Luni","N1X Personal Account":"Konto osobiste N1X","Kuni Personal Account":"Konto osobiste Kuni","· Expires:":"· Wygasa:","Expires:":"Wygasa:","Trial — €0":"Próbny — €0","Trial — €1":"Próbny — €1","Basic — €7":"Podstawowy — €7","1 Month — €7":"1 miesiąc — €7","3 Months — €15":"3 miesiące — €15","12 Months — €55":"12 miesięcy — €55","Complete — €55":"Pełny — €55","Loading servers...":"Ładowanie serwerów...","Loading devices...":"Ładowanie urządzeń...","Loading payments...":"Ładowanie płatności...","3 months":"3 miesiące","Choose plan":"Wybierz plan","Email":"Email","Create account":"Utwórz konto","Nordel wishlist":"Lista życzeń Nordel","Continue with Google":"Kontynuuj przez Google","Continue with Apple":"Kontynuuj przez Apple","Trial - 1 month":"Próbny - 1 miesiąc","Once for a new user":"Jednorazowo dla nowego użytkownika","By continuing, you agree to our":"Kontynuując, akceptujesz nasze","and":"oraz","Terms of Use":"Warunki korzystania","Privacy Policy":"Politykę prywatności","you@example.com":"ty@example.com","Alex":"Aleks","Email address":"Adres e-mail","Password":"Hasło","Enter your email address":"Wpisz swój adres e-mail","Search for help articles":"Szukaj artykułów pomocy","Display name":"Wyświetlana nazwa","Current password":"Obecne hasło","New password (min 8 chars)":"Nowe hasło (min. 8 znaków)","Confirm new password":"Potwierdź nowe hasło","Support subject":"Temat zgłoszenia","How can we help?":"W czym możemy pomóc?","Billing History":"Historia płatności","Need help?":"Potrzebujesz pomocy?","Contact our support team or manage your account security.":"Skontaktuj się z naszym wsparciem lub zarządzaj bezpieczeństwem konta.","Display Name":"Wyświetlana nazwa","Save Profile":"Zapisz profil","Current plan":"Aktualny plan","Selected Plan":"Wybrany plan","Selected plan":"Wybrany plan","Continue to Payment":"Przejdź do płatności","Continue to payment":"Przejdź do płatności","Show":"Pokaż","Copy":"Kopiuj","Location":"Lokalizacja","Status":"Status","Ping":"Ping","Protocols":"Protokoły","Device":"Urządzenie","Platform":"Platforma","Last Active":"Ostatnia aktywność","Action":"Akcja","Date":"Data","Plan":"Plan","Amount":"Kwota","Revoke All Sessions":"Wyloguj wszystkie sesje","Current Password":"Obecne hasło","New Password":"Nowe hasło","Confirm New Password":"Potwierdź nowe hasło","Update Password":"Zaktualizuj hasło","Support Subject":"Temat zgłoszenia","Message":"Wiadomość","Send Support Request":"Wyślij zgłoszenie","Choose Trial":"Wybierz próbny","Choose Basic":"Wybierz podstawowy","Choose 3 Months":"Wybierz 3 miesiące","Choose Complete":"Wybierz pełny","expired":"Wygasła","Expired":"Wygasła","Statuss":"Status","Kod promocyjny":"Kod promocyjny","Promo code":"Kod promocyjny","Plan (jeśli wymagany)":"Plan (jeśli wymagany)","Plan (if required)":"Plan (jeśli wymagany)","Csomag (ha szükséges)":"Plan (jeśli wymagany)","Apply Promo & Continue":"Zastosuj kod i kontynuuj","Apply promo code":"Zastosuj kod promocyjny","Verify phone number":"Zweryfikuj numer telefonu","Support":"Wsparcie","Account":"Konto","Overview":"Przegląd","Settings":"Ustawienia","Preferences":"Preferencje","Help":"Pomoc","Plans":"Plany","View plans":"Zobacz plany","Manage subscription":"Zarządzaj subskrypcją","Change plan":"Zmień plan","Save changes":"Zapisz zmiany","Save profile":"Zapisz profil","Edit profile":"Edytuj profil","Account details":"Szczegóły konta","Password & Sessions":"Hasło i sesje","Password and sessions":"Hasło i sesje","Revoke all sessions":"Wyloguj ze wszystkich sesji","Update password":"Zaktualizuj hasło","Support request":"Zgłoszenie do wsparcia","Send support request":"Wyślij zgłoszenie","Contact support":"Skontaktuj się ze wsparciem","Next renewal":"Następne odnowienie","Price":"Cena","Billing period":"Okres rozliczeniowy","Renewal":"Odnowienie","Log out":"Wyloguj się","Sign out":"Wyloguj się","active":"Aktywna","Active":"Aktywna","trial":"Okres próbny","none":"Brak aktywnego planu","paused":"Wstrzymana","Paused":"Wstrzymana","canceled":"Anulowana","Canceled":"Anulowana","Apply":"Zastosuj","Continue to checkout":"Przejdź do płatności","Legal":"Informacje prawne","No servers available for this subscription.":"Brak dostępnych serwerów dla tej subskrypcji.","No devices connected.":"Brak połączonych urządzeń.","No devices connected yet.":"Brak połączonych urządzeń.","No payments yet.":"Brak płatności.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — subskrypcja 1 kliknięciem i kod QR"},"signInLabel":"Zaloguj się","createAccountLabel":"Utwórz konto","accountLabel":"Konto","menuLabel":"Menu","languageLabel":"Język","officialBuilds":"Oficjalne wersje","promoHeading":"Kod promocyjny","promoPlanLabel":"Plan (jeśli wymagany)","promoApplyBtn":"Zastosuj","promoCheckoutBtn":"Przejdź do płatności","kuniTopics":{"start":"Pobierz oficjalną aplikację dla Windows, macOS, Linux lub Android w sekcji Aplikacje albo zaimportuj konfigurację iOS/Apple TV kodem QR na koncie.","billing":"Wszystkie plany są rozliczane w EUR (€) za wybrany okres i chronią do 5 urządzeń jednocześnie.","trouble":"Zaloguj się na swoje konto, aby zarządzać urządzeniami, zresetować hasło lub wysłać zgłoszenie do wsparcia.","contact":"Skontaktuj się z naszym zespołem wsparcia bezpośrednio w zakładce Wsparcie na koncie lub mailowo."},"dlCopy":{"label":"APLIKACJE I POBIERANIE","titleSuffix":"na Twoich urządzeniach.","intro":"Wybierz platformę i pobierz aplikację.","download":"Pobierz","account":"Otwórz konto","extensions":"Rozszerzenia przeglądarki","platforms":["Windows 10 i 11 · x64","Apple Silicon i Intel","iPhone, iPad i Apple TV","Telefony i Android TV","Debian i Ubuntu · amd64"],"firefox":"Dodatek do Firefox"},"planNamesA":{"trial":"Okres próbny","basic":"Podstawowy","monthly":"1 miesiąc","quarterly":"3 miesiące","complete":"Pełny","yearly":"12 miesięcy"},"planNamesB":{"trial":"Okres próbny","monthly":"1 miesiąc","basic":"1 miesiąc","quarterly":"3 miesiące","yearly":"12 miesięcy","complete":"12 miesięcy"},"iosQrTitle":"iOS / iPadOS / Apple TV — subskrypcja 1 kliknięciem i kod QR","statusLabels":{"active":"Aktywna","trial":"Okres próbny","expired":"Wygasła","paused":"Wstrzymana","canceled":"Anulowana","cancelled":"Anulowana","none":"Brak aktywnego planu"},"planLabels":{"trial":"Okres próbny","basic":"Podstawowy","plus":"Plus","complete":"Pełny","monthly":"1 miesiąc","quarterly":"3 miesiące","yearly":"12 miesięcy","1 month":"1 miesiąc","3 months":"3 miesiące","12 months":"12 miesięcy"},"tierLabels":{"standard":"standardowy","pro":"pro","vip":"VIP","trial":"próbny","basic":"podstawowy","plus":"plus","complete":"pełny"},"periodLabels":{"trial":"3 dni","basic":"1 mies.","monthly":"1 mies.","quarterly":"3 mies.","plus":"3 mies.","yearly":"12 mies.","complete":"12 mies."}},"uk":{"oauthUnavailable":"Провайдер тимчасово недоступний. Увійдіть через Email.","oauthNetworkError":"Помилка мережі під час запуску OAuth. Спробуйте вхід через Email.","devNoticeTitle":"Ми на завершальному етапі розробки","devNoticeBody":"Ваш акаунт створено! Ми повідомимо вас електронною поштою про повний запуск. Уже зараз можна завантажити Android APK нижче.","downloadApkNow":"Завантажити Android APK","phoneTitleLogin":"Увійти за номером телефону (SMS)","phoneTitleRegister":"Підтвердити номер телефону (SMS)","phoneTitleLink":"Прив'язати номер телефону","phonePlaceholder":"+380 50 123 4567","phoneSendCode":"Надіслати SMS-код","phoneCodePlaceholder":"6-значний код","phoneVerifyBtn":"Підтвердити","phoneVerifiedReady":"✓ Номер підтверджено.","phoneLinkedOk":"✓ Номер прив'язано до акаунта.","consentRequiredSocial":"Будь ласка, прийміть Умови використання та Політику конфіденційності.","directSupportLabel":"Пошта підтримки:","myTicketsHeading":"Мої звернення в підтримку","writeReplyPlaceholder":"Написати відповідь...","sendReplyBtn":"Надіслати","supportSenderAgent":"Підтримка","supportSenderYou":"Ви","exactMap":{"Signed in as":"Ви увійшли як","Overview & Profile":"Огляд і профіль","Subscription":"Підписка","Subscription Summary":"Зведення підписки","Subscription & Plan":"Підписка і тариф","VPN & Servers":"VPN і сервери","VPN Key & Available Servers":"VPN-ключ і сервери","Devices":"Пристрої","Connected Devices":"Підключені пристрої","Billing":"Платежі","Security":"Безпека","Security & Support":"Безпека та підтримка","Contact Support":"Зв'язатися з підтримкою","Sign Out":"Вийти","Trial":"Пробний","Basic":"Базовий","3 Months":"3 місяці","Complete":"Повний (12 міс.)","5 devices":"5 пристроїв","Nordel Personal Account":"Особистий кабінет Nordel","Luni Personal Account":"Особистий кабінет Luni","N1X Personal Account":"Особистий кабінет N1X","Kuni Personal Account":"Особистий кабінет Kuni","· Expires:":"· Діє до:","Expires:":"Діє до:","Trial — €0":"Пробний — €0","Trial — €1":"Пробний — €1","Basic — €7":"Базовий — €7","1 Month — €7":"1 місяць — €7","3 Months — €15":"3 місяці — €15","12 Months — €55":"12 місяців — €55","Complete — €55":"Повний — €55","Loading servers...":"Завантаження серверів...","Loading devices...":"Завантаження пристроїв...","Loading payments...":"Завантаження платежів...","3 months":"3 місяці","Choose plan":"Обрати тариф","Email":"Email","Create account":"Створити акаунт","Nordel wishlist":"Список очікування Nordel","Continue with Google":"Продовжити з Google","Continue with Apple":"Продовжити з Apple","Trial - 1 month":"Пробний - 1 місяць","Once for a new user":"Один раз для нового користувача","By continuing, you agree to our":"Продовжуючи, ви погоджуєтеся з нашими","and":"та","Terms of Use":"Умовами використання","Privacy Policy":"Політикою конфіденційності","you@example.com":"you@example.com","Alex":"Олексій","Email address":"Електронна пошта","Password":"Пароль","Enter your email address":"Введіть вашу електронну пошту","Search for help articles":"Пошук статей довідки","Display name":"Відображуване ім'я","Current password":"Поточний пароль","New password (min 8 chars)":"Новий пароль (мін. 8 символів)","Confirm new password":"Підтвердіть новий пароль","Support subject":"Тема звернення","How can we help?":"Чим ми можемо допомогти?","Billing History":"Історія платежів","Need help?":"Потрібна допомога?","Contact our support team or manage your account security.":"Зверніться до нашої підтримки або керуйте безпекою акаунта.","Display Name":"Відображуване ім'я","Save Profile":"Зберегти профіль","Current plan":"Поточний тариф","Selected Plan":"Обраний тариф","Selected plan":"Обраний тариф","Continue to Payment":"Перейти до оплати","Continue to payment":"Перейти до оплати","Show":"Показати","Copy":"Копіювати","Location":"Локація","Status":"Статус","Ping":"Пінг","Protocols":"Протоколи","Device":"Пристрій","Platform":"Платформа","Last Active":"Остання активність","Action":"Дія","Date":"Дата","Plan":"Тариф","Amount":"Сума","Revoke All Sessions":"Завершити всі сесії","Current Password":"Поточний пароль","New Password":"Новий пароль","Confirm New Password":"Підтвердіть новий пароль","Update Password":"Оновити пароль","Support Subject":"Тема звернення","Message":"Повідомлення","Send Support Request":"Надіслати звернення","Choose Trial":"Обрати пробний","Choose Basic":"Обрати базовий","Choose 3 Months":"Обрати 3 місяці","Choose Complete":"Обрати повний","expired":"Закінчився","Expired":"Закінчився","Statuss":"Статус","Kod promocyjny":"Промокод","Promo code":"Промокод","Plan (jeśli wymagany)":"Тариф (якщо потрібен)","Plan (if required)":"Тариф (якщо потрібен)","Csomag (ha szükséges)":"Тариф (якщо потрібен)","Apply Promo & Continue":"Застосувати промокод і продовжити","Apply promo code":"Застосувати промокод","Verify phone number":"Підтвердити номер телефону","Support":"Підтримка","Account":"Акаунт","Overview":"Огляд","Settings":"Налаштування","Preferences":"Налаштування","Help":"Допомога","Plans":"Тарифи","View plans":"Переглянути тарифи","Manage subscription":"Керувати підпискою","Change plan":"Змінити тариф","Save changes":"Зберегти зміни","Save profile":"Зберегти профіль","Edit profile":"Редагувати профіль","Account details":"Дані акаунта","Password & Sessions":"Пароль і сесії","Password and sessions":"Пароль і сесії","Revoke all sessions":"Завершити всі сесії","Update password":"Оновити пароль","Support request":"Запит у підтримку","Send support request":"Надіслати запит","Contact support":"Зв’язатися з підтримкою","Next renewal":"Наступне продовження","Price":"Ціна","Billing period":"Період оплати","Renewal":"Продовження","Log out":"Вийти","Sign out":"Вийти","active":"Активна","Active":"Активна","trial":"Тріал","none":"Немає активного тарифу","paused":"Призупинена","Paused":"Призупинена","canceled":"Скасована","Canceled":"Скасована","Apply":"Застосувати","Continue to checkout":"Перейти до оплати","Legal":"Правова інформація","No servers available for this subscription.":"Немає доступних серверів для цієї підписки.","No devices connected.":"Немає підключених пристроїв.","No devices connected yet.":"Поки немає підключених пристроїв.","No payments yet.":"Платежів поки немає.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — підписка в 1 клік та QR-код"},"signInLabel":"Увійти","createAccountLabel":"Створити акаунт","accountLabel":"Акаунт","menuLabel":"Меню","languageLabel":"Мова","officialBuilds":"Офіційні збірки","promoHeading":"Промокод","promoPlanLabel":"Тариф (за потреби)","promoApplyBtn":"Застосувати","promoCheckoutBtn":"Перейти до оплати","kuniTopics":{"start":"Завантажте офіційний застосунок для Windows, macOS, Linux або Android у розділі «Застосунки» або імпортуйте iOS/Apple TV за QR-кодом у кабінеті.","billing":"Усі тарифи вказані в EUR (€) за обраний термін і захищають до 5 пристроїв одночасно.","trouble":"Увійдіть в особистий кабінет, щоб керувати пристроями, скинути пароль або надіслати звернення до підтримки.","contact":"Зв’яжіться зі службою підтримки на вкладці «Підтримка» в особистому кабінеті або електронною поштою."},"dlCopy":{"label":"ЗАСТОСУНКИ Й ЗАВАНТАЖЕННЯ","titleSuffix":"на ваших пристроях.","intro":"Виберіть платформу й завантажте застосунок.","download":"Завантажити","account":"Відкрити обліковий запис","extensions":"Розширення для браузера","platforms":["Windows 10 і 11 · x64","Apple Silicon і Intel","iPhone, iPad і Apple TV","Телефони й Android TV","Debian і Ubuntu · amd64"],"firefox":"Доповнення для Firefox"},"planNamesA":{"trial":"Тріал","basic":"Базовий","monthly":"1 місяць","quarterly":"3 місяці","complete":"Повний","yearly":"12 місяців"},"planNamesB":{"trial":"Тріал","monthly":"1 місяць","basic":"1 місяць","quarterly":"3 місяці","yearly":"12 місяців","complete":"12 місяців"},"iosQrTitle":"iOS / iPadOS / Apple TV — підписка в 1 клік та QR-код","statusLabels":{"active":"Активна","trial":"Пробний","expired":"Закінчився","paused":"Призупинена","canceled":"Скасована","cancelled":"Скасована","none":"Немає активного тарифу"},"planLabels":{"trial":"Пробний","basic":"Базовий","plus":"Плюс","complete":"Повний","monthly":"1 місяць","quarterly":"3 місяці","yearly":"12 місяців","1 month":"1 місяць","3 months":"3 місяці","12 months":"12 місяців"},"tierLabels":{"standard":"стандартний","pro":"про","vip":"VIP","trial":"пробний","basic":"базовий","plus":"плюс","complete":"повний"},"periodLabels":{"trial":"3 дні","basic":"1 міс.","monthly":"1 міс.","quarterly":"3 міс.","plus":"3 міс.","yearly":"12 міс.","complete":"12 міс."}},"lt":{"oauthUnavailable":"Teikėjas laikinai nepasiekiamas. Prisijunkite el. paštu.","oauthNetworkError":"Tinklo klaida paleidžiant OAuth. Bandykite prisijungti el. paštu.","devNoticeTitle":"Esame paskutiniame kūrimo etape","devNoticeBody":"Jūsų paskyra sukurta! Apie pilną paleidimą pranešime el. paštu. Jau dabar galite atsisiųsti Android APK žemiau.","downloadApkNow":"Atsisiųsti Android APK","phoneTitleLogin":"Prisijungti telefono numeriu (SMS)","phoneTitleRegister":"Patvirtinti telefono numerį (SMS)","phoneTitleLink":"Susieti telefono numerį","phonePlaceholder":"+370 600 12345","phoneSendCode":"Siųsti SMS kodą","phoneCodePlaceholder":"6 skaitmenų kodas","phoneVerifyBtn":"Patvirtinti","phoneVerifiedReady":"✓ Numeris patvirtintas.","phoneLinkedOk":"✓ Numeris susietas.","consentRequiredSocial":"Prašome sutikti su Naudojimo sąlygomis ir Privatumo politika.","directSupportLabel":"Pagalbos el. paštas:","myTicketsHeading":"Mano užklausos","writeReplyPlaceholder":"Rašyti atsakymą...","sendReplyBtn":"Siųsti","supportSenderAgent":"Pagalba","supportSenderYou":"Jūs","exactMap":{"Overview & Profile":"Apžvalga ir profilis","Subscription":"Prenumerata","VPN & Servers":"VPN ir serveriai","Devices":"Įrenginiai","Security":"Saugumas","Security & Support":"Saugumas ir pagalba","Contact Support":"Susisiekti su pagalba","Sign Out":"Atsijungti","Trial":"Bandomasis","Basic":"Bazinis","3 Months":"3 mėnesiai","Complete":"Pilnas (12 mėn.)","Nordel Personal Account":"Nordel asmeninė paskyra","Luni Personal Account":"Luni asmeninė paskyra","N1X Personal Account":"N1X asmeninė paskyra","Kuni Personal Account":"Kuni asmeninė paskyra","· Expires:":"· Galioja iki:","Expires:":"Galioja iki:","Trial — €0":"Bandomasis — €0","Trial — €1":"Bandomasis — €1","Basic — €7":"Bazinis — €7","1 Month — €7":"1 mėnuo — €7","3 Months — €15":"3 mėnesiai — €15","12 Months — €55":"12 mėnesių — €55","Complete — €55":"Pilnas — €55","Loading servers...":"Kraunami serveriai...","Loading devices...":"Kraunami įrenginiai...","Loading payments...":"Kraunami mokėjimai...","3 months":"3 mėnesiai","Choose plan":"Pasirinkti planą","Email":"El. paštas","Create account":"Sukurti paskyrą","Nordel wishlist":"Nordel laukiančiųjų sąrašas","Continue with Google":"Tęsti su Google","Continue with Apple":"Tęsti su Apple","Trial - 1 month":"Bandomasis - 1 mėnuo","Once for a new user":"Vieną kartą naujam vartotojui","By continuing, you agree to our":"Tęsdami sutinkate su mūsų","and":"ir","Terms of Use":"Naudojimo sąlygomis","Privacy Policy":"Privatumo politika","you@example.com":"jus@example.com","Alex":"Aleksas","Email address":"El. pašto adresas","Password":"Slaptažodis","Enter your email address":"Įveskite savo el. pašto adresą","Search for help articles":"Ieškoti pagalbos straipsnių","Display name":"Rodomas vardas","Current password":"Dabartinis slaptažodis","New password (min 8 chars)":"Naujas slaptažodis (min. 8 simb.)","Confirm new password":"Patvirtinkite naują slaptažodį","Support subject":"Pagalbos tema","How can we help?":"Kaip galime padėti?","Signed in as":"Prisijungta kaip","Subscription Summary":"Prenumeratos suvestinė","Subscription & Plan":"Prenumerata ir planas","VPN Key & Available Servers":"VPN raktas ir galimi serveriai","Connected Devices":"Prijungti įrenginiai","Billing":"Mokėjimai","Billing History":"Mokėjimų istorija","Need help?":"Reikia pagalbos?","Contact our support team or manage your account security.":"Susisiekite su palaikymo komanda arba tvarkykite paskyros saugumą.","Display Name":"Rodomas vardas","Save Profile":"Išsaugoti profilį","Current plan":"Dabartinis planas","Selected Plan":"Pasirinktas planas","Selected plan":"Pasirinktas planas","Continue to Payment":"Tęsti apmokėjimą","Continue to payment":"Tęsti apmokėjimą","Show":"Rodyti","Copy":"Kopijuoti","Location":"Vieta","Status":"Būsena","Ping":"Vėlinimas","Protocols":"Protokolai","Device":"Įrenginys","Platform":"Platforma","Last Active":"Paskutinis aktyvumas","Action":"Veiksmas","Date":"Data","Plan":"Planas","Amount":"Suma","Revoke All Sessions":"Atšaukti visas sesijas","Current Password":"Dabartinis slaptažodis","New Password":"Naujas slaptažodis","Confirm New Password":"Patvirtinkite naują slaptažodį","Update Password":"Atnaujinti slaptažodį","Support Subject":"Pagalbos tema","Message":"Žinutė","Send Support Request":"Siųsti užklausą","Choose Trial":"Pasirinkti bandomąjį","Choose Basic":"Pasirinkti bazinį","Choose 3 Months":"Pasirinkti 3 mėnesius","Choose Complete":"Pasirinkti pilną","5 devices":"5 įrenginiai","expired":"Pasibaigė","Expired":"Pasibaigė","Statuss":"Būsena","Kod promocyjny":"Nuolaidos kodas","Promo code":"Nuolaidos kodas","Plan (jeśli wymagany)":"Planas (jei reikia)","Plan (if required)":"Planas (jei reikia)","Csomag (ha szükséges)":"Planas (jei reikia)","Apply Promo & Continue":"Pritaikyti kodą ir tęsti","Apply promo code":"Pritaikyti nuolaidos kodą","Verify phone number":"Patvirtinti telefono numerį","Support":"Pagalba","Account":"Paskyra","Overview":"Apžvalga","Settings":"Nustatymai","Preferences":"Nuostatos","Help":"Pagalba","Plans":"Planai","View plans":"Peržiūrėti planus","Manage subscription":"Tvarkyti prenumeratą","Change plan":"Keisti planą","Save changes":"Išsaugoti pakeitimus","Save profile":"Išsaugoti profilį","Edit profile":"Redaguoti profilį","Account details":"Paskyros duomenys","Password & Sessions":"Slaptažodis ir sesijos","Password and sessions":"Slaptažodis ir sesijos","Revoke all sessions":"Atšaukti visas sesijas","Update password":"Atnaujinti slaptažodį","Support request":"Pagalbos užklausa","Send support request":"Siųsti užklausą","Contact support":"Susisiekti su pagalba","Next renewal":"Kitas pratęsimas","Price":"Kaina","Billing period":"Atsiskaitymo laikotarpis","Renewal":"Pratęsimas","Log out":"Atsijungti","Sign out":"Atsijungti","active":"Aktyvi","Active":"Aktyvi","trial":"Bandomasis","none":"Nėra aktyvaus plano","paused":"Pristabdyta","Paused":"Pristabdyta","canceled":"Atšaukta","Canceled":"Atšaukta","Apply":"Pritaikyti","Continue to checkout":"Pereiti prie mokėjimo","Legal":"Teisinė informacija","No servers available for this subscription.":"Šiai prenumeratai nėra prieinamų serverių.","No devices connected.":"Nėra prijungtų įrenginių.","No devices connected yet.":"Kol kas nėra prijungtų įrenginių.","No payments yet.":"Mokėjimų dar nėra.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — prenumerata 1 spustelėjimu ir QR kodas"},"signInLabel":"Prisijungti","createAccountLabel":"Sukurti paskyrą","accountLabel":"Paskyra","menuLabel":"Meniu","languageLabel":"Kalba","officialBuilds":"Oficialios versijos","promoHeading":"Nuolaidos kodas","promoPlanLabel":"Planas (jei būtinas)","promoApplyBtn":"Pritaikyti","promoCheckoutBtn":"Pereiti prie mokėjimo","kuniTopics":{"start":"Atsisiųskite oficialią programą Windows, macOS, Linux ar Android skiltyje Programos arba importuokite iOS/Apple TV QR kodu paskyroje.","billing":"Visų planų kainos nurodytos EUR (€) pasirinktam laikotarpiui ir apsaugo iki 5 įrenginių vienu metu.","trouble":"Prisijunkite prie paskyros, kad tvarkytumėte įrenginius, iš naujo nustatytumėte slaptažodį arba pateiktumėte užklausą pagalbai.","contact":"Susisiekite su pagalbos komanda tiesiogiai paskyros skirtuke Pagalba arba el. paštu."},"dlCopy":{"label":"PROGRAMĖLĖS IR ATSISIUNTIMAI","titleSuffix":"jūsų įrenginiuose.","intro":"Pasirinkite platformą ir atsisiųskite programėlę.","download":"Atsisiųsti","account":"Atidaryti paskyrą","extensions":"Naršyklės plėtiniai","platforms":["Windows 10 ir 11 · x64","Apple Silicon ir Intel","iPhone, iPad ir Apple TV","Telefonai ir „Android TV“","Debian ir Ubuntu · amd64"],"firefox":"„Firefox“ priedas"},"planNamesA":{"trial":"Bandomasis","basic":"Bazinis","monthly":"1 mėnuo","quarterly":"3 mėnesiai","complete":"Pilnas","yearly":"12 mėnesių"},"planNamesB":{"trial":"Bandomasis","monthly":"1 mėnuo","basic":"1 mėnuo","quarterly":"3 mėnesiai","yearly":"12 mėnesių","complete":"12 mėnesių"},"iosQrTitle":"iOS / iPadOS / Apple TV — prenumerata 1 spustelėjimu ir QR kodas","statusLabels":{"active":"Aktyvi","trial":"Bandomasis","expired":"Pasibaigė","paused":"Pristabdyta","canceled":"Atšaukta","cancelled":"Atšaukta","none":"Nėra aktyvaus plano"},"planLabels":{"trial":"Bandomasis","basic":"Bazinis","plus":"Plius","complete":"Pilnas","monthly":"1 mėnuo","quarterly":"3 mėnesiai","yearly":"12 mėnesių","1 month":"1 mėnuo","3 months":"3 mėnesiai","12 months":"12 mėnesių"},"tierLabels":{"standard":"standartinis","pro":"pro","vip":"VIP","trial":"bandomasis","basic":"bazinis","plus":"plius","complete":"pilnas"},"periodLabels":{"trial":"3 d.","basic":"1 mėn.","monthly":"1 mėn.","quarterly":"3 mėn.","plus":"3 mėn.","yearly":"12 mėn.","complete":"12 mėn."}},"tr":{"oauthUnavailable":"Sağlayıcı geçici olarak kullanılamıyor. Lütfen E-posta ile giriş yapın.","oauthNetworkError":"OAuth başlatılırken ağ hatası. Lütfen E-posta ile giriş yapmayı deneyin.","devNoticeTitle":"Geliştirmenin son aşamasındayız","devNoticeBody":"Hesabınız oluşturuldu! Tam sürüm hazır olduğunda e-posta ile bilgilendireceğiz. Android APK dosyasını şimdiden indirebilirsiniz.","downloadApkNow":"Android APK İndir","phoneTitleLogin":"Telefon numarasıyla giriş (SMS)","phoneTitleRegister":"Telefon numarasını doğrula (SMS)","phoneTitleLink":"Telefon numarası bağla","phonePlaceholder":"+90 532 123 4567","phoneSendCode":"SMS kodu gönder","phoneCodePlaceholder":"6 haneli kod","phoneVerifyBtn":"Doğrula","phoneVerifiedReady":"✓ Numara doğrulandı.","phoneLinkedOk":"✓ Numara hesaba bağlandı.","consentRequiredSocial":"Lütfen Kullanım Koşulları ve Gizlilik Politikasını kabul edin.","directSupportLabel":"Destek e-postası:","myTicketsHeading":"Destek Taleplerim","writeReplyPlaceholder":"Yanıt yazın...","sendReplyBtn":"Gönder","supportSenderAgent":"Destek","supportSenderYou":"Siz","exactMap":{"Overview & Profile":"Genel Bakış ve Profil","Subscription":"Abonelik","VPN & Servers":"VPN ve Sunucular","Devices":"Cihazlar","Security":"Güvenlik","Security & Support":"Güvenlik ve Destek","Contact Support":"Destekle İletişim","Sign Out":"Çıkış Yap","Trial":"Deneme","Basic":"Temel","3 Months":"3 Ay","Complete":"Tam (12 Ay)","Nordel Personal Account":"Nordel Kişisel Hesap","Luni Personal Account":"Luni Kişisel Hesap","N1X Personal Account":"N1X Kişisel Hesap","Kuni Personal Account":"Kuni Kişisel Hesap","· Expires:":"· Bitiş:","Expires:":"Bitiş:","Trial — €0":"Deneme — €0","Trial — €1":"Deneme — €1","Basic — €7":"Temel — €7","1 Month — €7":"1 Ay — €7","3 Months — €15":"3 Ay — €15","12 Months — €55":"12 Ay — €55","Complete — €55":"Tam — €55","Loading servers...":"Sunucular yükleniyor...","Loading devices...":"Cihazlar yükleniyor...","Loading payments...":"Ödemeler yükleniyor...","3 months":"3 ay","Choose plan":"Plan seç","Email":"E-posta","Create account":"Hesap oluştur","Nordel wishlist":"Nordel bekleme listesi","Continue with Google":"Google ile devam et","Continue with Apple":"Apple ile devam et","Trial - 1 month":"Deneme - 1 ay","Once for a new user":"Yeni kullanıcı için bir kez","By continuing, you agree to our":"Devam ederek şunları kabul etmiş olursunuz:","and":"ve","Terms of Use":"Kullanım Koşulları","Privacy Policy":"Gizlilik Politikası","you@example.com":"siz@example.com","Alex":"Ali","Email address":"E-posta adresi","Password":"Şifre","Enter your email address":"E-posta adresinizi girin","Search for help articles":"Yardım makalelerinde ara","Display name":"Görünen ad","Current password":"Mevcut şifre","New password (min 8 chars)":"Yeni şifre (en az 8 karakter)","Confirm new password":"Yeni şifreyi onayla","Support subject":"Destek konusu","How can we help?":"Nasıl yardımcı olabiliriz?","Signed in as":"Oturum açan:","Subscription Summary":"Abonelik Özeti","Subscription & Plan":"Abonelik ve Plan","VPN Key & Available Servers":"VPN Anahtarı ve Mevcut Sunucular","Connected Devices":"Bağlı Cihazlar","Billing":"Faturalandırma","Billing History":"Fatura Geçmişi","Need help?":"Yardıma mı ihtiyacınız var?","Contact our support team or manage your account security.":"Destek ekibimizle iletişime geçin veya hesap güvenliğinizi yönetin.","Display Name":"Görünen Ad","Save Profile":"Profili Kaydet","Current plan":"Mevcut plan","Selected Plan":"Seçilen Plan","Selected plan":"Seçilen plan","Continue to Payment":"Ödemeye Devam Et","Continue to payment":"Ödemeye devam et","Show":"Göster","Copy":"Kopyala","Location":"Konum","Status":"Durum","Ping":"Gecikme","Protocols":"Protokoller","Device":"Cihaz","Platform":"Platform","Last Active":"Son Etkinlik","Action":"İşlem","Date":"Tarih","Plan":"Plan","Amount":"Tutar","Revoke All Sessions":"Tüm Oturumları Sonlandır","Current Password":"Mevcut Şifre","New Password":"Yeni Şifre","Confirm New Password":"Yeni Şifreyi Onayla","Update Password":"Şifreyi Güncelle","Support Subject":"Destek Konusu","Message":"Mesaj","Send Support Request":"Destek Talebi Gönder","Choose Trial":"Deneme Seç","Choose Basic":"Temel Seç","Choose 3 Months":"3 Ay Seç","Choose Complete":"Tam Plan Seç","5 devices":"5 cihaz","expired":"Süresi doldu","Expired":"Süresi doldu","Statuss":"Durum","Kod promocyjny":"Promosyon kodu","Promo code":"Promosyon kodu","Plan (jeśli wymagany)":"Plan (gerekirse)","Plan (if required)":"Plan (gerekirse)","Csomag (ha szükséges)":"Plan (gerekirse)","Apply Promo & Continue":"Kodu Uygula ve Devam Et","Apply promo code":"Promosyon kodu uygula","Verify phone number":"Telefon numarasını doğrula","Support":"Destek","Account":"Hesap","Overview":"Genel Bakış","Settings":"Ayarlar","Preferences":"Tercihler","Help":"Yardım","Plans":"Planlar","View plans":"Planları görüntüle","Manage subscription":"Aboneliği yönet","Change plan":"Planı değiştir","Save changes":"Değişiklikleri kaydet","Save profile":"Profili kaydet","Edit profile":"Profili düzenle","Account details":"Hesap bilgileri","Password & Sessions":"Parola ve oturumlar","Password and sessions":"Parola ve oturumlar","Revoke all sessions":"Tüm oturumları kapat","Update password":"Parolayı güncelle","Support request":"Destek talebi","Send support request":"Talep gönder","Contact support":"Destekle iletişime geç","Next renewal":"Sonraki yenileme","Price":"Fiyat","Billing period":"Fatura dönemi","Renewal":"Yenileme","Log out":"Çıkış yap","Sign out":"Çıkış yap","active":"Aktif","Active":"Aktif","trial":"Deneme","none":"Aktif plan yok","paused":"Duraklatıldı","Paused":"Duraklatıldı","canceled":"İptal edildi","Canceled":"İptal edildi","Apply":"Uygula","Continue to checkout":"Ödemeye geç","Legal":"Yasal","No servers available for this subscription.":"Bu abonelik için kullanılabilir sunucu yok.","No devices connected.":"Bağlı cihaz yok.","No devices connected yet.":"Henüz bağlı cihaz yok.","No payments yet.":"Henüz ödeme yok.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — Tek Tıkla Abonelik ve QR Kodu"},"signInLabel":"Giriş yap","createAccountLabel":"Hesap oluştur","accountLabel":"Hesap","menuLabel":"Menü","languageLabel":"Dil","officialBuilds":"Resmi sürümler","promoHeading":"Promosyon kodu","promoPlanLabel":"Plan (gerekirse)","promoApplyBtn":"Uygula","promoCheckoutBtn":"Ödemeye geç","kuniTopics":{"start":"Uygulamalar bölümünden Windows, macOS, Linux veya Android için resmi uygulamayı indirin ya da hesabınızdaki QR koduyla iOS/Apple TV bağlantısını içe aktarın.","billing":"Tüm planlar seçilen süre için EUR (€) cinsinden ücretlendirilir ve aynı anda 5 cihaza kadar koruma sağlar.","trouble":"Cihazları yönetmek, parolanızı sıfırlamak veya destek talebi göndermek için hesabınıza giriş yapın.","contact":"Hesabınızdaki Destek sekmesinden veya e-posta ile destek ekibimize doğrudan ulaşın."},"dlCopy":{"label":"UYGULAMALAR VE İNDİRMELER","titleSuffix":"cihazlarınızda.","intro":"Platformunuzu seçin ve uygulamayı indirin.","download":"İndir","account":"Hesabınızı açın","extensions":"Tarayıcı uzantıları","platforms":["Windows 10 ve 11 · x64","Apple Silicon ve Intel","iPhone, iPad ve Apple TV","Telefonlar ve Android TV","Debian ve Ubuntu · amd64"],"firefox":"Firefox eklentisi"},"planNamesA":{"trial":"Deneme","basic":"Temel","monthly":"1 Ay","quarterly":"3 Ay","complete":"Tam","yearly":"12 Ay"},"planNamesB":{"trial":"Deneme","monthly":"1 Ay","basic":"1 Ay","quarterly":"3 Ay","yearly":"12 Ay","complete":"12 Ay"},"iosQrTitle":"iOS / iPadOS / Apple TV — Tek Tıkla Abonelik ve QR Kodu","statusLabels":{"active":"Aktif","trial":"Deneme","expired":"Süresi doldu","paused":"Duraklatıldı","canceled":"İptal edildi","cancelled":"İptal edildi","none":"Aktif plan yok"},"planLabels":{"trial":"Deneme","basic":"Temel","plus":"Artı","complete":"Tam","monthly":"1 Ay","quarterly":"3 Ay","yearly":"12 Ay","1 month":"1 Ay","3 months":"3 Ay","12 months":"12 Ay"},"tierLabels":{"standard":"standart","pro":"pro","vip":"VIP","trial":"deneme","basic":"temel","plus":"artı","complete":"tam"},"periodLabels":{"trial":"3 gün","basic":"1 ay","monthly":"1 ay","quarterly":"3 ay","plus":"3 ay","yearly":"12 ay","complete":"12 ay"}},"ro":{"oauthUnavailable":"Furnizorul este temporar indisponibil. Vă rugăm să vă autentificați prin Email.","oauthNetworkError":"Eroare de rețea la pornirea OAuth. Încercați autentificarea prin Email.","devNoticeTitle":"Suntem în etapa finală de dezvoltare","devNoticeBody":"Contul dvs. este activ! Vă vom anunța prin e-mail imediat ce lansarea este completă. Puteți descărca deja aplicația Android APK mai jos.","downloadApkNow":"Descarcă Android APK","phoneTitleLogin":"Autentificare cu telefon (SMS)","phoneTitleRegister":"Verificare număr de telefon (SMS)","phoneTitleLink":"Asociază numărul de telefon","phonePlaceholder":"+40 712 345 678","phoneSendCode":"Trimite cod SMS","phoneCodePlaceholder":"Cod din 6 cifre","phoneVerifyBtn":"Verifică","phoneVerifiedReady":"✓ Număr verificat.","phoneLinkedOk":"✓ Număr asociat.","consentRequiredSocial":"Vă rugăm să acceptați Termenii și Politica de confidențialitate.","directSupportLabel":"E-mail asistență:","myTicketsHeading":"Tichetele mele","writeReplyPlaceholder":"Scrieți un răspuns...","sendReplyBtn":"Trimite","supportSenderAgent":"Asistență","supportSenderYou":"Dvs.","exactMap":{"Overview & Profile":"Profil și prezentare","Subscription":"Abonament","VPN & Servers":"VPN și servere","Devices":"Dispozitive","Security":"Securitate","Security & Support":"Securitate și asistență","Contact Support":"Contactează asistența","Sign Out":"Deconectare","Trial":"Perioadă de probă","Basic":"De bază","3 Months":"3 luni","Complete":"Complet (12 luni)","Nordel Personal Account":"Cont personal Nordel","Luni Personal Account":"Cont personal Luni","N1X Personal Account":"Cont personal N1X","Kuni Personal Account":"Cont personal Kuni","· Expires:":"· Expiră:","Expires:":"Expiră:","Trial — €0":"Probă — €0","Trial — €1":"Probă — €1","Basic — €7":"De bază — €7","1 Month — €7":"1 lună — €7","3 Months — €15":"3 luni — €15","12 Months — €55":"12 luni — €55","Complete — €55":"Complet — €55","Loading servers...":"Se încarcă serverele...","Loading devices...":"Se încarcă dispozitivele...","Loading payments...":"Se încarcă plățile...","3 months":"3 luni","Choose plan":"Alege planul","Email":"Email","Create account":"Creează cont","Nordel wishlist":"Lista de așteptare Nordel","Continue with Google":"Continuă cu Google","Continue with Apple":"Continuă cu Apple","Trial - 1 month":"Probă - 1 lună","Once for a new user":"O singură dată pentru un utilizator nou","By continuing, you agree to our":"Continuând, sunteți de acord cu","and":"și","Terms of Use":"Termenii de utilizare","Privacy Policy":"Politica de confidențialitate","you@example.com":"tu@example.com","Alex":"Alex","Email address":"Adresă de email","Password":"Parolă","Enter your email address":"Introduceți adresa de email","Search for help articles":"Caută articole de ajutor","Display name":"Nume afișat","Current password":"Parola curentă","New password (min 8 chars)":"Parolă nouă (min. 8 caractere)","Confirm new password":"Confirmă parola nouă","Support subject":"Subiect suport","How can we help?":"Cu ce vă putem ajuta?","Signed in as":"Autentificat ca","Subscription Summary":"Rezumat abonament","Subscription & Plan":"Abonament și plan","VPN Key & Available Servers":"Cheie VPN și servere disponibile","Connected Devices":"Dispozitive conectate","Billing":"Plăți","Billing History":"Istoric plăți","Need help?":"Aveți nevoie de ajutor?","Contact our support team or manage your account security.":"Contactați echipa de suport sau gestionați securitatea contului.","Display Name":"Nume afișat","Save Profile":"Salvează profilul","Current plan":"Plan curent","Selected Plan":"Plan selectat","Selected plan":"Plan selectat","Continue to Payment":"Continuă la plată","Continue to payment":"Continuă la plată","Show":"Arată","Copy":"Copiază","Location":"Locație","Status":"Stare","Ping":"Ping","Protocols":"Protocoale","Device":"Dispozitiv","Platform":"Platformă","Last Active":"Ultima activitate","Action":"Acțiune","Date":"Dată","Plan":"Plan","Amount":"Sumă","Revoke All Sessions":"Revocă toate sesiunile","Current Password":"Parola curentă","New Password":"Parolă nouă","Confirm New Password":"Confirmă parola nouă","Update Password":"Actualizează parola","Support Subject":"Subiect suport","Message":"Mesaj","Send Support Request":"Trimite solicitarea","Choose Trial":"Alege probă","Choose Basic":"Alege de bază","Choose 3 Months":"Alege 3 luni","Choose Complete":"Alege complet","5 devices":"5 dispozitive","expired":"Expirat","Expired":"Expirat","Statuss":"Stare","Kod promocyjny":"Cod promoțional","Promo code":"Cod promoțional","Plan (jeśli wymagany)":"Plan (dacă este necesar)","Plan (if required)":"Plan (dacă este necesar)","Csomag (ha szükséges)":"Plan (dacă este necesar)","Apply Promo & Continue":"Aplică codul și continuă","Apply promo code":"Aplică cod promoțional","Verify phone number":"Verifică numărul de telefon","Support":"Asistență","Account":"Cont","Overview":"Prezentare","Settings":"Setări","Preferences":"Preferințe","Help":"Ajutor","Plans":"Abonamente","View plans":"Vezi abonamentele","Manage subscription":"Gestionează abonamentul","Change plan":"Schimbă planul","Save changes":"Salvează modificările","Save profile":"Salvează profilul","Edit profile":"Editează profilul","Account details":"Detalii cont","Password & Sessions":"Parolă și sesiuni","Password and sessions":"Parolă și sesiuni","Revoke all sessions":"Închide toate sesiunile","Update password":"Actualizează parola","Support request":"Solicitare asistență","Send support request":"Trimite solicitarea","Contact support":"Contactează asistența","Next renewal":"Următoarea reînnoire","Price":"Preț","Billing period":"Perioadă de facturare","Renewal":"Reînnoire","Log out":"Deconectare","Sign out":"Deconectare","active":"Activ","Active":"Activ","trial":"Probă","none":"Fără plan activ","paused":"Pe pauză","Paused":"Pe pauză","canceled":"Anulat","Canceled":"Anulat","Apply":"Aplică","Continue to checkout":"Mergi la plată","Legal":"Informații legale","No servers available for this subscription.":"Nu există servere disponibile pentru acest abonament.","No devices connected.":"Niciun dispozitiv conectat.","No devices connected yet.":"Niciun dispozitiv conectat încă.","No payments yet.":"Nicio plată încă.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — Abonament cu 1 clic și cod QR"},"signInLabel":"Autentificare","createAccountLabel":"Creează cont","accountLabel":"Cont","menuLabel":"Meniu","languageLabel":"Limbă","officialBuilds":"Versiuni oficiale","promoHeading":"Cod promoțional","promoPlanLabel":"Plan (dacă este necesar)","promoApplyBtn":"Aplică","promoCheckoutBtn":"Mergi la plată","kuniTopics":{"start":"Descarcă aplicația oficială pentru Windows, macOS, Linux sau Android din secțiunea Aplicații ori importă conexiunea iOS/Apple TV prin cod QR din cont.","billing":"Toate abonamentele sunt exprimate în EUR (€) pentru perioada aleasă și protejează până la 5 dispozitive simultan.","trouble":"Conectează-te în cont pentru a gestiona dispozitivele, a reseta parola sau a trimite un tichet de asistență.","contact":"Contactează echipa de asistență direct din fila Asistență a contului tău sau prin e-mail."},"dlCopy":{"label":"APLICAȚII ȘI DESCĂRCĂRI","titleSuffix":"pe dispozitivele tale.","intro":"Alege platforma și descarcă aplicația.","download":"Descarcă","account":"Deschide contul","extensions":"Extensii de browser","platforms":["Windows 10 și 11 · x64","Apple Silicon și Intel","iPhone, iPad și Apple TV","Telefoane și Android TV","Debian și Ubuntu · amd64"],"firefox":"Extensie Firefox"},"planNamesA":{"trial":"Perioadă de probă","basic":"De bază","monthly":"1 lună","quarterly":"3 luni","complete":"Complet","yearly":"12 luni"},"planNamesB":{"trial":"Perioadă de probă","monthly":"1 lună","basic":"1 lună","quarterly":"3 luni","yearly":"12 luni","complete":"12 luni"},"iosQrTitle":"iOS / iPadOS / Apple TV — Abonament cu 1 clic și cod QR","statusLabels":{"active":"Activ","trial":"Perioadă de probă","expired":"Expirat","paused":"Întrerupt","canceled":"Anulat","cancelled":"Anulat","none":"Fără plan activ"},"planLabels":{"trial":"Probă","basic":"De bază","plus":"Plus","complete":"Complet","monthly":"1 lună","quarterly":"3 luni","yearly":"12 luni","1 month":"1 lună","3 months":"3 luni","12 months":"12 luni"},"tierLabels":{"standard":"standard","pro":"pro","vip":"VIP","trial":"probă","basic":"de bază","plus":"plus","complete":"complet"},"periodLabels":{"trial":"3 zile","basic":"1 lună","monthly":"1 lună","quarterly":"3 luni","plus":"3 luni","yearly":"12 luni","complete":"12 luni"}},"sk":{"oauthUnavailable":"Poskytovateľ je dočasne nedostupný. Prihláste sa e-mailom.","oauthNetworkError":"Chyba siete pri spúšťaní OAuth. Skúste prihlásenie e-mailom.","devNoticeTitle":"Sme v záverečnej fáze vývoja","devNoticeBody":"Váš účet je aktívny! O plnom spustení vás budeme informovať e-mailom. Android APK si môžete stiahnuť už teraz nižšie.","downloadApkNow":"Stiahnuť Android APK","phoneTitleLogin":"Prihlásiť sa telefónom (SMS)","phoneTitleRegister":"Overiť telefónne číslo (SMS)","phoneTitleLink":"Prepojiť telefónne číslo","phonePlaceholder":"+421 900 123 456","phoneSendCode":"Odoslať SMS kód","phoneCodePlaceholder":"6-miestny kód","phoneVerifyBtn":"Overiť","phoneVerifiedReady":"✓ Číslo overené.","phoneLinkedOk":"✓ Číslo prepojené.","consentRequiredSocial":"Prosím, súhlaste s Podmienkami používania a Zásadami ochrany súkromia.","directSupportLabel":"E-mail podpory:","myTicketsHeading":"Moje požiadavky na podporu","writeReplyPlaceholder":"Napísať odpoveď...","sendReplyBtn":"Odoslať","supportSenderAgent":"Podpora","supportSenderYou":"Vy","exactMap":{"Overview & Profile":"Prehľad a profil","Subscription":"Predplatné","VPN & Servers":"VPN a servery","Devices":"Zariadenia","Security":"Zabezpečenie","Security & Support":"Zabezpečenie a podpora","Contact Support":"Kontaktovať podporu","Sign Out":"Odhlásiť sa","Trial":"Skúšobný","Basic":"Základný","3 Months":"3 mesiace","Complete":"Kompletný (12 mes.)","Nordel Personal Account":"Osobný účet Nordel","Luni Personal Account":"Osobný účet Luni","N1X Personal Account":"Osobný účet N1X","Kuni Personal Account":"Osobný účet Kuni","· Expires:":"· Vyprší:","Expires:":"Vyprší:","Trial — €0":"Skúšobný — €0","Trial — €1":"Skúšobný — €1","Basic — €7":"Základný — €7","1 Month — €7":"1 mesiac — €7","3 Months — €15":"3 mesiace — €15","12 Months — €55":"12 mesiacov — €55","Complete — €55":"Kompletný — €55","Loading servers...":"Načítavajú sa servery...","Loading devices...":"Načítavajú sa zariadenia...","Loading payments...":"Načítavajú sa platby...","3 months":"3 mesiace","Choose plan":"Vybrať plán","Email":"E-mail","Create account":"Vytvoriť účet","Nordel wishlist":"Zoznam želaní Nordel","Continue with Google":"Pokračovať cez Google","Continue with Apple":"Pokračovať cez Apple","Trial - 1 month":"Skúšobný - 1 mesiac","Once for a new user":"Raz pre nového používateľa","By continuing, you agree to our":"Pokračovaním súhlasíte s našimi","and":"a","Terms of Use":"Podmienkami používania","Privacy Policy":"Zásadami ochrany súkromia","you@example.com":"vy@example.com","Alex":"Alex","Email address":"E-mailová adresa","Password":"Heslo","Enter your email address":"Zadajte svoju e-mailovú adresu","Search for help articles":"Hľadať články pomoci","Display name":"Zobrazované meno","Current password":"Súčasné heslo","New password (min 8 chars)":"Nové heslo (min. 8 znakov)","Confirm new password":"Potvrďte nové heslo","Support subject":"Predmet podpory","How can we help?":"Ako vám môžeme pomôcť?","Signed in as":"Prihlásený ako","Subscription Summary":"Prehľad predplatného","Subscription & Plan":"Predplatné a plán","VPN Key & Available Servers":"VPN kľúč a dostupné servery","Connected Devices":"Pripojené zariadenia","Billing":"Fakturácia","Billing History":"História platieb","Need help?":"Potrebujete pomoc?","Contact our support team or manage your account security.":"Kontaktujte našu podporu alebo spravujte zabezpečenie účtu.","Display Name":"Zobrazované meno","Save Profile":"Uložiť profil","Current plan":"Aktuálny plán","Selected Plan":"Vybraný plán","Selected plan":"Vybraný plán","Continue to Payment":"Pokračovať k platbe","Continue to payment":"Pokračovať k platbe","Show":"Zobraziť","Copy":"Kopírovať","Location":"Lokalita","Status":"Stav","Ping":"Odozva","Protocols":"Protokoly","Device":"Zariadenie","Platform":"Platforma","Last Active":"Posledná aktivita","Action":"Akcia","Date":"Dátum","Plan":"Plán","Amount":"Suma","Revoke All Sessions":"Ukončiť všetky relácie","Current Password":"Súčasné heslo","New Password":"Nové heslo","Confirm New Password":"Potvrďte nové heslo","Update Password":"Aktualizovať heslo","Support Subject":"Predmet podpory","Message":"Správa","Send Support Request":"Odoslať žiadosť","Choose Trial":"Vybrať skúšobný","Choose Basic":"Vybrať základný","Choose 3 Months":"Vybrať 3 mesiace","Choose Complete":"Vybrať kompletný","5 devices":"5 zariadení","expired":"Vypršalo","Expired":"Vypršalo","Statuss":"Stav","Kod promocyjny":"Promo kód","Promo code":"Promo kód","Plan (jeśli wymagany)":"Plán (ak je potrebný)","Plan (if required)":"Plán (ak je potrebný)","Csomag (ha szükséges)":"Plán (ak je potrebný)","Apply Promo & Continue":"Použiť kód a pokračovať","Apply promo code":"Použiť promo kód","Verify phone number":"Overiť telefónne číslo","Support":"Podpora","Account":"Účet","Overview":"Prehľad","Settings":"Nastavenia","Preferences":"Predvoľby","Help":"Pomoc","Plans":"Plány","View plans":"Zobraziť plány","Manage subscription":"Spravovať predplatné","Change plan":"Zmeniť plán","Save changes":"Uložiť zmeny","Save profile":"Uložiť profil","Edit profile":"Upraviť profil","Account details":"Podrobnosti účtu","Password & Sessions":"Heslo a relácie","Password and sessions":"Heslo a relácie","Revoke all sessions":"Zrušiť všetky relácie","Update password":"Aktualizovať heslo","Support request":"Žiadosť o podporu","Send support request":"Odoslať žiadosť","Contact support":"Kontaktovať podporu","Next renewal":"Ďalšie obnovenie","Price":"Cena","Billing period":"Fakturačné obdobie","Renewal":"Obnovenie","Log out":"Odhlásiť sa","Sign out":"Odhlásiť sa","active":"Aktívne","Active":"Aktívne","trial":"Skúšobný","none":"Žiadny aktívny plán","paused":"Pozastavené","Paused":"Pozastavené","canceled":"Zrušené","Canceled":"Zrušené","Apply":"Použiť","Continue to checkout":"Prejsť k platbe","Legal":"Právne informácie","No servers available for this subscription.":"Pre toto predplatné nie sú dostupné žiadne servery.","No devices connected.":"Žiadne pripojené zariadenia.","No devices connected yet.":"Zatiaľ žiadne pripojené zariadenia.","No payments yet.":"Zatiaľ žiadne platby.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — predplatné 1 kliknutím a QR kód"},"signInLabel":"Prihlásiť sa","createAccountLabel":"Vytvoriť účet","accountLabel":"Účet","menuLabel":"Menu","languageLabel":"Jazyk","officialBuilds":"Oficiálne zostavy","promoHeading":"Promo kód","promoPlanLabel":"Plán (ak je potrebný)","promoApplyBtn":"Použiť","promoCheckoutBtn":"Prejsť k platbe","kuniTopics":{"start":"Stiahnite si oficiálnu aplikáciu pre Windows, macOS, Linux alebo Android v sekcii Aplikácie alebo importujte iOS/Apple TV cez QR kód v účte.","billing":"Všetky plány sú účtované v EUR (€) za zvolené obdobie a chránia až 5 zariadení súčasne.","trouble":"Prihláste sa do účtu na správu zariadení, obnovenie hesla alebo odoslanie požiadavky na podporu.","contact":"Kontaktujte náš tím podpory priamo na karte Podpora vo svojom účte alebo e-mailom."},"dlCopy":{"label":"APLIKÁCIE A SŤAHOVANIE","titleSuffix":"vo vašich zariadeniach.","intro":"Vyberte platformu a stiahnite si aplikáciu.","download":"Stiahnuť","account":"Otvoriť účet","extensions":"Rozšírenia prehliadača","platforms":["Windows 10 a 11 · x64","Apple Silicon a Intel","iPhone, iPad a Apple TV","Telefóny a Android TV","Debian a Ubuntu · amd64"],"firefox":"Doplnok pre Firefox"},"planNamesA":{"trial":"Skúšobný","basic":"Základný","monthly":"1 mesiac","quarterly":"3 mesiace","complete":"Kompletný","yearly":"12 mesiacov"},"planNamesB":{"trial":"Skúšobný","monthly":"1 mesiac","basic":"1 mesiac","quarterly":"3 mesiace","yearly":"12 mesiacov","complete":"12 mesiacov"},"iosQrTitle":"iOS / iPadOS / Apple TV — predplatné 1 kliknutím a QR kód","statusLabels":{"active":"Aktívne","trial":"Skúšobné","expired":"Vypršalo","paused":"Pozastavené","canceled":"Zrušené","cancelled":"Zrušené","none":"Žiadny aktívny plán"},"planLabels":{"trial":"Skúšobný","basic":"Základný","plus":"Plus","complete":"Kompletný","monthly":"1 mesiac","quarterly":"3 mesiace","yearly":"12 mesiacov","1 month":"1 mesiac","3 months":"3 mesiace","12 months":"12 mesiacov"},"tierLabels":{"standard":"štandardný","pro":"pro","vip":"VIP","trial":"skúšobný","basic":"základný","plus":"plus","complete":"kompletný"},"periodLabels":{"trial":"3 dni","basic":"1 mes.","monthly":"1 mes.","quarterly":"3 mes.","plus":"3 mes.","yearly":"12 mes.","complete":"12 mes."}},"hr":{"oauthUnavailable":"Pružatelj je privremeno nedostupan. Prijavite se e-poštom.","oauthNetworkError":"Mrežna pogreška pri pokretanju OAuth-a. Pokušajte prijavu e-poštom.","devNoticeTitle":"U završnoj smo fazi razvoja","devNoticeBody":"Vaš račun je aktivan! Obavijestit ćemo vas e-poštom čim usluga bude potpuno spremna. Android APK možete preuzeti niže.","downloadApkNow":"Preuzmi Android APK","phoneTitleLogin":"Prijava brojem telefona (SMS)","phoneTitleRegister":"Potvrdi broj telefona (SMS)","phoneTitleLink":"Poveži broj telefona","phonePlaceholder":"+385 91 234 5678","phoneSendCode":"Pošalji SMS kod","phoneCodePlaceholder":"6-znamenkasti kod","phoneVerifyBtn":"Potvrdi","phoneVerifiedReady":"✓ Broj potvrđen.","phoneLinkedOk":"✓ Broj povezan.","consentRequiredSocial":"Prihvatite Uvjete korištenja i Pravila privatnosti.","directSupportLabel":"E-pošta podrške:","myTicketsHeading":"Moji zahtjevi podršci","writeReplyPlaceholder":"Napišite odgovor...","sendReplyBtn":"Pošalji","supportSenderAgent":"Podrška","supportSenderYou":"Vi","exactMap":{"Overview & Profile":"Pregled i profil","Subscription":"Pretplata","VPN & Servers":"VPN i poslužitelji","Devices":"Uređaji","Security":"Sigurnost","Security & Support":"Sigurnost i podrška","Contact Support":"Kontaktiraj podršku","Sign Out":"Odjava","Trial":"Probni","Basic":"Osnovni","3 Months":"3 mjeseca","Complete":"Potpuni (12 mj.)","Nordel Personal Account":"Nordel osobni račun","Luni Personal Account":"Luni osobni račun","N1X Personal Account":"N1X osobni račun","Kuni Personal Account":"Kuni osobni račun","· Expires:":"· Istječe:","Expires:":"Istječe:","Trial — €0":"Probni — €0","Trial — €1":"Probni — €1","Basic — €7":"Osnovni — €7","1 Month — €7":"1 mjesec — €7","3 Months — €15":"3 mjeseca — €15","12 Months — €55":"12 mjeseci — €55","Complete — €55":"Potpuni — €55","Loading servers...":"Učitavanje poslužitelja...","Loading devices...":"Učitavanje uređaja...","Loading payments...":"Učitavanje plaćanja...","3 months":"3 mjeseca","Choose plan":"Odaberi paket","Email":"E-pošta","Create account":"Stvori račun","Nordel wishlist":"Nordel lista želja","Continue with Google":"Nastavi s Googleom","Continue with Apple":"Nastavi s Appleom","Trial - 1 month":"Probni - 1 mjesec","Once for a new user":"Jednom za novog korisnika","By continuing, you agree to our":"Nastavkom prihvaćate naše","and":"i","Terms of Use":"Uvjete korištenja","Privacy Policy":"Politiku privatnosti","you@example.com":"vi@example.com","Alex":"Aleks","Email address":"Adresa e-pošte","Password":"Lozinka","Enter your email address":"Unesite svoju adresu e-pošte","Search for help articles":"Pretraži članke pomoći","Display name":"Ime za prikaz","Current password":"Trenutna lozinka","New password (min 8 chars)":"Nova lozinka (min. 8 znakova)","Confirm new password":"Potvrdite novu lozinku","Support subject":"Predmet podrške","How can we help?":"Kako vam možemo pomoći?","Signed in as":"Prijavljeni kao","Subscription Summary":"Sažetak pretplate","Subscription & Plan":"Pretplata i paket","VPN Key & Available Servers":"VPN ključ i dostupni poslužitelji","Connected Devices":"Povezani uređaji","Billing":"Naplata","Billing History":"Povijest plaćanja","Need help?":"Trebate pomoć?","Contact our support team or manage your account security.":"Kontaktirajte našu podršku ili upravljajte sigurnošću računa.","Display Name":"Ime za prikaz","Save Profile":"Spremi profil","Current plan":"Trenutni paket","Selected Plan":"Odabrani paket","Selected plan":"Odabrani paket","Continue to Payment":"Nastavi na plaćanje","Continue to payment":"Nastavi na plaćanje","Show":"Prikaži","Copy":"Kopiraj","Location":"Lokacija","Status":"Status","Ping":"Ping","Protocols":"Protokoli","Device":"Uređaj","Platform":"Platforma","Last Active":"Zadnja aktivnost","Action":"Radnja","Date":"Datum","Plan":"Paket","Amount":"Iznos","Revoke All Sessions":"Opozovi sve sesije","Current Password":"Trenutna lozinka","New Password":"Nova lozinka","Confirm New Password":"Potvrdite novu lozinku","Update Password":"Ažuriraj lozinku","Support Subject":"Predmet podrške","Message":"Poruka","Send Support Request":"Pošalji zahtjev","Choose Trial":"Odaberi probni","Choose Basic":"Odaberi osnovni","Choose 3 Months":"Odaberi 3 mjeseca","Choose Complete":"Odaberi potpuni","5 devices":"5 uređaja","expired":"Istekla","Expired":"Istekla","Statuss":"Status","Kod promocyjny":"Promo kod","Promo code":"Promo kod","Plan (jeśli wymagany)":"Paket (ako je potreban)","Plan (if required)":"Paket (ako je potreban)","Csomag (ha szükséges)":"Paket (ako je potreban)","Apply Promo & Continue":"Primijeni kod i nastavi","Apply promo code":"Primijeni promo kod","Verify phone number":"Potvrdi broj telefona","Support":"Podrška","Account":"Račun","Overview":"Pregled","Settings":"Postavke","Preferences":"Postavke","Help":"Pomoć","Plans":"Tarife","View plans":"Pogledaj tarife","Manage subscription":"Upravljaj pretplatom","Change plan":"Promijeni tarifu","Save changes":"Spremi promjene","Save profile":"Spremi profil","Edit profile":"Uredi profil","Account details":"Detalji računa","Password & Sessions":"Lozinka i sesije","Password and sessions":"Lozinka i sesije","Revoke all sessions":"Odjavi sve sesije","Update password":"Ažuriraj lozinku","Support request":"Upit podršci","Send support request":"Pošalji upit","Contact support":"Kontaktiraj podršku","Next renewal":"Sljedeća obnova","Price":"Cijena","Billing period":"Obračunsko razdoblje","Renewal":"Obnova","Log out":"Odjava","Sign out":"Odjava","active":"Aktivna","Active":"Aktivna","trial":"Probni","none":"Nema aktivne tarife","paused":"Pauzirana","Paused":"Pauzirana","canceled":"Otkazana","Canceled":"Otkazana","Apply":"Primijeni","Continue to checkout":"Nastavi na plaćanje","Legal":"Pravne informacije","No servers available for this subscription.":"Nema dostupnih poslužitelja za ovu pretplatu.","No devices connected.":"Nema povezanih uređaja.","No devices connected yet.":"Još nema povezanih uređaja.","No payments yet.":"Još nema plaćanja.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — pretplata jednim klikom i QR kod"},"signInLabel":"Prijava","createAccountLabel":"Izradi račun","accountLabel":"Račun","menuLabel":"Izbornik","languageLabel":"Jezik","officialBuilds":"Službene verzije","promoHeading":"Promotivni kod","promoPlanLabel":"Tarifa (ako je potrebna)","promoApplyBtn":"Primijeni","promoCheckoutBtn":"Nastavi na plaćanje","kuniTopics":{"start":"Preuzmite službenu aplikaciju za Windows, macOS, Linux ili Android u odjeljku Aplikacije ili uvezite iOS/Apple TV putem QR koda na računu.","billing":"Sve tarife izražene su u EUR (€) za odabrano razdoblje i štite do 5 uređaja istovremeno.","trouble":"Prijavite se na svoj račun za upravljanje uređajima, ponovno postavljanje lozinke ili slanje upita podršci.","contact":"Obratite se našem timu za podršku izravno na kartici Podrška na svom računu ili e-poštom."},"dlCopy":{"label":"APLIKACIJE I PREUZIMANJA","titleSuffix":"na vašim uređajima.","intro":"Odaberite platformu i preuzmite aplikaciju.","download":"Preuzmi","account":"Otvorite račun","extensions":"Proširenja preglednika","platforms":["Windows 10 i 11 · x64","Apple Silicon i Intel","iPhone, iPad i Apple TV","Telefoni i Android TV","Debian i Ubuntu · amd64"],"firefox":"Dodatak za Firefox"},"planNamesA":{"trial":"Probni","basic":"Osnovni","monthly":"1 mjesec","quarterly":"3 mjeseca","complete":"Potpuni","yearly":"12 mjeseci"},"planNamesB":{"trial":"Probni","monthly":"1 mjesec","basic":"1 mjesec","quarterly":"3 mjeseca","yearly":"12 mjeseci","complete":"12 mjeseci"},"iosQrTitle":"iOS / iPadOS / Apple TV — pretplata jednim klikom i QR kod","statusLabels":{"active":"Aktivna","trial":"Probno","expired":"Istekla","paused":"Pauzirana","canceled":"Otkazana","cancelled":"Otkazana","none":"Nema aktivnog plana"},"planLabels":{"trial":"Probni","basic":"Osnovni","plus":"Plus","complete":"Potpuni","monthly":"1 mjesec","quarterly":"3 mjeseca","yearly":"12 mjeseci","1 month":"1 mjesec","3 months":"3 mjeseca","12 months":"12 mjeseci"},"tierLabels":{"standard":"standardni","pro":"pro","vip":"VIP","trial":"probni","basic":"osnovni","plus":"plus","complete":"potpuni"},"periodLabels":{"trial":"3 dana","basic":"1 mj.","monthly":"1 mj.","quarterly":"3 mj.","plus":"3 mj.","yearly":"12 mj.","complete":"12 mj."}},"sr":{"oauthUnavailable":"Провајдер је привремено недоступан. Пријавите се имејлом.","oauthNetworkError":"Мрежна грешка при покретању OAuth-а. Покушајте пријаву имејлом.","devNoticeTitle":"У завршној смо фази развоја","devNoticeBody":"Ваш налог је активан! Обавестићемо вас путем е-поште чим услуга буде потпуно спремна. Већ сада можете преузети Android APK испод.","downloadApkNow":"Преузми Android APK","phoneTitleLogin":"Пријава бројем телефона (SMS)","phoneTitleRegister":"Потврди број телефона (SMS)","phoneTitleLink":"Повежи број телефона","phonePlaceholder":"+381 60 123 4567","phoneSendCode":"Пошаљи SMS код","phoneCodePlaceholder":"6-цифрени код","phoneVerifyBtn":"Потврди","phoneVerifiedReady":"✓ Број је потврђен.","phoneLinkedOk":"✓ Број је повезан.","consentRequiredSocial":"Прихватите Услове коришћења и Политику приватности.","directSupportLabel":"Е-пошта подршке:","myTicketsHeading":"Моји захтеви подршци","writeReplyPlaceholder":"Напишите одговор...","sendReplyBtn":"Пошаљи","supportSenderAgent":"Подршка","supportSenderYou":"Ви","exactMap":{"Overview & Profile":"Преглед и профил","Subscription":"Претплата","VPN & Servers":"VPN и сервери","Devices":"Уређаји","Security":"Безбедност","Security & Support":"Безбедност и подршка","Contact Support":"Контактирај подршку","Sign Out":"Одјави се","Trial":"Пробни","Basic":"Основни","3 Months":"3 месеца","Complete":"Комплетни (12 мес.)","Nordel Personal Account":"Nordel лични налог","Luni Personal Account":"Luni лични налог","N1X Personal Account":"N1X лични налог","Kuni Personal Account":"Kuni лични налог","· Expires:":"· Истиче:","Expires:":"Истиче:","Trial — €0":"Пробни — €0","Trial — €1":"Пробни — €1","Basic — €7":"Основни — €7","1 Month — €7":"1 месец — €7","3 Months — €15":"3 месеца — €15","12 Months — €55":"12 месеци — €55","Complete — €55":"Потпуни — €55","Loading servers...":"Учитавање сервера...","Loading devices...":"Учитавање уређаја...","Loading payments...":"Учитавање плаћања...","3 months":"3 месеца","Choose plan":"Изабери пакет","Email":"Имејл","Create account":"Направи налог","Nordel wishlist":"Nordel листа жеља","Continue with Google":"Настави са Google-ом","Continue with Apple":"Настави са Apple-ом","Trial - 1 month":"Пробни - 1 месец","Once for a new user":"Једном за новог корисника","By continuing, you agree to our":"Наставком прихватате наше","and":"и","Terms of Use":"Услове коришћења","Privacy Policy":"Политику приватности","you@example.com":"vi@example.com","Alex":"Алекс","Email address":"Адреса е-поште","Password":"Лозинка","Enter your email address":"Унесите адресу е-поште","Search for help articles":"Претражи чланке помоћи","Display name":"Име за приказ","Current password":"Тренутна лозинка","New password (min 8 chars)":"Нова лозинка (мин. 8 знакова)","Confirm new password":"Потврдите нову лозинку","Support subject":"Тема подршке","How can we help?":"Како можемо да помогнемо?","Signed in as":"Пријављени као","Subscription Summary":"Преглед претплате","Subscription & Plan":"Претплата и пакет","VPN Key & Available Servers":"VPN кључ и доступни сервери","Connected Devices":"Повезани уређаји","Billing":"Наплата","Billing History":"Историја плаћања","Need help?":"Потребна вам је помоћ?","Contact our support team or manage your account security.":"Контактирајте нашу подршку или управљајте безбедношћу налога.","Display Name":"Име за приказ","Save Profile":"Сачувај профил","Current plan":"Тренутни пакет","Selected Plan":"Изабрани пакет","Selected plan":"Изабрани пакет","Continue to Payment":"Настави на плаћање","Continue to payment":"Настави на плаћање","Show":"Прикажи","Copy":"Копирај","Location":"Локација","Status":"Статус","Ping":"Пинг","Protocols":"Протоколи","Device":"Уређај","Platform":"Платформа","Last Active":"Последња активност","Action":"Акција","Date":"Датум","Plan":"Пакет","Amount":"Износ","Revoke All Sessions":"Опозови све сесије","Current Password":"Тренутна лозинка","New Password":"Нова лозинка","Confirm New Password":"Потврдите нову лозинку","Update Password":"Ажурирај лозинку","Support Subject":"Тема подршке","Message":"Порука","Send Support Request":"Пошаљи захтев","Choose Trial":"Изабери пробни","Choose Basic":"Изабери основни","Choose 3 Months":"Изабери 3 месеца","Choose Complete":"Изабери потпуни","5 devices":"5 уређаја","expired":"Истекла","Expired":"Истекла","Statuss":"Статус","Kod promocyjny":"Промо код","Promo code":"Промо код","Plan (jeśli wymagany)":"Пакет (ако је потребно)","Plan (if required)":"Пакет (ако је потребно)","Csomag (ha szükséges)":"Пакет (ако је потребно)","Apply Promo & Continue":"Примени код и настави","Apply promo code":"Примени промо код","Verify phone number":"Потврди број телефона","Support":"Подршка","Account":"Налог","Overview":"Преглед","Settings":"Подешавања","Preferences":"Подешавања","Help":"Помоћ","Plans":"Пакети","View plans":"Погледај пакете","Manage subscription":"Управљај претплатом","Change plan":"Промени пакет","Save changes":"Сачувај измене","Save profile":"Сачувај профил","Edit profile":"Измени профил","Account details":"Детаљи налога","Password & Sessions":"Лозинка и сесије","Password and sessions":"Лозинка и сесије","Revoke all sessions":"Одјави све сесије","Update password":"Ажурирај лозинку","Support request":"Захтев за подршку","Send support request":"Пошаљи захтев","Contact support":"Контактирај подршку","Next renewal":"Следећа обнова","Price":"Цена","Billing period":"Обрачунски период","Renewal":"Обнова","Log out":"Одјави се","Sign out":"Одјави се","active":"Активна","Active":"Активна","trial":"Пробни","none":"Нема активног пакета","paused":"Паузирана","Paused":"Паузирана","canceled":"Отказана","Canceled":"Отказана","Apply":"Примени","Continue to checkout":"Настави на плаћање","Legal":"Правне информације","No servers available for this subscription.":"Нема доступних сервера за ову претплату.","No devices connected.":"Нема повезаних уређаја.","No devices connected yet.":"Још нема повезаних уређаја.","No payments yet.":"Још нема плаћања.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — претплата једним кликом и QR код"},"signInLabel":"Пријава","createAccountLabel":"Направи налог","accountLabel":"Налог","menuLabel":"Мени","languageLabel":"Језик","officialBuilds":"Званичне верзије","promoHeading":"Промо код","promoPlanLabel":"План (ако је потребан)","promoApplyBtn":"Примени","promoCheckoutBtn":"Настави на плаћање","kuniTopics":{"start":"Преузмите званичну апликацију за Windows, macOS, Linux или Android у одељку Апликације или увезите iOS/Apple TV преко QR кода на налогу.","billing":"Сви пакети су изражени у EUR (€) за изабрани период и штите до 5 уређаја истовремено.","trouble":"Пријавите се на свој налог да бисте управљали уређајима, ресетовали лозинку или послали захтев подршци.","contact":"Обратите се тиму за подршку директно на картици Подршка на свом налогу или путем е-поште."},"dlCopy":{"label":"APLIKACIJE I PREUZIMANJA","titleSuffix":"na vašim uređajima.","intro":"Izaberite platformu i preuzmite aplikaciju.","download":"Preuzmi","account":"Otvorite nalog","extensions":"Proširenja pregledača","platforms":["Windows 10 i 11 · x64","Apple Silicon i Intel","iPhone, iPad i Apple TV","Telefoni i Android TV","Debian i Ubuntu · amd64"],"firefox":"Dodatak za Firefox"},"planNamesA":{"trial":"Пробни","basic":"Основни","monthly":"1 месец","quarterly":"3 месеца","complete":"Комплетни","yearly":"12 месеци"},"planNamesB":{"trial":"Пробни","monthly":"1 месец","basic":"1 месец","quarterly":"3 месеца","yearly":"12 месеци","complete":"12 месеци"},"iosQrTitle":"iOS / iPadOS / Apple TV — претплата једним кликом и QR код","statusLabels":{"active":"Активна","trial":"Пробни","expired":"Истекла","paused":"Паузирана","canceled":"Отказана","cancelled":"Отказана","none":"Нема активног плана"},"planLabels":{"trial":"Пробни","basic":"Основни","plus":"Плус","complete":"Потпуни","monthly":"1 месец","quarterly":"3 месеца","yearly":"12 месеци","1 month":"1 месец","3 months":"3 месеца","12 months":"12 месеци"},"tierLabels":{"standard":"стандардни","pro":"про","vip":"VIP","trial":"пробни","basic":"основни","plus":"плус","complete":"потпуни"},"periodLabels":{"trial":"3 дана","basic":"1 мес.","monthly":"1 мес.","quarterly":"3 мес.","plus":"3 мес.","yearly":"12 мес.","complete":"12 мес."}},"bg":{"oauthUnavailable":"Доставчикът е временно недостъпен. Влезте с имейл.","oauthNetworkError":"Мрежова грешка при стартиране на OAuth. Опитайте вход с имейл.","devNoticeTitle":"Намираме се в заключителния етап на разработката","devNoticeBody":"Вашият профил е активен! Ще ви уведомим по имейл веднага щом услугата стартира напълно. Вече можете да изтеглите Android APK по-долу.","downloadApkNow":"Изтегли Android APK","phoneTitleLogin":"Вход с телефонен номер (SMS)","phoneTitleRegister":"Потвърди телефонен номер (SMS)","phoneTitleLink":"Свържи телефонен номер","phonePlaceholder":"+359 88 123 4567","phoneSendCode":"Изпрати SMS код","phoneCodePlaceholder":"6-цифрен код","phoneVerifyBtn":"Потвърди","phoneVerifiedReady":"✓ Номерът е потвърден.","phoneLinkedOk":"✓ Номерът е свързан.","consentRequiredSocial":"Моля, приемете Условията за ползване и Политиката за поверителност.","directSupportLabel":"Имейл за поддръжка:","myTicketsHeading":"Моите запитвания","writeReplyPlaceholder":"Напишете отговор...","sendReplyBtn":"Изпрати","supportSenderAgent":"Поддръжка","supportSenderYou":"Вие","exactMap":{"Overview & Profile":"Преглед и профил","Subscription":"Абонамент","VPN & Servers":"VPN и сървъри","Devices":"Устройства","Security":"Сигурност","Security & Support":"Сигурност и поддръжка","Contact Support":"Свържи се с поддръжката","Sign Out":"Изход","Trial":"Пробен","Basic":"Базов","3 Months":"3 месеца","Complete":"Пълен (12 мес.)","Nordel Personal Account":"Личен профил Nordel","Luni Personal Account":"Личен профил Luni","N1X Personal Account":"Личен профил N1X","Kuni Personal Account":"Личен профил Kuni","· Expires:":"· Изтича на:","Expires:":"Изтича на:","Trial — €0":"Пробен — €0","Trial — €1":"Пробен — €1","Basic — €7":"Базов — €7","1 Month — €7":"1 месец — €7","3 Months — €15":"3 месеца — €15","12 Months — €55":"12 месеца — €55","Complete — €55":"Пълен — €55","Loading servers...":"Зареждане на сървъри...","Loading devices...":"Зареждане на устройства...","Loading payments...":"Зареждане на плащания...","3 months":"3 месеца","Choose plan":"Изберете план","Email":"Имейл","Create account":"Създаване на акаунт","Nordel wishlist":"Списък на желанията Nordel","Continue with Google":"Продължете с Google","Continue with Apple":"Продължете с Apple","Trial - 1 month":"Пробен - 1 месец","Once for a new user":"Еднократно за нов потребител","By continuing, you agree to our":"Продължавайки, вие се съгласявате с нашите","and":"и","Terms of Use":"Условия за ползване","Privacy Policy":"Политика за поверителност","you@example.com":"vie@example.com","Alex":"Алекс","Email address":"Имейл адрес","Password":"Парола","Enter your email address":"Въведете вашия имейл адрес","Search for help articles":"Търсене в помощни статии","Display name":"Показвано име","Current password":"Текуща парола","New password (min 8 chars)":"Нова парола (мин. 8 знака)","Confirm new password":"Потвърдете новата парола","Support subject":"Тема на запитването","How can we help?":"Как можем да помогнем?","Signed in as":"Влезли сте като","Subscription Summary":"Обобщение на абонамента","Subscription & Plan":"Абонамент и план","VPN Key & Available Servers":"VPN ключ и налични сървъри","Connected Devices":"Свързани устройства","Billing":"Плащания","Billing History":"История на плащанията","Need help?":"Нуждаете се от помощ?","Contact our support team or manage your account security.":"Свържете се с нашия екип за поддръжка или управлявайте сигурността на профила.","Display Name":"Показвано име","Save Profile":"Запази профила","Current plan":"Текущ план","Selected Plan":"Избран план","Selected plan":"Избран план","Continue to Payment":"Към плащане","Continue to payment":"Към плащане","Show":"Покажи","Copy":"Копирай","Location":"Локация","Status":"Статус","Ping":"Пинг","Protocols":"Протоколи","Device":"Устройство","Platform":"Платформа","Last Active":"Последна активност","Action":"Действие","Date":"Дата","Plan":"План","Amount":"Сума","Revoke All Sessions":"Прекрати всички сесии","Current Password":"Текуща парола","New Password":"Нова парола","Confirm New Password":"Потвърдете новата парола","Update Password":"Обнови паролата","Support Subject":"Тема на запитването","Message":"Съобщение","Send Support Request":"Изпрати запитване","Choose Trial":"Избери пробен","Choose Basic":"Избери базов","Choose 3 Months":"Избери 3 месеца","Choose Complete":"Избери пълен","5 devices":"5 устройства","expired":"Изтекъл","Expired":"Изтекъл","Statuss":"Статус","Kod promocyjny":"Промо код","Promo code":"Промо код","Plan (jeśli wymagany)":"План (ако е необходимо)","Plan (if required)":"План (ако е необходимо)","Csomag (ha szükséges)":"План (ако е необходимо)","Apply Promo & Continue":"Приложи код и продължи","Apply promo code":"Приложи промо код","Verify phone number":"Потвърди телефонен номер","Support":"Поддръжка","Account":"Акаунт","Overview":"Преглед","Settings":"Настройки","Preferences":"Предпочитания","Help":"Помощ","Plans":"Планове","View plans":"Виж плановете","Manage subscription":"Управление на абонамента","Change plan":"Смени плана","Save changes":"Запази промените","Save profile":"Запази профила","Edit profile":"Редактирай профила","Account details":"Детайли за профила","Password & Sessions":"Парола и сесии","Password and sessions":"Парола и сесии","Revoke all sessions":"Прекрати всички сесии","Update password":"Обнови паролата","Support request":"Заявка за поддръжка","Send support request":"Изпрати заявка","Contact support":"Свържи се с поддръжката","Next renewal":"Следващо подновяване","Price":"Цена","Billing period":"Период на таксуване","Renewal":"Подновяване","Log out":"Изход","Sign out":"Изход","active":"Активен","Active":"Активен","trial":"Пробен","none":"Няма активен план","paused":"На пауза","Paused":"На пауза","canceled":"Отменен","Canceled":"Отменен","Apply":"Приложи","Continue to checkout":"Към плащане","Legal":"Правна информация","No servers available for this subscription.":"Няма налични сървъри за този абонамент.","No devices connected.":"Няма свързани устройства.","No devices connected yet.":"Все още няма свързани устройства.","No payments yet.":"Все още няма плащания.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — абонамент с 1 клик и QR код"},"signInLabel":"Вход","createAccountLabel":"Създай акаунт","accountLabel":"Акаунт","menuLabel":"Меню","languageLabel":"Език","officialBuilds":"Официални версии","promoHeading":"Промо код","promoPlanLabel":"План (ако е необходим)","promoApplyBtn":"Приложи","promoCheckoutBtn":"Към плащане","kuniTopics":{"start":"Изтеглете официалното приложение за Windows, macOS, Linux или Android от раздел Приложения или импортирайте iOS/Apple TV с QR код от профила си.","billing":"Всички планове са в EUR (€) за избрания период и защитават до 5 устройства едновременно.","trouble":"Влезте в профила си, за да управлявате устройствата, да нулирате паролата си или да изпратите запитване до поддръжката.","contact":"Свържете се с екипа за поддръжка директно от раздел Поддръжка в профила си или по имейл."},"dlCopy":{"label":"ПРИЛОЖЕНИЯ И ИЗТЕГЛЯНИЯ","titleSuffix":"на вашите устройства.","intro":"Изберете платформа и изтеглете приложението.","download":"Изтегляне","account":"Отворете акаунта си","extensions":"Разширения за браузъра","platforms":["Windows 10 и 11 · x64","Apple Silicon и Intel","iPhone, iPad и Apple TV","Телефони и Android TV","Debian и Ubuntu · amd64"],"firefox":"Добавка за Firefox"},"planNamesA":{"trial":"Пробен","basic":"Основен","monthly":"1 месец","quarterly":"3 месеца","complete":"Пълен","yearly":"12 месеца"},"planNamesB":{"trial":"Пробен","monthly":"1 месец","basic":"1 месец","quarterly":"3 месеца","yearly":"12 месеца","complete":"12 месеца"},"iosQrTitle":"iOS / iPadOS / Apple TV — абонамент с 1 клик и QR код","statusLabels":{"active":"Активен","trial":"Пробен","expired":"Изтекъл","paused":"На пауза","canceled":"Отменен","cancelled":"Отменен","none":"Няма активен план"},"planLabels":{"trial":"Пробен","basic":"Основен","plus":"Плюс","complete":"Пълен","monthly":"1 месец","quarterly":"3 месеца","yearly":"12 месеца","1 month":"1 месец","3 months":"3 месеца","12 months":"12 месеца"},"tierLabels":{"standard":"стандартен","pro":"про","vip":"VIP","trial":"пробен","basic":"основен","plus":"плюс","complete":"пълен"},"periodLabels":{"trial":"3 дни","basic":"1 мес.","monthly":"1 мес.","quarterly":"3 мес.","plus":"3 мес.","yearly":"12 мес.","complete":"12 мес."}},"hu":{"oauthUnavailable":"A szolgáltató átmenetileg nem érhető el. Kérjük, lépjen be e-mailben.","oauthNetworkError":"Hálózati hiba az OAuth indításakor. Próbálja a belépést e-mailben.","devNoticeTitle":"A fejlesztés utolsó szakaszában járunk","devNoticeBody":"Fiókja aktív! E-mailben értesítjük, amint a teljes szolgáltatás elindul. Az Android APK már most letölthető alább.","downloadApkNow":"Android APK letöltése","phoneTitleLogin":"Bejelentkezés telefonszámmal (SMS)","phoneTitleRegister":"Telefonszám megerősítése (SMS)","phoneTitleLink":"Telefonszám összekapcsolása","phonePlaceholder":"+36 20 123 4567","phoneSendCode":"SMS-kód küldése","phoneCodePlaceholder":"6 jegyű kód","phoneVerifyBtn":"Megerősítés","phoneVerifiedReady":"✓ Telefonszám megerősítve.","phoneLinkedOk":"✓ Telefonszám hozzárendelve.","consentRequiredSocial":"Kérjük, fogadja el a Felhasználási feltételeket és az Adatvédelmi irányelveket.","directSupportLabel":"Támogatási e-mail:","myTicketsHeading":"Támogatási jegyeim","writeReplyPlaceholder":"Írjon választ...","sendReplyBtn":"Küldés","supportSenderAgent":"Támogatás","supportSenderYou":"Ön","exactMap":{"Overview & Profile":"Áttekintés és profil","Subscription":"Előfizetés","VPN & Servers":"VPN és szerverek","Devices":"Eszközök","Security":"Biztonság","Security & Support":"Biztonság és támogatás","Contact Support":"Kapcsolatfelvétel","Sign Out":"Kijelentkezés","Trial":"Próba","Basic":"Alap","3 Months":"3 hónap","Complete":"Teljes (12 hó)","Nordel Personal Account":"Nordel személyes fiók","Luni Personal Account":"Luni személyes fiók","N1X Personal Account":"N1X személyes fiók","Kuni Personal Account":"Kuni személyes fiók","· Expires:":"· Lejár:","Expires:":"Lejár:","Trial — €0":"Próba — €0","Trial — €1":"Próba — €1","Basic — €7":"Alap — €7","1 Month — €7":"1 hónap — €7","3 Months — €15":"3 hónap — €15","12 Months — €55":"12 hónap — €55","Complete — €55":"Teljes — €55","Loading servers...":"Szerverek betöltése...","Loading devices...":"Eszközök betöltése...","Loading payments...":"Fizetések betöltése...","3 months":"3 hónap","Choose plan":"Csomag választása","Email":"E-mail","Create account":"Fiók létrehozása","Nordel wishlist":"Nordel várólista","Continue with Google":"Folytatás Google-lal","Continue with Apple":"Folytatás Apple-lel","Trial - 1 month":"Próba - 1 hónap","Once for a new user":"Egyszer új felhasználónak","By continuing, you agree to our":"A folytatással elfogadja","and":"és","Terms of Use":"Felhasználási feltételeinket","Privacy Policy":"Adatvédelmi irányelveinket","you@example.com":"on@example.com","Alex":"Alex","Email address":"E-mail-cím","Password":"Jelszó","Enter your email address":"Adja meg az e-mail-címét","Search for help articles":"Keresés a súgócikkek között","Display name":"Megjelenített név","Current password":"Jelenlegi jelszó","New password (min 8 chars)":"Új jelszó (min. 8 karakter)","Confirm new password":"Új jelszó megerősítése","Support subject":"Támogatási tárgy","How can we help?":"Miben segíthetünk?","Signed in as":"Bejelentkezve mint","Subscription Summary":"Előfizetés összegzése","Subscription & Plan":"Előfizetés és csomag","VPN Key & Available Servers":"VPN-kulcs és elérhető szerverek","Connected Devices":"Csatlakoztatott eszközök","Billing":"Számlázás","Billing History":"Fizetési előzmények","Need help?":"Segítségre van szüksége?","Contact our support team or manage your account security.":"Lépjen kapcsolatba ügyfélszolgálatunkkal, vagy kezelje fiókja biztonságát.","Display Name":"Megjelenített név","Save Profile":"Profil mentése","Current plan":"Jelenlegi csomag","Selected Plan":"Kiválasztott csomag","Selected plan":"Kiválasztott csomag","Continue to Payment":"Tovább a fizetéshez","Continue to payment":"Tovább a fizetéshez","Show":"Megjelenítés","Copy":"Másolás","Location":"Helyszín","Status":"Állapot","Ping":"Ping","Protocols":"Protokollok","Device":"Eszköz","Platform":"Platform","Last Active":"Utoljára aktív","Action":"Művelet","Date":"Dátum","Plan":"Csomag","Amount":"Összeg","Revoke All Sessions":"Összes munkamenet visszavonása","Current Password":"Jelenlegi jelszó","New Password":"Új jelszó","Confirm New Password":"Új jelszó megerősítése","Update Password":"Jelszó frissítése","Support Subject":"Támogatási tárgy","Message":"Üzenet","Send Support Request":"Kérelem küldése","Choose Trial":"Próba választása","Choose Basic":"Alap választása","Choose 3 Months":"3 hónap választása","Choose Complete":"Teljes választása","5 devices":"5 eszköz","expired":"Lejárt","Expired":"Lejárt","Statuss":"Állapot","Kod promocyjny":"Promóciós kód","Promo code":"Promóciós kód","Plan (jeśli wymagany)":"Csomag (ha szükséges)","Plan (if required)":"Csomag (ha szükséges)","Csomag (ha szükséges)":"Csomag (ha szükséges)","Apply Promo & Continue":"Kód alkalmazása és folytatás","Apply promo code":"Promóciós kód alkalmazása","Verify phone number":"Telefonszám megerősítése","Support":"Támogatás","Account":"Fiók","Overview":"Áttekintés","Settings":"Beállítások","Preferences":"Beállítások","Help":"Súgó","Plans":"Csomagok","View plans":"Csomagok megtekintése","Manage subscription":"Előfizetés kezelése","Change plan":"Csomag módosítása","Save changes":"Módosítások mentése","Save profile":"Profil mentése","Edit profile":"Profil szerkesztése","Account details":"Fiókadatok","Password & Sessions":"Jelszó és munkamenetek","Password and sessions":"Jelszó és munkamenetek","Revoke all sessions":"Összes munkamenet kijelentkeztetése","Update password":"Jelszó frissítése","Support request":"Támogatási kérés","Send support request":"Kérés küldése","Contact support":"Kapcsolat a támogatással","Next renewal":"Következő megújítás","Price":"Ár","Billing period":"Számlázási időszak","Renewal":"Megújítás","Log out":"Kijelentkezés","Sign out":"Kijelentkezés","active":"Aktív","Active":"Aktív","trial":"Próba","none":"Nincs aktív csomag","paused":"Szüneteltetve","Paused":"Szüneteltetve","canceled":"Lemondva","Canceled":"Lemondva","Apply":"Alkalmaz","Continue to checkout":"Tovább a fizetéshez","Legal":"Jogi információk","No servers available for this subscription.":"Ehhez az előfizetéshez nem érhető el szerver.","No devices connected.":"Nincs csatlakoztatott eszköz.","No devices connected yet.":"Még nincs csatlakoztatott eszköz.","No payments yet.":"Még nincs fizetés.","iOS / iPadOS / Apple TV — 1-Click Subscription & QR":"iOS / iPadOS / Apple TV — 1 kattintásos előfizetés és QR-kód"},"signInLabel":"Bejelentkezés","createAccountLabel":"Fiók létrehozása","accountLabel":"Fiók","menuLabel":"Menü","languageLabel":"Nyelv","officialBuilds":"Hivatalos kiadások","promoHeading":"Promóciós kód","promoPlanLabel":"Csomag (ha szükséges)","promoApplyBtn":"Alkalmaz","promoCheckoutBtn":"Tovább a fizetéshez","kuniTopics":{"start":"Töltse le a hivatalos alkalmazást Windows, macOS, Linux vagy Android rendszerre az Alkalmazások részben, vagy importálja iOS/Apple TV eszközre QR-kóddal.","billing":"Minden csomag ára EUR (€) pénznemben értendő a választott időszakra, és egyszerre legfeljebb 5 eszközt véd.","trouble":"Jelentkezzen be fiókjába az eszközök kezeléséhez, a jelszó visszaállításához vagy támogatási jegy küldéséhez.","contact":"Lépjen kapcsolatba ügyfélszolgálatunkkal közvetlenül a fiók Támogatás fülén vagy e-mailben."},"dlCopy":{"label":"ALKALMAZÁSOK ÉS LETÖLTÉSEK","titleSuffix":"az eszközeiden.","intro":"Válaszd ki a platformot, majd töltsd le az alkalmazást.","download":"Letöltés","account":"Fiók megnyitása","extensions":"Böngészőbővítmények","platforms":["Windows 10 és 11 · x64","Apple Silicon és Intel","iPhone, iPad és Apple TV","Telefonok és Android TV","Debian és Ubuntu · amd64"],"firefox":"Firefox-bővítmény"},"planNamesA":{"trial":"Próba","basic":"Alap","monthly":"1 hónap","quarterly":"3 hónap","complete":"Teljes","yearly":"12 hónap"},"planNamesB":{"trial":"Próba","monthly":"1 hónap","basic":"1 hónap","quarterly":"3 hónap","yearly":"12 hónap","complete":"12 hónap"},"iosQrTitle":"iOS / iPadOS / Apple TV — 1 kattintásos előfizetés és QR-kód","statusLabels":{"active":"Aktív","trial":"Próba","expired":"Lejárt","paused":"Szüneteltetve","canceled":"Lemondva","cancelled":"Lemondva","none":"Nincs aktív csomag"},"planLabels":{"trial":"Próba","basic":"Alap","plus":"Plusz","complete":"Teljes","monthly":"1 hónap","quarterly":"3 hónap","yearly":"12 hónap","1 month":"1 hónap","3 months":"3 hónap","12 months":"12 hónap"},"tierLabels":{"standard":"normál","pro":"pro","vip":"VIP","trial":"próba","basic":"alap","plus":"plusz","complete":"teljes"},"periodLabels":{"trial":"3 nap","basic":"1 hó","monthly":"1 hó","quarterly":"3 hó","plus":"3 hó","yearly":"12 hó","complete":"12 hó"}}};

  // Build reverse map from ALL 13 locales -> canonical English exactMap key (immutable Title Case)
  var REVERSE_EXACT_MAP = Object.create(null);
  (function buildReverseMap() {
    var enMap = (DICT_13.en && DICT_13.en.exactMap) || {};
    var enKeys = Object.keys(enMap);
    for (var i = 0; i < enKeys.length; i++) {
      var k = enKeys[i];
      REVERSE_EXACT_MAP[k] = k;
      if (enMap[k]) REVERSE_EXACT_MAP[enMap[k]] = k;
    }
    for (var li = 0; li < SUPPORTED_13.length; li++) {
      var loc = SUPPORTED_13[li];
      var lMap = (DICT_13[loc] && DICT_13[loc].exactMap) || {};
      for (var j = 0; j < enKeys.length; j++) {
        var canonicalKey = enKeys[j];
        var val = lMap[canonicalKey];
        if (val && !REVERSE_EXACT_MAP[val]) {
          REVERSE_EXACT_MAP[val] = canonicalKey;
        }
      }
    }
  })();

  function detectBrowserLocale13() {
    try {
      var list = (window.navigator && Array.isArray(window.navigator.languages) && window.navigator.languages.length)
        ? window.navigator.languages
        : [window.navigator && (window.navigator.language || window.navigator.userLanguage) || "en"];
      for (var i = 0; i < list.length; i++) {
        var code = String(list[i] || "").split(/[-_]/)[0].toLowerCase();
        if (SUPPORTED_13.indexOf(code) !== -1) return code;
      }
    } catch (_) {}
    return "en";
  }

  function purgeLegacyLangKeys() {
    try {
      if (!Array.isArray(LEGACY_LANG_KEYS)) return;
      var cur = window.localStorage.getItem(LANG_STORAGE_KEY);
      for (var i = 0; i < LEGACY_LANG_KEYS.length; i++) {
        var legKey = LEGACY_LANG_KEYS[i];
        var legVal = window.localStorage.getItem(legKey);
        if (legVal !== null) {
          window.localStorage.removeItem(legKey);
          if ((!cur || window.localStorage.getItem(USER_LANG_CHOSEN_KEY) !== "1") && SUPPORTED_13.indexOf(legVal) !== -1) {
            cur = legVal;
            window.localStorage.setItem(LANG_STORAGE_KEY, legVal);
            window.localStorage.setItem(USER_LANG_CHOSEN_KEY, "1");
          }
        }
      }
      if (cur && SUPPORTED_13.indexOf(cur) === -1) {
        window.localStorage.removeItem(LANG_STORAGE_KEY);
      }
    } catch (_) {}
  }
  purgeLegacyLangKeys();

  var currentPlans = null;
  var currentPortalSubscription = null;

  if (typeof window !== "undefined" && typeof window.fetch === "function" && origFetch) {
    window.fetch = function (input, init) {
      var urlStr = typeof input === "string" ? input : (input && input.url ? input.url : "");
      var nextInit = init;
      if (urlStr && urlStr.indexOf("/api/v1/portal/auth/") !== -1 && init && typeof init === "object") {
        try {
          var hdrs = Object.assign({}, init.headers || {});
          if (!hdrs["X-Brand-Slug"] && !hdrs["x-brand-slug"]) {
            hdrs["X-Brand-Slug"] = BRAND;
          }
          var nextBody = init.body;
          if (typeof nextBody === "string" && nextBody.trim().charAt(0) === "{") {
            var parsedBody = JSON.parse(nextBody);
            if (parsedBody && typeof parsedBody === "object" && !Array.isArray(parsedBody) && !parsedBody.site_id) {
              parsedBody.site_id = BRAND;
              nextBody = JSON.stringify(parsedBody);
            }
          }
          nextInit = Object.assign({}, init, { headers: hdrs, body: nextBody });
        } catch (_) {}
      }
      var p = origFetch.call(this, input, nextInit);
      if (urlStr && (
        urlStr.indexOf("/api/v1/portal/subscription") !== -1 ||
        urlStr.indexOf("/api/v1/portal/me") !== -1 ||
        urlStr.indexOf("/api/v1/portal/promo-redemptions") !== -1 ||
        urlStr.indexOf("/api/v1/client/bootstrap") !== -1 ||
        urlStr.indexOf("/api/v1/client/devices") !== -1 ||
        urlStr.indexOf("/_api/servers") !== -1
      )) {
        p.then(function (resp) {
          if (!resp || !resp.ok || typeof resp.clone !== "function") return;
          resp.clone().json().then(function (data) {
            if (data && data.subscription && typeof data.subscription === "object") {
              currentPortalSubscription = data.subscription;
            }
            window.setTimeout(translateAccountDashboardDom, 0);
            window.setTimeout(translateAccountDashboardDom, 80);
          }).catch(function () {});
        }).catch(function () {});
      }
      return p;
    };
  }
  var currentSiteConfig = {
    launch_mode: "prelaunch_register",
    checkout_enabled: false,
    auth_providers: { google: false, apple: false, phone: false }
  };

  function getLang() {
    var raw = "";
    try {
      var saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      raw = (saved && SUPPORTED_13.indexOf(saved) !== -1)
        ? saved
        : ((document.documentElement && document.documentElement.lang) || detectBrowserLocale13() || "en");
    } catch (_) {
      raw = (document.documentElement && document.documentElement.lang) || detectBrowserLocale13() || "en";
    }
    var code = String(raw || "en").split(/[-_]/)[0].slice(0, 2).toLowerCase();
    return SUPPORTED_13.indexOf(code) !== -1 ? code : "en";
  }

  function getDict() {
    var l = getLang();
    return DICT_13[l] || DICT_13.en;
  }

  window.__VPNS_BRAND_SLUG__ = BRAND;
  function clearStoredPortalSession() {
    try { window.localStorage.removeItem(STORAGE_PREFIX + ":token"); } catch (_) {}
  }

  // Never restore a token cleared by the SDK or another tab.
  function getPortalToken() {
    try { return window.localStorage.getItem(STORAGE_PREFIX + ":token"); }
    catch (_) { return null; }
  }

  function isAuthenticatedPortalSession() {
    var tok = getPortalToken();
    return Boolean(tok && String(tok).trim());
  }

  function isLogoutControl(el) {
    return Boolean(
      el &&
      el.closest &&
      el.closest("[data-logout], [data-demo-logout], [data-logout-all], [data-signout], [data-demo-signout], [data-vpns-signout]")
    );
  }

  function isGuestAuthPathname(pathname) {
    var segs = String(pathname || "").toLowerCase().split("/").filter(Boolean);
    var last = segs.length ? segs[segs.length - 1] : "";
    if (last.slice(-5) === ".html") last = last.slice(0, -5);
    return last === "login" || last === "create-account";
  }

  function isSameOriginGuestAuthLink(rawHref) {
    if (!rawHref) return false;
    var trimmed = String(rawHref).trim();
    if (!trimmed || trimmed.charAt(0) === "#") return false;
    var lower = trimmed.toLowerCase();
    if (lower.indexOf("mailto:") === 0 || lower.indexOf("tel:") === 0 || lower.indexOf("javascript:") === 0) return false;
    try {
      var u = new URL(trimmed, window.location.href);
      if (u.origin !== window.location.origin) return false;
      return isGuestAuthPathname(u.pathname);
    } catch (_) {
      var clean = lower.split("#")[0].split("?")[0];
      return isGuestAuthPathname(clean);
    }
  }

  function resolveAccountDestForGuestAuthUrl(rawHrefOrSearch) {
    var plan = "";
    try {
      var raw = String(rawHrefOrSearch || "").trim();
      if (raw.charAt(0) === "?") {
        plan = new URLSearchParams(raw).get("plan") || "";
      } else if (raw) {
        plan = new URL(raw, window.location.href).searchParams.get("plan") || "";
      }
    } catch (_) {}
    if (!plan) {
      try { plan = new URLSearchParams(window.location.search || "").get("plan") || ""; } catch (_) {}
    }
    if (plan && /^[a-z0-9_-]{1,64}$/i.test(plan)) {
      return "./account.html?plan=" + encodeURIComponent(plan);
    }
    return "./account.html";
  }

  function syncAuthenticatedGuestAuthLinks() {
    if (typeof document === "undefined" || !document.querySelectorAll) return;
    var authed = isAuthenticatedPortalSession();
    var d = getDict();
    var accountText = (d && d.accountLabel) || "Account";

    if (document.documentElement && document.documentElement.setAttribute) {
      document.documentElement.setAttribute("data-auth-state", authed ? "authenticated" : "guest");
    }

    document.querySelectorAll("a[data-account-link]").forEach(function (link) {
      link.setAttribute("href", authed ? "./account.html" : "./login.html");
      if (authed) {
        link.hidden = false;
        link.removeAttribute("hidden");
        link.removeAttribute("aria-hidden");
        link.style.removeProperty("display");
      } else if (link.hasAttribute("data-auth-only")) {
        link.hidden = true;
        link.setAttribute("hidden", "");
        link.setAttribute("aria-hidden", "true");
      }
    });

    document.querySelectorAll("a[href], a[data-vpns-guest-href]").forEach(function (a) {
      if (isLogoutControl(a)) return;
      if (
        a.hasAttribute("data-account-link") ||
        a.hasAttribute("data-auth-only") ||
        a.hasAttribute("data-vpns-drawer-account") ||
        a.hasAttribute("data-vpns-mobile-person")
      ) {
        return;
      }
      var origHref = a.getAttribute("data-vpns-guest-href") || a.getAttribute("href") || "";
      if (!isSameOriginGuestAuthLink(origHref)) return;

      if (!a.hasAttribute("data-vpns-guest-href")) {
        a.setAttribute("data-vpns-guest-href", origHref);
        if (a.hasAttribute("data-i18n")) {
          a.setAttribute("data-vpns-guest-i18n", a.getAttribute("data-i18n") || "");
        }
        var firstSpan = (a.children && a.children.length === 1 && a.children[0].tagName === "SPAN") ? a.children[0] : null;
        if (firstSpan) {
          if (firstSpan.hasAttribute("data-i18n")) {
            firstSpan.setAttribute("data-vpns-guest-span-i18n", firstSpan.getAttribute("data-i18n") || "");
          }
          firstSpan.setAttribute("data-vpns-guest-span-text", firstSpan.textContent || "");
        } else if (!a.children || a.children.length === 0) {
          a.setAttribute("data-vpns-guest-text", a.textContent || "");
        }
      }

      var isNavOrGuestOnly =
        a.hasAttribute("data-guest-only") ||
        a.hasAttribute("data-vpns-drawer-login") ||
        a.hasAttribute("data-vpns-drawer-register") ||
        Boolean(a.closest && a.closest("header, footer, .header, .site-header, .footer, .site-footer, [data-nav-root], .vpns-mobile-drawer-auth"));

      if (isNavOrGuestOnly) {
        if (authed) {
          a.setAttribute("href", resolveAccountDestForGuestAuthUrl(origHref));
          a.hidden = true;
          a.setAttribute("hidden", "");
          a.setAttribute("aria-hidden", "true");
          a.style.display = "none";
        } else {
          a.setAttribute("href", origHref);
          a.hidden = false;
          a.removeAttribute("hidden");
          a.removeAttribute("aria-hidden");
          a.style.removeProperty("display");
        }
        return;
      }

      var spanEl = (a.children && a.children.length === 1 && a.children[0].tagName === "SPAN") ? a.children[0] : null;
      if (authed) {
        a.setAttribute("href", resolveAccountDestForGuestAuthUrl(origHref));
        if (a.hasAttribute("data-i18n")) a.removeAttribute("data-i18n");
        if (spanEl) {
          if (spanEl.hasAttribute("data-i18n")) spanEl.removeAttribute("data-i18n");
          spanEl.textContent = accountText;
        } else if (!a.children || a.children.length === 0) {
          a.textContent = accountText;
        }
      } else {
        a.setAttribute("href", origHref);
        if (a.hasAttribute("data-vpns-guest-i18n")) {
          a.setAttribute("data-i18n", a.getAttribute("data-vpns-guest-i18n") || "");
        }
        if (spanEl) {
          if (spanEl.hasAttribute("data-vpns-guest-span-i18n")) {
            spanEl.setAttribute("data-i18n", spanEl.getAttribute("data-vpns-guest-span-i18n") || "");
          }
          if (spanEl.hasAttribute("data-vpns-guest-span-text")) {
            spanEl.textContent = spanEl.getAttribute("data-vpns-guest-span-text") || spanEl.textContent;
          }
        } else if (a.hasAttribute("data-vpns-guest-text") && (!a.children || a.children.length === 0)) {
          a.textContent = a.getAttribute("data-vpns-guest-text") || a.textContent;
        }
      }
    });
  }

  var onAccountPage = /\/account(?:\.html)?\/?$/i.test(window.location.pathname);
  var signingOut = false;
  function checkAccountSession() {
    if (onAccountPage && !signingOut && !isAuthenticatedPortalSession()) {
      window.location.replace("./login.html");
    }
  }

  if (onAccountPage) {
    window.addEventListener("focus", checkAccountSession);
    document.addEventListener("visibilitychange", checkAccountSession);
    // Storage events only reach other documents, not the tab that cleared storage.
    window.setInterval(checkAccountSession, 1000);
  }

  window.addEventListener("pageshow", function (event) {
    if (event.persisted) signingOut = false;
    checkAccountSession();
    if (event.persisted) guardAuthenticatedUserOnAuthPages();
    syncAuthenticatedGuestAuthLinks();
  });

  window.addEventListener("nordel-session-expired", function () {
    checkAccountSession();
    syncAuthenticatedGuestAuthLinks();
    if (typeof syncMobileHeaderState === "function") syncMobileHeaderState();
  });

  window.addEventListener("storage", function (event) {
    if (event.key === null || event.key === STORAGE_PREFIX + ":token") {
      checkAccountSession();
      guardAuthenticatedUserOnAuthPages();
    }
    syncAuthenticatedGuestAuthLinks();
    if (typeof syncMobileHeaderState === "function") syncMobileHeaderState();
  });

  document.addEventListener("click", function (ev) {
    // The logout handler and the SDK need the token to revoke the session.
    if (isLogoutControl(ev.target)) return;
    if (!isAuthenticatedPortalSession()) return;
    var anchor = ev.target && ev.target.closest && ev.target.closest("a[href], a[data-vpns-guest-href]");
    if (anchor && !isLogoutControl(anchor)) {
      var curHref = anchor.getAttribute("href") || "";
      var savedHref = anchor.getAttribute("data-vpns-guest-href") || "";
      if (isSameOriginGuestAuthLink(curHref)) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        window.location.assign(resolveAccountDestForGuestAuthUrl(savedHref || curHref));
        return;
      }
    }
    var planBtn = ev.target && ev.target.closest && ev.target.closest("[data-open-checkout], [data-checkout-plan], [data-select-plan], [data-plan-trigger], [data-plan-action='register'], .plan button, .plan-card button, .pricing-card button, [data-plan-card] button:not([data-account-select-plan])");
    if (
      planBtn &&
      !planBtn.hasAttribute("data-wishlist-open") &&
      !planBtn.closest("[data-portal-account], [data-account-app], .account-page, [data-vpns-unified-checkout]")
    ) {
      var pCode = planBtn.getAttribute("data-open-checkout")
        || planBtn.getAttribute("data-checkout-plan")
        || planBtn.getAttribute("data-select-plan")
        || (planBtn.closest("[data-plan-card]") && planBtn.closest("[data-plan-card]").getAttribute("data-plan-card"))
        || "";
      if ((!pCode || pCode === "plan") && planBtn.getAttribute("data-plan-action") === "register") {
        var checkedRadio = document.querySelector("dialog input[name='plan_code']:checked, input[name='checkout-plan']:checked, select#checkout-plan");
        if (checkedRadio && checkedRadio.value) pCode = checkedRadio.value;
      }
      ev.preventDefault();
      ev.stopPropagation();
      ev.stopImmediatePropagation();
      if (typeof trackGaEvent === "function" && typeof currentSiteConfig === "object" && currentSiteConfig) {
        trackGaEvent("select_plan_click", { plan_code: pCode || "plan", launch_mode: currentSiteConfig.launch_mode });
      }
      if (pCode && pCode !== "plan" && typeof saveSelectedPlanIntent === "function") {
        saveSelectedPlanIntent(pCode);
      }
      var openDlg = document.querySelector("dialog[open]");
      if (openDlg && typeof openDlg.close === "function") openDlg.close();
      window.location.assign(
        pCode && pCode !== "plan"
          ? ("./account.html?plan=" + encodeURIComponent(pCode) + "#subscription")
          : "./account.html#subscription"
      );
    }
  }, true);


  function applyLanguageToNativeSelects(targetCode, persistChoice) {
    if (!targetCode || SUPPORTED_13.indexOf(targetCode) === -1) return;
    var savedY = window.scrollY || 0;
    var savedX = window.scrollX || 0;
    try {
      if (persistChoice) {
        window.localStorage.setItem(LANG_STORAGE_KEY, targetCode);
        window.localStorage.setItem(USER_LANG_CHOSEN_KEY, "1");
      }
      purgeLegacyLangKeys();
    } catch (_) {}
    document.documentElement.lang = targetCode;
    var selects = document.querySelectorAll("[data-language-select]");
    var dispatched = false;
    selects.forEach(function (sel) {
      if (sel.value !== targetCode) {
        sel.value = targetCode;
        if (!dispatched) {
          dispatched = true;
          sel.dispatchEvent(new window.Event("change", { bubbles: true }));
        }
      }
    });
    if (!persistChoice) {
      try {
        if (window.localStorage.getItem(USER_LANG_CHOSEN_KEY) !== "1") {
          window.localStorage.removeItem(LANG_STORAGE_KEY);
        }
      } catch (_) {}
    }
    if (!dispatched) {
      document.dispatchEvent(new window.CustomEvent("languagechange", { detail: { language: targetCode } }));
    }
    if ((window.scrollY || 0) !== savedY) {
      window.scrollTo(savedX, savedY);
    }
  }

  function ensureInitialBrowserLocale() {
    try {
      purgeLegacyLangKeys();
      var saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved && SUPPORTED_13.indexOf(saved) !== -1) {
        if (document.documentElement.lang !== saved) {
          applyLanguageToNativeSelects(saved, true);
        }
        return;
      }
    } catch (_) {}
    var browserLoc = detectBrowserLocale13();
    var docLoc = String((document.documentElement && document.documentElement.lang) || "en").split(/[-_]/)[0].toLowerCase();
    if (browserLoc && docLoc !== browserLoc) {
      applyLanguageToNativeSelects(browserLoc, false);
    }
  }

  // TG-009: Deduplicated GA4 Funnel Analytics Helper with beacon support
  function trackGaEvent(eventName, params, dedupeKey) {
    try {
      if (dedupeKey) {
        var seenKey = STORAGE_PREFIX + ":ga_dedupe:" + dedupeKey;
        if (window.localStorage.getItem(seenKey)) return;
        window.localStorage.setItem(seenKey, String(Date.now()));
      }
      var useBeacon = (eventName === "select_plan_click" || eventName === "cta_download_click" || eventName === "sign_up_start");
      var extra = useBeacon ? { transport_type: "beacon" } : {};
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, Object.assign({ brand: BRAND }, extra, params || {}));
      } else if (Array.isArray(window.dataLayer)) {
        window.dataLayer.push(Object.assign({ event: eventName, brand: BRAND }, extra, params || {}));
      }
    } catch (_) {}
  }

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

  var pendingLangScrollY = null;
  document.addEventListener("pointerdown", function (ev) {
    var t = ev.target && ev.target.closest && ev.target.closest(".locale-picker-trigger, .locale-picker-option, [data-language-select], [data-vpns-mobile-lang]");
    if (t) pendingLangScrollY = window.scrollY;
  }, true);
  document.addEventListener("click", function (ev) {
    var opt = ev.target && ev.target.closest && ev.target.closest(".locale-picker-option");
    if (opt) {
      pendingLangScrollY = window.scrollY;
      try {
        window.localStorage.setItem(USER_LANG_CHOSEN_KEY, "1");
        purgeLegacyLangKeys();
      } catch (_) {}
    }
  }, true);
  document.addEventListener("change", function (ev) {
    if (ev.target && ev.target.matches && ev.target.matches("[data-language-select]") && ev.isTrusted) {
      if (pendingLangScrollY === null) pendingLangScrollY = window.scrollY;
      try {
        window.localStorage.setItem(USER_LANG_CHOSEN_KEY, "1");
        purgeLegacyLangKeys();
      } catch (_) {}
    }
  }, true);

  function applySuggestedGeoLocale(suggested, detectedCountry) {
    try {
      if (window.localStorage.getItem(USER_LANG_CHOSEN_KEY) === "1") return;
      if (window.localStorage.getItem(LANG_STORAGE_KEY)) return;
    } catch (_) {}
    var browserLoc = detectBrowserLocale13();
    if (browserLoc !== "en") return;
    if (!detectedCountry || !suggested || suggested === "en" || SUPPORTED_13.indexOf(suggested) === -1) return;
    if (getLang() !== suggested) {
      applyLanguageToNativeSelects(suggested, false);
    }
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

  function prefillPromoInputs(code) {
    if (!code || typeof document === "undefined") return;
    document.querySelectorAll('input[name="promo_code"], input[name="code"], [data-promo-input], #promo-code').forEach(function (inp) {
      if (inp && !inp.value) inp.value = code;
    });
  }

  function renderAutoPromoBadge() {
    if (typeof document === "undefined" || !document.body) return;
    var promo = getSavedAutoPromo();
    var existing = document.querySelector("[data-vpns-auto-promo-badge]");
    if (existing) existing.remove();
    if (!promo || !promo.code) return;

    prefillPromoInputs(promo.code);

    var lang = getLang();
    var benefitText = "";
    if (promo.bonus_type === "discount_percent" && promo.value) {
      benefitText = lang === "ru"
        ? ("−" + promo.value + "% автоматически учтётся при оформлении")
        : ("−" + promo.value + "% auto-applied at checkout");
    } else if (promo.value) {
      benefitText = lang === "ru"
        ? ("+" + promo.value + " дн. бонуса при оформлении")
        : ("+" + promo.value + " bonus days at checkout");
    } else {
      benefitText = lang === "ru" ? "активирован для вашего аккаунта" : "activated for your account";
    }

    var badgeBar = document.createElement("div");
    badgeBar.setAttribute("data-vpns-auto-promo-badge", "true");
    badgeBar.setAttribute("data-promo-code", promo.code);
    badgeBar.style.cssText = "position:relative;z-index:9999;background:#0f2942;color:#ffffff;border-bottom:1px solid rgba(255,255,255,0.16);padding:9px 16px;text-align:center;font-size:13.5px;font-weight:600;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;";

    var labelSpan = document.createElement("span");
    labelSpan.textContent = lang === "ru" ? "Промокод партнёра активирован:" : "Partner offer activated:";
    badgeBar.appendChild(labelSpan);

    var codePill = document.createElement("code");
    codePill.textContent = promo.code;
    codePill.style.cssText = "padding:2px 9px;border-radius:6px;background:" + ACCENT + ";color:" + ON_ACCENT + ";font-weight:800;letter-spacing:0.04em;";
    badgeBar.appendChild(codePill);

    var subSpan = document.createElement("span");
    subSpan.style.opacity = "0.9";
    subSpan.textContent = "(" + benefitText + ")";
    badgeBar.appendChild(subSpan);

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "×";
    closeBtn.setAttribute("aria-label", lang === "ru" ? "Скрыть уведомление" : "Dismiss");
    closeBtn.style.cssText = "border:none;background:transparent;color:#ffffff;font-size:17px;line-height:1;cursor:pointer;opacity:0.75;padding:0 4px;";
    closeBtn.addEventListener("click", function () { badgeBar.remove(); });
    badgeBar.appendChild(closeBtn);

    var shell = document.querySelector("[data-page-shell]") || document.body;
    shell.insertBefore(badgeBar, shell.firstChild);
  }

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
          bonus_type: null,
          value: null,
          expiresAt: Date.now() + 30 * 86400 * 1000
        }));
      }
      var ac = url.searchParams.get("ac") || url.searchParams.get("attribution_context");
      if (!ac) {
        try {
          var existingAttrStr = window.localStorage.getItem(ATTR_KEY) || "";
          var m = /ac_[A-Za-z0-9]{40}/.exec(existingAttrStr);
          if (m && !getSavedAutoPromo()) ac = m[0];
        } catch (_) {}
      }
      if (ac && /^ac_[A-Za-z0-9]{20,64}$/.test(ac.trim())) {
        var cleanAc = ac.trim();
        var expMs = Date.now() + 30 * 86400 * 1000;
        window.localStorage.setItem(ATTR_KEY, JSON.stringify({ context: cleanAc, expiresAt: expMs }));
        if (window.fetch) {
          window.fetch("/api/v1/public/" + encodeURIComponent(BRAND) + "/attribution/confirm", {
            method: "POST",
            headers: { "Content-Type": "application/json", "X-Brand-Slug": BRAND },
            body: JSON.stringify({ attribution_context: cleanAc })
          })
            .then(function (r) { return r.ok ? r.json() : null; })
            .then(function (confirmed) {
              if (!confirmed) return;
              window.localStorage.setItem(ATTR_KEY, JSON.stringify({
                context: cleanAc,
                slug: confirmed.slug || null,
                subtag: confirmed.subtag || null,
                expiresAt: expMs
              }));
              if (confirmed.partner_code) {
                window.localStorage.setItem(REF_KEY, String(confirmed.partner_code).toLowerCase());
              }
              if (confirmed.auto_promo && confirmed.auto_promo.code) {
                window.localStorage.setItem(AUTO_PROMO_KEY, JSON.stringify({
                  code: String(confirmed.auto_promo.code).toUpperCase(),
                  bonus_type: confirmed.auto_promo.bonus_type || "discount_percent",
                  value: confirmed.auto_promo.value || null,
                  slug: confirmed.slug || null,
                  expiresAt: expMs
                }));
                renderAutoPromoBadge();
              }
            })
            .catch(function () {});
        }
      }
    } catch (_) {}
  })();

  var origFetch = window.fetch ? window.fetch.bind(window) : null;
  if (origFetch) {
    window.fetch = function (input, init) {
      var urlStr = typeof input === "string" ? input : (input && input.url ? input.url : "");
      try {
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

  function toBase64Url(bytes) {
    var bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return window.btoa(bin).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/g, "");
  }

  function generateVerifierAndChallenge() {
    var arr = new Uint8Array(32);
    window.crypto.getRandomValues(arr);
    var verifier = toBase64Url(arr);
    return window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)).then(function (hashBuf) {
      return { verifier: verifier, challenge: toBase64Url(new Uint8Array(hashBuf)) };
    });
  }

  function showPortalAuthMessage(msg, isError) {
    var statusEl = document.querySelector("[data-portal-status]");
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.textContent = msg;
    statusEl.style.borderColor = isError ? "#dc2626" : ACCENT;
  }

  function selectedAuthPlan() {
    var plan = new URLSearchParams(window.location.search).get("plan");
    if (plan && /^[a-z0-9_-]{1,64}$/i.test(plan)) return plan;
    return readSelectedPlanIntent();
  }

  function preservePlanBetweenAuthPages() {
    if (!/\/(?:login|create-account)\.html$/i.test(window.location.pathname)) return;
    var plan = selectedAuthPlan();
    if (!plan) return;
    var target = /\/login\.html$/i.test(window.location.pathname) ? "create-account.html" : "login.html";
    var targetPath = new URL("./" + target, window.location.href).pathname;
    document.querySelectorAll("main a[href]").forEach(function (link) {
      var url = new URL(link.href);
      if (url.origin !== window.location.origin || url.pathname !== targetPath) return;
      url.searchParams.set("plan", plan);
      link.href = url.href;
    });
  }

  function wireOAuthConsent(isRegisterPage) {
    var field = document.querySelector(isRegisterPage ? "input[name='accept_terms']" : "input[name='privacy_consent']");
    var social = document.querySelector(".social-auth");
    if (!field && !isRegisterPage && social) {
      var label = document.createElement("label");
      label.className = "checkbox-label";
      field = document.createElement("input");
      field.type = "checkbox";
      field.name = "privacy_consent";
      var copy = document.createElement("span");
      var ru = getLang() === "ru";
      var privacy = document.createElement("a");
      privacy.href = "./privacy.html";
      privacy.textContent = ru ? "Политикой конфиденциальности" : "Privacy Policy";
      var terms = document.createElement("a");
      terms.href = "./terms.html";
      terms.textContent = ru ? "Условиями использования" : "Terms of Use";
      copy.append(ru ? "Я соглашаюсь с " : "I agree to the ", privacy, ru ? " и " : " and ", terms);
      label.append(field, copy);
      social.prepend(label);
    }
    if (!field) return null;
    var error = document.createElement("p");
    error.id = "vpns-oauth-consent-error";
    error.className = "field-error";
    error.setAttribute("role", "alert");
    error.hidden = true;
    (field.closest("label") || field).after(error);
    var describedBy = field.getAttribute("aria-describedby");
    field.setAttribute("aria-describedby", (describedBy ? describedBy + " " : "") + error.id);
    field.addEventListener("change", function () {
      error.hidden = true;
      field.removeAttribute("aria-invalid");
    });
    return { field: field, error: error };
  }

  function wireSocialAndPhoneAuth() {
    var isRegisterPage = /create-account/i.test(window.location.pathname) || Boolean(document.querySelector("[data-portal-register], [data-form='register']"));
    var isLoginPage = /login/i.test(window.location.pathname) || Boolean(document.querySelector("[data-portal-login], [data-form='login']"));

    try {
      var qp = new URLSearchParams(window.location.search || "");
      var oauthErr = qp.get("oauth_error");
      if (oauthErr === "identity_link_required") {
        qp.delete("oauth_error");
        var cleanSearch = qp.toString();
        window.history.replaceState(null, "", window.location.pathname + (cleanSearch ? "?" + cleanSearch : "") + window.location.hash);
      } else if (oauthErr && oauthErr !== "oauth_cancelled") {
        var dictNow = getDict();
        var mappedOauthErr = oauthErr === "consent_required"
          ? dictNow.consentRequiredSocial
          : (oauthErr === "provider_unavailable" || oauthErr === "provider_not_configured" || oauthErr === "PROVIDER_NOT_CONFIGURED")
            ? dictNow.oauthUnavailable
            : ("OAuth: " + oauthErr.replace(/_/g, " "));
        showPortalAuthMessage(mappedOauthErr, true);
      }
    } catch (_) {}

    var consent = (isLoginPage || isRegisterPage) ? wireOAuthConsent(isRegisterPage) : null;
    syncOAuthProviderReadyDom(currentSiteConfig);
    document.querySelectorAll("[data-social-provider]").forEach(function (btn) {
      if (btn.getAttribute("data-vpns-oauth-bound") === "1") return;
      btn.setAttribute("data-vpns-oauth-bound", "1");
      btn.setAttribute("type", "button");
      btn.removeAttribute("disabled");

      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var provider = btn.getAttribute("data-social-provider");
        if (provider !== "google" && provider !== "apple") return;

        if (btn.disabled) return;
        var accepted = Boolean(consent && consent.field.checked);
        if (!accepted) {
          var message = getDict().consentRequiredSocial || "Please accept the Privacy Policy and Terms of Use.";
          if (consent) {
            consent.error.textContent = message;
            consent.error.hidden = false;
            consent.field.setAttribute("aria-invalid", "true");
            consent.field.focus();
          } else {
            showPortalAuthMessage(message, true);
          }
          return;
        }

        var intent = isRegisterPage ? "register" : "login";
        btn.disabled = true;
        if (isRegisterPage) trackGaEvent("sign_up_start", { method: provider });

        generateVerifierAndChallenge()
          .then(function (pkce) {
            try {
              window.sessionStorage.setItem(BRAND + ":oauth_verifier", pkce.verifier);
              var returnPage = isRegisterPage ? "./create-account.html" : "./login.html";
              var plan = selectedAuthPlan();
              window.sessionStorage.setItem(BRAND + ":oauth_return", returnPage + (plan ? "?plan=" + encodeURIComponent(plan) : ""));
              window.sessionStorage.setItem(BRAND + ":oauth_intent", intent);
            } catch (_) {}

            return origFetch("/api/v1/portal/auth/oauth/" + encodeURIComponent(provider) + "/start", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                "X-Brand-Slug": BRAND,
                "X-VPNS-Locale": getLang()
              },
              body: JSON.stringify({
                site_id: BRAND,
                intent: intent,
                language: getLang(),
                browser_challenge: pkce.challenge,
                consent_privacy: accepted,
                consent_terms: accepted,
                consent_accepted: accepted,
                privacy_version: "2026-12",
                terms_version: "2026-12"
              })
            });
          })
          .then(function (r) {
            return r.json().then(function (b) { return { ok: r.ok, body: b }; });
          })
          .then(function (res) {
            if (res.ok && res.body && res.body.authorization_url) {
              window.location.assign(res.body.authorization_url);
              return;
            }
            btn.disabled = false;
            var errMsg = (res.body && ((res.body.error && res.body.error.message) || res.body.message || res.body.code)) || getDict().oauthUnavailable;
            showPortalAuthMessage(errMsg, true);
          })
          .catch(function () {
            btn.disabled = false;
            showPortalAuthMessage(getDict().oauthNetworkError, true);
          });
      });
    });

    var socialSec = document.querySelector(".social-auth");
    var secPanel = document.getElementById("panel-security");
    var mountTarget = socialSec || (secPanel && getPortalToken() ? secPanel : null);
    if (!mountTarget || document.querySelector("[data-vpns-phone-auth]")) return;

    var intentMode = socialSec ? (isRegisterPage ? "register" : (isLoginPage ? "login" : "login")) : "link";
    var d = getDict();
    var phoneBox = document.createElement("div");
    phoneBox.className = "vpns-phone-auth";
    phoneBox.hidden = true;
    phoneBox.style.display = "none";
    phoneBox.setAttribute("aria-hidden", "true");
    phoneBox.setAttribute("data-vpns-phone-auth", intentMode);

    var titleEl = document.createElement("strong");
    titleEl.setAttribute("data-vpns-phone-title", intentMode);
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
    sendBtn.setAttribute("data-vpns-phone-send", "true");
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
    codeInput.setAttribute("data-vpns-phone-code", "true");
    codeInput.placeholder = d.phoneCodePlaceholder;
    var verifyBtn = document.createElement("button");
    verifyBtn.type = "button";
    verifyBtn.setAttribute("data-vpns-phone-verify", "true");
    verifyBtn.textContent = d.phoneVerifyBtn;
    step2.appendChild(codeInput);
    step2.appendChild(verifyBtn);
    phoneBox.appendChild(step2);

    var statusNote = document.createElement("div");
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
            statusNote.hidden = true;
          }
        })
        .catch(function () { sendBtn.disabled = false; });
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
          if (res.ok && res.body && res.body.token) {
            try { window.localStorage.setItem(STORAGE_PREFIX + ":token", res.body.token); } catch (_) {}
            trackGaEvent("login", { method: "phone" });
            window.location.replace("./account.html");
          }
        })
        .catch(function () { verifyBtn.disabled = false; });
    });

    mountTarget.appendChild(phoneBox);
  }

  function formatLocalizedPlanOption(planCode) {
    var d = getDict();
    var names = IS_GRID_A ? (d.planNamesA || DICT_13.en.planNamesA) : (d.planNamesB || DICT_13.en.planNamesB);
    var defaultPrices = IS_GRID_A
      ? { trial: 0, basic: 700, monthly: 700, quarterly: 1500, complete: 5500, yearly: 5500 }
      : { trial: 100, monthly: 700, basic: 700, quarterly: 1500, yearly: 5500, complete: 5500 };

    var minor = defaultPrices[planCode];
    if (Array.isArray(currentPlans) && currentPlans.length > 0) {
      var matched = currentPlans.find(function (pl) { return pl.plan_code === planCode; });
      if (matched && typeof matched.price_minor === "number") minor = matched.price_minor;
    }
    if (typeof minor !== "number") return null;
    var priceEur = minor % 100 === 0 ? ("€" + (minor / 100)) : ("€" + (minor / 100).toFixed(2));
    var labelName = (names && names[planCode]) || planCode;
    return labelName + " — " + priceEur;
  }

  function localizePlanToken(rawName, d) {
    if (!rawName) return "";
    var key = String(rawName).trim().toLowerCase();
    if (d.planLabels && d.planLabels[key]) return d.planLabels[key];
    var names = IS_GRID_A ? d.planNamesA : d.planNamesB;
    if (names && names[key]) return names[key];
    return String(rawName).trim();
  }

  function localizeTierToken(rawTier, d) {
    if (!rawTier) return "";
    var key = String(rawTier).trim().toLowerCase();
    if (d.tierLabels && d.tierLabels[key]) return d.tierLabels[key];
    if (d.periodLabels && d.periodLabels[key]) return d.periodLabels[key];
    return String(rawTier).trim();
  }

  function localizePeriodFromSub(sub, d) {
    if (!sub) return "—";
    var pMap = d.periodLabels || {};
    var code = String(sub.plan_code || sub.plan_name || "").trim().toLowerCase();
    if (pMap[code]) return pMap[code];
    if (sub.is_trial || (sub.duration_days && sub.duration_days <= 7)) return pMap.trial || "3 days";
    if (sub.duration_months === 12 || (sub.duration_days && sub.duration_days >= 330)) return pMap.yearly || "12 months";
    if (sub.duration_months === 3 || (sub.duration_days && sub.duration_days >= 80)) return pMap.quarterly || "3 months";
    return pMap.monthly || "1 month";
  }

  function localizeStatusToken(rawStatus, d) {
    if (!rawStatus) return "—";
    var key = String(rawStatus).trim().toLowerCase();
    if (d.statusLabels && d.statusLabels[key]) return d.statusLabels[key];
    if (d.exactMap && d.exactMap[key]) return d.exactMap[key];
    return String(rawStatus).trim();
  }

  function syncPortalSubscriptionDom(d) {
    var sub = currentPortalSubscription;
    if (sub) {
      var planBase = localizePlanToken(sub.plan_name || sub.plan_code, d);
      var periodStr = localizePeriodFromSub(sub, d);
      var tierStr = sub.access_tier ? localizeTierToken(sub.access_tier, d) : "";
      var statusStr = localizeStatusToken(sub.status, d);
      var dateStr = sub.expires_at ? new Date(sub.expires_at).toLocaleDateString(getLang()) : "—";
      var priceStr = "—";
      var minor = typeof sub.price_minor === "number" ? sub.price_minor : (typeof sub.price_cents === "number" ? sub.price_cents : null);
      if (minor !== null) {
        priceStr = "€" + (minor % 100 === 0 ? String(minor / 100) : (minor / 100).toFixed(2));
      }

      var planDisplay = (BRAND === "nordel" || BRAND === "n1x")
        ? (tierStr ? (planBase + " (" + tierStr + ")") : planBase)
        : ((BRAND === "luni" || BRAND === "kuni") && periodStr ? (planBase + " (" + periodStr + ")") : planBase);

      document.querySelectorAll("[data-sub-plan], [data-vpns-overview-plan]").forEach(function (el) {
        el.textContent = planDisplay || "—";
        el.setAttribute("data-vpns-plan-synced", "1");
      });
      document.querySelectorAll("[data-sub-status], [data-vpns-overview-status], .overview-subscription .status-badge, #panel-subscription .status-badge").forEach(function (el) {
        el.textContent = statusStr;
        el.setAttribute("data-vpns-plan-synced", "1");
      });
      document.querySelectorAll("[data-sub-period]").forEach(function (el) {
        el.textContent = periodStr;
        el.setAttribute("data-vpns-plan-synced", "1");
      });
      document.querySelectorAll("[data-sub-expires], [data-sub-renewal]").forEach(function (el) {
        el.textContent = dateStr;
        el.setAttribute("data-vpns-plan-synced", "1");
      });
      document.querySelectorAll("[data-sub-price]").forEach(function (el) {
        el.textContent = priceStr;
        el.setAttribute("data-vpns-plan-synced", "1");
      });
      var kuniOvDds = document.querySelectorAll(".overview-subscription .subscription-meta dd");
      if (kuniOvDds.length >= 3) {
        kuniOvDds[0].textContent = planDisplay || "—";
        kuniOvDds[0].setAttribute("data-vpns-plan-synced", "1");
        kuniOvDds[1].textContent = dateStr;
        kuniOvDds[1].setAttribute("data-vpns-plan-synced", "1");
        kuniOvDds[2].textContent = priceStr;
        kuniOvDds[2].setAttribute("data-vpns-plan-synced", "1");
      }
      return;
    }

    // Localize a rendered plan until subscription data is available.
    document.querySelectorAll("[data-sub-plan], [data-vpns-overview-plan]").forEach(function (el) {
      var text = (el.textContent || "").trim();
      var raw = el.getAttribute("data-vpns-raw-plan") || text;
      if (!raw || raw === "—") return;
      if (!el.hasAttribute("data-vpns-raw-plan") && /^[A-Za-z0-9 ]+(?:\s*\([A-Za-z0-9 _-]+\))?$/.test(raw)) {
        el.setAttribute("data-vpns-raw-plan", raw);
      }
      var parts = raw.match(/^([^(]+?)\s*\(([^)]+)\)$/);
      var localized = parts
        ? localizePlanToken(parts[1], d) + " (" + localizeTierToken(parts[2], d) + ")"
        : localizePlanToken(raw, d);
      if (localized && localized !== text) {
        el.textContent = localized;
        el.setAttribute("data-vpns-plan-synced", "1");
      }
    });
  }

  var isTranslatingDom = false;

  function translateAccountDashboardDom() {
    if (isTranslatingDom) return;
    isTranslatingDom = true;
    try {
      var d = getDict();
      var map = d.exactMap || {};

      var devNotice = document.querySelector(".account-development-notice");
      if (devNotice) {
        if (currentSiteConfig && currentSiteConfig.launch_mode === "live") {
          devNotice.hidden = true;
          devNotice.style.display = "none";
          document.querySelectorAll("[data-billing-ui]").forEach(function (el) {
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

      document.querySelectorAll("[data-vpns-tab-label]").forEach(function (el) {
        var key = el.getAttribute("data-vpns-tab-label");
        if (key && map[key]) el.textContent = map[key];
      });

      document.querySelectorAll("[data-vpns-phone-title]").forEach(function (el) {
        var mode = el.getAttribute("data-vpns-phone-title");
        el.textContent = mode === "login" ? d.phoneTitleLogin : (mode === "register" ? d.phoneTitleRegister : d.phoneTitleLink);
      });
      document.querySelectorAll("[data-vpns-phone-send]").forEach(function (el) { el.textContent = d.phoneSendCode; });
      document.querySelectorAll("[data-vpns-phone-verify]").forEach(function (el) { el.textContent = d.phoneVerifyBtn; });
      document.querySelectorAll("[data-vpns-phone-code]").forEach(function (el) { el.placeholder = d.phoneCodePlaceholder; });

      document.querySelectorAll("select[data-account-plan-select], [data-account-promo] select[name='plan_code'], [data-account-promo] select").forEach(function (sel) {
        var prevVal = sel.value;
        sel.querySelectorAll("option").forEach(function (opt) {
          if (!opt.value) return;
          var formatted = formatLocalizedPlanOption(opt.value);
          if (formatted) {
            opt.textContent = formatted;
            opt.setAttribute("data-vpns-plan-synced", "1");
          }
        });
        if (prevVal !== undefined) sel.value = prevVal;
      });

      document.querySelectorAll("[data-account-promo]").forEach(function (promoSec) {
        var h3 = promoSec.querySelector("#account-promo-heading, h3");
        if (h3 && d.promoHeading) h3.textContent = d.promoHeading;
        var labels = promoSec.querySelectorAll("label.portal-field > span:first-child, label.field-group > span:first-child");
        if (labels[0] && d.promoHeading) labels[0].textContent = d.promoHeading;
        var planLbl = promoSec.querySelector("[data-promo-plan] > span:first-child");
        if (planLbl && d.promoPlanLabel) planLbl.textContent = d.promoPlanLabel;
        var subBtn = promoSec.querySelector("button[type='submit']");
        if (subBtn && !subBtn.disabled && d.promoApplyBtn) subBtn.textContent = d.promoApplyBtn;
        var chkBtn = promoSec.querySelector("button[type='button']");
        if (chkBtn && d.promoCheckoutBtn) chkBtn.textContent = d.promoCheckoutBtn;
      });

      document.querySelectorAll("[data-vpns-support-email] [data-vpns-support-label]").forEach(function (el) {
        el.textContent = d.directSupportLabel;
      });
      document.querySelectorAll("[data-vpns-ios-qr-title]").forEach(function (el) {
        if (d.iosQrTitle) el.textContent = d.iosQrTitle;
        el.setAttribute("data-vpns-plan-synced", "1");
      });
      syncPortalSubscriptionDom(d);
      if (isLiveCheckoutActive() && Array.isArray(window.__vpnsBillingCache) && window.__vpnsBillingCache.length > 0) { unlockBillingUiAndLoadHistory(false); }

      if (BRAND === "kuni" && d.kuniTopics) {
        var topicHelp = document.querySelector("[data-topic-help]");
        if (topicHelp && !topicHelp.hidden) {
          var activeTopic = topicHelp.getAttribute("data-vpns-active-topic");
          if (activeTopic && d.kuniTopics[activeTopic]) {
            topicHelp.textContent = d.kuniTopics[activeTopic];
          }
        }
      }

      document.querySelectorAll(".privacy-consent").forEach(function (pc) {
        var pref = pc.querySelector("[data-consent-prefix]");
        if (pref && !pref.getAttribute("data-vpns-orig-en")) pref.setAttribute("data-vpns-orig-en", "I agree to the");
        var conj = pc.querySelector("[data-consent-conjunction]");
        if (conj && !conj.getAttribute("data-vpns-orig-en")) conj.setAttribute("data-vpns-orig-en", "and");
        var links = pc.querySelectorAll("a");
        if (links[0] && !links[0].getAttribute("data-vpns-orig-en")) links[0].setAttribute("data-vpns-orig-en", "Privacy Policy");
        if (links[1] && !links[1].getAttribute("data-vpns-orig-en")) links[1].setAttribute("data-vpns-orig-en", "Terms of Use");
      });

      var root = document.body || document.documentElement;
      if (!root) return;
      var selectors = "span, h1, h2, h3, h4, th, td, dt, dd, label, button, a, p, option, strong, small, li, div";
      root.querySelectorAll(selectors).forEach(function (el) {
        if (el.getAttribute("data-vpns-plan-synced") === "1") return;
        if (el.hasAttribute("data-vpns-tab-label")) return;
        if (el.closest && el.closest(".privacy-consent")) return;
        if (el.closest && el.closest("[data-legal-doc]")) return;
        if (el.children.length > 0) return;
        var orig = el.getAttribute("data-vpns-orig-en");
        var cur = (el.textContent || "").trim();
        if (!orig && cur) {
          var canonical = REVERSE_EXACT_MAP[cur];
          if (canonical) {
            el.setAttribute("data-vpns-orig-en", canonical);
            orig = canonical;
          }
        } else if (orig && !Object.prototype.hasOwnProperty.call(DICT_13.en.exactMap, orig)) {
          var repaired = REVERSE_EXACT_MAP[orig] || REVERSE_EXACT_MAP[cur];
          if (repaired) {
            el.setAttribute("data-vpns-orig-en", repaired);
            orig = repaired;
          }
        }
        if (orig && map[orig] && el.textContent !== map[orig]) {
          el.textContent = map[orig];
        }
      });

      root.querySelectorAll("input[placeholder], textarea[placeholder]").forEach(function (inp) {
        var origPh = inp.getAttribute("data-vpns-orig-placeholder");
        var curPh = (inp.getAttribute("placeholder") || "").trim();
        if (!origPh && curPh) {
          var canonicalPh = REVERSE_EXACT_MAP[curPh];
          if (canonicalPh) {
            inp.setAttribute("data-vpns-orig-placeholder", canonicalPh);
            origPh = canonicalPh;
          }
        }
        if (origPh && map[origPh]) {
          inp.setAttribute("placeholder", map[origPh]);
        }
      });

      if (typeof document.createTreeWalker === "function" && typeof NodeFilter !== "undefined") {
        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        var textNodes = [];
        var tn;
        while ((tn = walker.nextNode())) textNodes.push(tn);
        textNodes.forEach(function (node) {
          var parent = node.parentElement;
          if (!parent) return;
          var tag = parent.tagName;
          if (tag === "SCRIPT" || tag === "STYLE" || tag === "OPTION") return;
          if (parent.closest && parent.closest(".privacy-consent")) return;
          if (parent.closest && parent.closest("[data-legal-doc]")) return;
          if (parent.children.length === 0) return;
          var raw = node.nodeValue || "";
          var trimmed = raw.trim();
          if (!trimmed) return;
          var origTxt = node.__vpnsOrigText;
          if (!origTxt) {
            var canonicalTxt = REVERSE_EXACT_MAP[trimmed];
            if (canonicalTxt) {
              node.__vpnsOrigText = canonicalTxt;
              origTxt = canonicalTxt;
            }
          }
          if (origTxt && map[origTxt]) {
            var leadLen = raw.length - raw.trimStart().length;
            var trailLen = raw.length - raw.trimEnd().length;
            var lead = leadLen > 0 ? raw.slice(0, leadLen) : "";
            var trail = trailLen > 0 ? raw.slice(raw.length - trailLen) : "";
            var nextVal = lead + map[origTxt] + trail;
            if (node.nodeValue !== nextVal) node.nodeValue = nextVal;
          }
        });
      }

      syncMobileHeaderState();
    } finally {
      isTranslatingDom = false;
    }
  }

  function wireKuniTopicCards() {
    if (BRAND !== "kuni") return;
    var topicHelp = document.querySelector("[data-topic-help]");
    if (!topicHelp) return;
    document.querySelectorAll("[data-topic-card]").forEach(function (card) {
      if (card.getAttribute("data-vpns-topic-bound") === "1") return;
      card.setAttribute("data-vpns-topic-bound", "1");
      card.addEventListener("click", function () {
        var key = card.getAttribute("data-topic-card");
        topicHelp.setAttribute("data-vpns-active-topic", key || "");
        window.requestAnimationFrame(function () {
          var d = getDict();
          if (key && d.kuniTopics && d.kuniTopics[key]) {
            topicHelp.hidden = false;
            topicHelp.textContent = d.kuniTopics[key];
          }
        });
      });
    });
    document.querySelectorAll("[data-topic], [data-search]").forEach(function (ctrl) {
      ctrl.addEventListener("click", function () { topicHelp.removeAttribute("data-vpns-active-topic"); });
      ctrl.addEventListener("input", function () { topicHelp.removeAttribute("data-vpns-active-topic"); });
    });
  }

  document.addEventListener("click", function (ev) {
    var target = ev.target && ev.target.closest && ev.target.closest("[data-open-checkout], [data-checkout-plan], [data-select-plan], [data-plan-trigger], [data-wishlist-open], [data-plan-action='register'], .plan button, .plan-card button, .pricing-card button, [data-plan-card] button:not([data-account-select-plan])");
    if (target) {
      var planCode = target.getAttribute("data-open-checkout")
        || target.getAttribute("data-checkout-plan")
        || target.getAttribute("data-select-plan")
        || (target.closest("[data-plan-card]") && target.closest("[data-plan-card]").getAttribute("data-plan-card"))
        || "plan";
      trackGaEvent("select_plan_click", { plan_code: planCode, launch_mode: currentSiteConfig.launch_mode });

      if (currentSiteConfig.launch_mode === "prelaunch_register") {
        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        var dlg = document.querySelector("dialog[open]");
        if (dlg && typeof dlg.close === "function") dlg.close();
        if (getPortalToken()) {
          window.location.assign("./account.html?plan=" + encodeURIComponent(planCode));
        } else {
          window.location.assign("./create-account.html?intent=prelaunch&plan=" + encodeURIComponent(planCode));
        }
        return;
      }

      if (
        isLiveCheckoutActive() &&
        !target.hasAttribute("data-wishlist-open") &&
        !target.closest("[data-portal-account], [data-account-app], .account-page, [data-vpns-unified-checkout]")
      ) {
        var resolvedCode = planCode;
        if ((!resolvedCode || resolvedCode === "plan") && target.getAttribute("data-plan-action") === "register") {
          var checkedDlgRadio = document.querySelector("dialog input[name='plan_code']:checked, input[name='checkout-plan']:checked, select#checkout-plan");
          if (checkedDlgRadio && checkedDlgRadio.value) resolvedCode = checkedDlgRadio.value;
        }
        if (resolvedCode && resolvedCode !== "plan") {
          ev.preventDefault();
          ev.stopPropagation();
          ev.stopImmediatePropagation();
          saveSelectedPlanIntent(resolvedCode);
          var openDlg = document.querySelector("dialog[open]");
          if (openDlg && typeof openDlg.close === "function") openDlg.close();
          if (getPortalToken()) {
            window.location.assign("./account.html?plan=" + encodeURIComponent(resolvedCode) + "#subscription");
          } else {
            window.location.assign("./create-account.html?plan=" + encodeURIComponent(resolvedCode));
          }
          return;
        }
      }
    }

    var dlAnchor = ev.target && ev.target.closest && ev.target.closest("a[href*='/releases/'], [data-download-os]");
    if (dlAnchor) {
      var href = dlAnchor.getAttribute("href") || "";
      var plat = dlAnchor.getAttribute("data-download-os") || (href.indexOf(".apk") !== -1 ? "android" : href.indexOf("macos") !== -1 ? "macos" : href.indexOf("win") !== -1 ? "windows" : href.indexOf("linux") !== -1 || href.indexOf(".deb") !== -1 ? "linux" : "extension");
      var arch = href.indexOf("arm64") !== -1 ? "arm64" : href.indexOf("x64") !== -1 || href.indexOf("amd64") !== -1 || href.indexOf("win64") !== -1 ? "x64" : "universal";
      trackGaEvent("cta_download_click", {
        platform: plat,
        arch: arch,
        source: window.location.pathname.indexOf("account") !== -1 ? "account" : "landing",
        href: href,
        launch_mode: currentSiteConfig.launch_mode
      });

    }
  }, true);

  function buildDownloadPackages() {
    var d = getDict();
    var ffText = ((d && d.dlCopy && d.dlCopy.firefox) ? d.dlCopy.firefox : "Firefox Add-on") + " (.zip)";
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
      { id: "firefox", os: "browser", label: ffText, href: "/releases/nordel/browser-extensions/nordel-firefox.zip" }
    ];
    items.sort(function (a, b) { return a.id === primaryOs ? -1 : (b.id === primaryOs ? 1 : 0); });
    return items;
  }

  function ensureN1xDeviceDownloadsSection() {
    if (BRAND !== "n1x") return;
    var anchor = document.getElementById("plans") || document.getElementById("pricing");
    if (!anchor) return;
    var d = getDict();
    var copy = d.dlCopy || DICT_13.en.dlCopy;
    var section = document.getElementById("downloads");
    if (section && !section.classList.contains("n1x-downloads")) {
      section.remove();
      section = null;
    }
    if (!section) {
      section = document.createElement("section");
      section.id = "downloads";
      section.className = "n1x-downloads";
      section.setAttribute("data-vpns-downloads", "true");
      section.setAttribute("aria-labelledby", "downloads-title");
      anchor.parentNode.insertBefore(section, anchor);
    }
    var screens = '<span class="n1x-device__screen"><i></i><b>N1X</b></span>';
    var cardSpecs = [
      { id: "windows", name: "Windows", type: "laptop", format: "EXE", href: "/releases/n1x/installers/n1x-setup-latest-win64.exe" },
      { id: "macos", name: "macOS", type: "laptop", format: "DMG", href: "/releases/n1x/installers/n1x-macos-arm64.dmg" },
      { id: "ios", name: "iOS", type: "phone", format: null, href: "./account.html" },
      { id: "android", name: "Android", type: "phone", format: "APK", href: "/releases/n1x/installers/n1x-universal-release.apk" },
      { id: "linux", name: "Linux", type: "laptop", format: "DEB", href: "/releases/n1x/installers/n1x-latest-amd64.deb" }
    ];
    var cardHtml = cardSpecs.map(function (c, idx) {
      var act = c.format
        ? '<a class="n1x-downloads__action" data-download-os="' + c.id + '" href="' + c.href + '" download><span>↓ ' + copy.download + '</span><span>' + c.format + '</span></a>'
        : '<a class="n1x-downloads__action" href="./account.html"><span>' + copy.account + '</span><span aria-hidden="true">→</span></a>';
      if (c.id === "macos") {
        act = act.replace(copy.download, "Apple Silicon");
        act += '<a class="n1x-downloads__action" data-download-os="macos" href="/releases/' + BRAND + '/installers/' + BRAND + '-macos-x64.dmg" download><span>↓ Intel</span><span>DMG</span></a>';
      }
      return '<article class="n1x-downloads__card"><h3>' + c.name + '</h3><p>' + (copy.platforms[idx] || "") + '</p>'
        + '<div class="n1x-downloads__art" aria-hidden="true"><div class="n1x-device n1x-device--' + c.type + '">' + screens + '</div></div>' + act + '</article>';
    }).join("");

    section.innerHTML = '<div class="n1x-downloads__hero"><div class="n1x-downloads__intro">'
      + '<p class="n1x-downloads__eyebrow">' + copy.label + '</p>'
      + '<h2 id="downloads-title">N1X VPN <em>' + copy.titleSuffix + '</em></h2>'
      + '<p class="n1x-downloads__lead">' + copy.intro + '</p></div>'
      + '<div class="n1x-downloads__hero-art" aria-hidden="true">'
      + '<div class="n1x-device n1x-device--monitor">' + screens + '</div>'
      + '<div class="n1x-device n1x-device--laptop">' + screens + '</div>'
      + '<div class="n1x-device n1x-device--phone">' + screens + '</div>'
      + '</div></div>'
      + '<div class="n1x-downloads__grid">' + cardHtml + '</div>'
      + '<div class="n1x-downloads__extensions"><h3>' + copy.extensions + '</h3>'
      + '<a href="/releases/n1x/browser-extensions/n1x-chromium.zip" download><span>↓ Chrome / Edge / Brave (.zip)</span></a>'
      + '<a href="/releases/n1x/browser-extensions/n1x-firefox.zip" download><span>↓ ' + (copy.firefox || "Firefox Add-on") + ' (.zip)</span></a>'
      + '</div>';
  }

  function syncDownloadAvailability() {
    var soon = {
      en: "Coming soon", ru: "Скоро", pl: "Wkrótce", uk: "Скоро", lt: "Netrukus",
      tr: "Çok yakında", ro: "În curând", de: "Demnächst", sk: "Už čoskoro",
      hr: "Uskoro", sr: "Uskoro", bg: "Очаквайте скоро", hu: "Hamarosan"
    };
    document.querySelectorAll("#downloads article, #apps .platform-card").forEach(function (card) {
      var heading = card.querySelector("h3");
      if (!heading || heading.textContent.trim().toLowerCase() !== "ios" || card.querySelector("a[download]")) return;

      var status = card.querySelector(".vpns-download-unavailable");
      if (!status) {
        card.querySelectorAll('a[href$="account.html"], button, .version-status, [data-vpns-kuni-dl-wrap]').forEach(function (node) {
          node.remove();
        });
        status = document.createElement("button");
        status.type = "button";
        status.disabled = true;
        status.className = "vpns-download-unavailable";
        card.setAttribute("data-vpns-download-unavailable", "");
        card.appendChild(status);
      }
      status.textContent = soon[getLang()] || soon.en;
    });
  }

  function injectOrUpgradeDownloadsWidget() {
    var items = buildDownloadPackages();
    var d = getDict();
    var copy = d.dlCopy || DICT_13.en.dlCopy;

    ensureN1xDeviceDownloadsSection();

    document.querySelectorAll("a[href*='/releases/']").forEach(function (a) {
      var h = a.getAttribute("href") || "";
      if (h.indexOf("-1.0.0-macos.dmg") !== -1 || h.indexOf("/" + BRAND + "-macos.dmg") !== -1) {
        a.setAttribute("href", "/releases/" + BRAND + "/installers/" + BRAND + "-macos-arm64.dmg");
      } else if (h.indexOf("1.0.0-win64.exe") !== -1) {
        a.setAttribute("href", "/releases/" + BRAND + "/installers/" + BRAND + "-setup-latest-win64.exe");
      } else if (h.indexOf("1.0.0_amd64.deb") !== -1) {
        a.setAttribute("href", "/releases/" + BRAND + "/installers/" + BRAND + "-latest-amd64.deb");
      }
    });

    var kuniGrid = document.querySelector("#apps .platform-grid");
    if (kuniGrid) {
      kuniGrid.querySelectorAll(".platform-card").forEach(function (card) {
        var title = (card.querySelector("h3") && card.querySelector("h3").textContent || "").toLowerCase();
        var verP = card.querySelector(".version-status");
        if (verP) verP.remove();
        var existingWrap = card.querySelector("[data-vpns-kuni-dl-wrap]");
        var oldBtn = card.querySelector("button.button");
        if (!oldBtn && !existingWrap) return;

        var wrap = existingWrap || document.createElement("div");
        wrap.setAttribute("data-vpns-kuni-dl-wrap", "1");
        wrap.innerHTML = "";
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
          lnk.textContent = href === "./account.html" ? ("iOS / Apple TV QR →") : ("↓ " + copy.download);
          wrap.appendChild(lnk);
        }
        if (oldBtn) oldBtn.replaceWith(wrap);
      });
    }

    syncDownloadAvailability();

    document.querySelectorAll("[data-vpns-multiarch-bar]").forEach(function (el) { el.remove(); });

    var vpnPanel = document.getElementById("panel-vpn-access");
    if (!vpnPanel) return;

    var sec = document.createElement("div");
    sec.setAttribute("data-vpns-multiarch-bar", "true");
    sec.style.cssText = "margin-top:1.25rem;padding-top:1rem;border-top:1px solid " + BORDER + ";";

    var hdr = document.createElement("div");
    hdr.style.cssText = "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:0.75rem;";
    var h3 = document.createElement("strong");
    h3.style.fontSize = "1.02rem";
    h3.textContent = (d.officialBuilds || "Official Builds") + " — " + BRAND_NAME;
    var verBadge = document.createElement("span");
    verBadge.setAttribute("data-vpns-release-version", "true");
    verBadge.style.cssText = "font-size:0.78rem;opacity:0.85;padding:3px 9px;border-radius:999px;border:1px solid " + BORDER + ";";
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
      a.className = (BRAND === "n1x" || idx < 4) ? "vpns-dl-btn" : "vpns-dl-btn vpns-dl-btn--secondary";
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

    vpnPanel.appendChild(sec);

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

  function syncOAuthProviderReadyDom(cfg) {
    var ap = (cfg && cfg.auth_providers) || {};
    var flags = {
      google: ap.google === true,
      apple: ap.apple === true,
      phone: ap.phone === true
    };
    var any = flags.google || flags.apple || flags.phone;
    document.querySelectorAll("[data-social-provider]").forEach(function (btn) {
      var name = btn.getAttribute("data-social-provider");
      var on = flags[name] === true;
      btn.setAttribute("data-provider-ready", on ? "true" : "false");
      if (on) {
        btn.hidden = false;
        btn.removeAttribute("hidden");
        btn.removeAttribute("disabled");
      } else {
        btn.hidden = true;
        btn.setAttribute("hidden", "");
      }
    });
    document.querySelectorAll("[data-vpns-phone-auth]").forEach(function (box) {
      if (flags.phone) {
        box.hidden = false;
        box.removeAttribute("hidden");
      } else {
        box.hidden = true;
        box.setAttribute("hidden", "");
      }
    });
    document.querySelectorAll(".social-auth").forEach(function (sec) {
      var wrap = sec.parentElement;
      var target = (wrap && wrap.tagName === "DIV") ? wrap : sec;
      if (any) {
        target.hidden = false;
        target.removeAttribute("hidden");
        sec.hidden = false;
        sec.removeAttribute("hidden");
      } else {
        target.hidden = true;
        target.setAttribute("hidden", "");
      }
    });
  }

  function loadSiteConfig() {
    if (!origFetch) return;
    origFetch("/api/v1/public/" + encodeURIComponent(BRAND) + "/site-config", {
      headers: { Accept: "application/json", "X-Brand-Slug": BRAND, "Accept-Language": getLang() }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (cfg) {
        if (!cfg) return;
        siteConfigFetchedFromApi = true;
        currentSiteConfig = Object.assign({}, currentSiteConfig, cfg, { launch_mode: cfg.launch_mode || currentSiteConfig.launch_mode });
        try { window.sessionStorage.setItem(CACHED_SITE_CFG_KEY, JSON.stringify(currentSiteConfig)); } catch (_) {}
        syncOAuthProviderReadyDom(currentSiteConfig);
        if (cfg.suggested_locale) {
          applySuggestedGeoLocale(cfg.suggested_locale, cfg.detected_country || cfg.country_code || cfg.country || null);
        }
        translateAccountDashboardDom();
        renderAuthPageSelectedPlanBanner();
        mountOrSyncUnifiedAccountCheckout();
      })
      .catch(function () {});
  }

  function showPlanLoadRetry() {
    var section = document.querySelector("main #plans, main #pricing");
    if (!section || section.querySelector("[data-vpns-plans-retry]")) return;
    var notice = document.createElement("div");
    notice.setAttribute("data-vpns-plans-retry", "");
    var message = document.createElement("p");
    message.setAttribute("role", "status");
    var button = document.createElement("button");
    button.type = "button";
    button.className = "button";
    var ru = getLang() === "ru";
    message.textContent = ru ? "Не удалось загрузить тарифы" : "Could not load plans";
    button.textContent = ru ? "Повторить" : "Retry";
    button.addEventListener("click", function () {
      button.disabled = true;
      loadBrandPlans().finally(function () { button.disabled = false; });
    });
    notice.append(message, button);
    section.append(notice);
  }

  function loadBrandPlans() {
    if (!origFetch) return Promise.resolve();
    return origFetch("/api/v1/public/" + encodeURIComponent(BRAND) + "/plans", {
      headers: { Accept: "application/json", "X-Brand-Slug": BRAND }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !Array.isArray(data.plans) || data.plans.length === 0) {
          showPlanLoadRetry();
          return;
        }
        var notice = document.querySelector("[data-vpns-plans-retry]");
        if (notice) notice.remove();
        currentPlans = data.plans;
        try { window.sessionStorage.setItem(CACHED_PLANS_KEY, JSON.stringify(data.plans)); } catch (_) {}
        translateAccountDashboardDom();
        renderAuthPageSelectedPlanBanner();
        mountOrSyncUnifiedAccountCheckout();
      })
      .catch(showPlanLoadRetry);
  }

  function enhanceAccountDashboard() {
    var vpnPanel = document.getElementById("panel-vpn-access");
    var devPanel = document.getElementById("panel-devices");
    var secPanel = document.getElementById("panel-security");
    var supPanel = document.getElementById("panel-support") || document.getElementById("panel-help") || secPanel;
    if (!vpnPanel && !devPanel && !secPanel && !supPanel) return;

    if (supPanel && !supPanel.querySelector("[data-vpns-support-email]")) {
      var mailCard = document.createElement("div");
      mailCard.setAttribute("data-vpns-support-email", "true");
      mailCard.style.cssText = "margin:1rem 0;padding:12px 16px;border-radius:12px;border:1px solid " + BORDER + ";background:" + SURFACE + ";display:flex;flex-wrap:wrap;align-items:center;justify-content:center;text-align:center;gap:8px;font-size:0.92rem;";
      var d = getDict();
      var left = document.createElement("span");
      left.setAttribute("data-vpns-support-label", "true");
      left.textContent = d.directSupportLabel;
      var mailLink = document.createElement("a");
      mailLink.href = "mailto:support@nordelvpn.com";
      mailLink.textContent = SUPPORT_EMAIL;
      mailLink.style.cssText = "color:" + ACCENT + ";font-weight:700;text-decoration:underline;";
      mailCard.appendChild(left);
      mailCard.appendChild(mailLink);
      supPanel.appendChild(mailCard);
    }

    document.querySelectorAll("[data-open-tab]").forEach(function (btn) {
      if (btn.getAttribute("data-vpns-opentab-bound") === "1") return;
      btn.setAttribute("data-vpns-opentab-bound", "1");
      btn.addEventListener("click", function () {
        var targetName = btn.getAttribute("data-open-tab");
        var tabBtn = document.querySelector('[role="tab"][data-account-tab="' + targetName + '"], [role="tab"]#tab-' + targetName);
        if (tabBtn) tabBtn.click();
      });
    });

    document.querySelectorAll("[data-vpns-signout], [data-demo-signout], [data-signout], [data-logout], [data-demo-logout]").forEach(function (btn) {
      if (btn.getAttribute("data-vpns-signout-bound") === "1") return;
      btn.setAttribute("data-vpns-signout-bound", "1");
      btn.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        if (signingOut) return;
        signingOut = true;
        var tok = getPortalToken();
        clearStoredPortalSession();
        if (tok && origFetch) {
          var fallback = window.setTimeout(leaveAccount, 4000);
          origFetch("/api/v1/portal/auth/logout", {
            method: "POST",
            keepalive: true,
            headers: { Accept: "application/json", Authorization: "Bearer " + tok, "X-Brand-Slug": BRAND }
          }).then(leaveAccount, leaveAccount);
        } else {
          leaveAccount();
        }
        function leaveAccount() {
          window.clearTimeout(fallback);
          window.location.replace("./login.html");
        }
      }, true);
    });

    var token = getPortalToken();
    if (!token || !origFetch) return;
    var authHeaders = {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
      "X-Brand-Slug": BRAND
    };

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
              replyForm.setAttribute("data-vpns-no-consent", "1");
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
      supForm.addEventListener("submit", function () { setTimeout(loadTicketThreads, 800); });
    }

    origFetch("/api/v1/portal/subscription", { headers: authHeaders })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (subData) {
        if (subData && subData.subscription) {
          currentPortalSubscription = subData.subscription;
          translateAccountDashboardDom();
        }
      })
      .catch(function () {});

    origFetch("/api/v1/portal/me", { headers: authHeaders })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (me) {
        if (!me) return;
        if (me.subscription && !currentPortalSubscription) {
          currentPortalSubscription = me.subscription;
        }
        var maxDev = (me.entitlement && me.entitlement.maxDevices) || (me.subscription && me.subscription.device_limit) || 5;
        document.querySelectorAll("[data-devices-count], [data-sdk-devices-count]").forEach(function (el) {
          var used = String(el.textContent || "0").split("/")[0].trim() || "0";
          el.textContent = used + " / " + maxDev;
        });
        if (me.subscription) {
          document.querySelectorAll("[data-vpns-overview-plan]").forEach(function (el) {
            el.textContent = me.subscription.plan_name || me.subscription.plan_code || "—";
          });
          document.querySelectorAll("[data-vpns-overview-status]").forEach(function (el) {
            el.textContent = me.subscription.status || "—";
          });
        }

        var iosUrl = me.ios_subscription_url || (me.subscription && me.subscription.ios_subscription_url) || null;
        var qrDataUrl = me.ios_subscription_qr_data_url || null;
        if (vpnPanel && iosUrl && !vpnPanel.querySelector("[data-vpns-ios-card]")) {
          var card = document.createElement("div");
          card.setAttribute("data-vpns-ios-card", "true");
          card.style.cssText = "margin-top:1.25rem;padding:1.25rem;border-radius:14px;border:1px solid " + BORDER + ";background:" + SURFACE + ";display:grid;gap:0.85rem;";
          var title = document.createElement("h3");
          title.style.margin = "0";
          title.setAttribute("data-vpns-ios-qr-title", "1");
          title.textContent = (getDict().iosQrTitle || "iOS / iPadOS / Apple TV — 1-Click Subscription & QR");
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
        translateAccountDashboardDom();
      })
      .catch(function () {});
  }

  function cleanupAccountLayoutAndConsents() {
    var exemptForms = document.querySelectorAll("[data-search-form], [data-profile-form], [data-form='profile'], #profile-edit, [data-password-form], [data-vpns-no-consent]");
    exemptForms.forEach(function (f) {
      f.querySelectorAll(".privacy-consent").forEach(function (pc) {
        var cb = pc.querySelector("input[type='checkbox']");
        if (cb) { cb.checked = true; cb.required = false; }
        pc.remove();
      });
    });
    document.querySelectorAll(".search-row").forEach(function (sr) {
      var f = sr.closest("form");
      var scope = f || sr;
      scope.querySelectorAll(".privacy-consent").forEach(function (pc) {
        var cb = pc.querySelector("input[type='checkbox']");
        if (cb) { cb.checked = true; cb.required = false; }
        pc.remove();
      });
    });
  }

  function syncMobileHeaderState() {
    var d = getDict();
    var authed = Boolean(getPortalToken());
    syncAuthenticatedGuestAuthLinks();
    document.querySelectorAll("[data-vpns-mobile-person]").forEach(function (a) {
      a.href = authed ? "./account.html" : "./login.html";
      a.setAttribute("aria-label", authed ? (d.accountLabel || "Account") : (d.signInLabel || "Sign in"));
    });
    document.querySelectorAll("select[data-vpns-mobile-lang]").forEach(function (sel) {
      sel.value = getLang();
      sel.setAttribute("aria-label", d.languageLabel || "Language");
    });
    document.querySelectorAll("[data-vpns-drawer-login]").forEach(function (a) {
      a.hidden = authed;
      a.textContent = d.signInLabel || "Sign in";
    });
    document.querySelectorAll("[data-vpns-drawer-register]").forEach(function (a) {
      a.hidden = authed;
      a.textContent = d.createAccountLabel || "Create account";
    });
    document.querySelectorAll("[data-vpns-drawer-account]").forEach(function (a) {
      a.hidden = !authed;
      a.textContent = d.accountLabel || "Account";
    });
  }

  function setupMobileHeaderAndBurgerDrawer() {
    var header = document.querySelector("header.site-header, header.header");
    if (!header || header.getAttribute("data-vpns-mobile-upgraded") === "1") return;
    header.setAttribute("data-vpns-mobile-upgraded", "1");

    var menuBtn = header.querySelector(".menu-toggle");
    if (menuBtn) {
      var personLink = document.createElement("a");
      personLink.className = "vpns-mobile-person";
      personLink.setAttribute("data-vpns-mobile-person", "true");
      personLink.href = getPortalToken() ? "./account.html" : "./login.html";
      personLink.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>';

      if (BRAND === "n1x") {
        menuBtn.parentNode.insertBefore(personLink, menuBtn);
      } else {
        var rightWrap = document.createElement("div");
        rightWrap.className = "vpns-mobile-right-controls";
        menuBtn.parentNode.insertBefore(rightWrap, menuBtn);
        rightWrap.appendChild(personLink);
        rightWrap.appendChild(menuBtn);
      }
    }

    var drawer = header.querySelector("#main-nav, #navigation");
    if (drawer && !drawer.querySelector("[data-vpns-mobile-drawer-extras]")) {
      var extras = document.createElement("div");
      extras.setAttribute("data-vpns-mobile-drawer-extras", "true");

      var langSel = document.createElement("select");
      langSel.setAttribute("data-vpns-mobile-lang", "true");
      var langNames = {
        en: "English (EN)", ru: "Русский (RU)", pl: "Polski (PL)", uk: "Українська (UK)",
        lt: "Lietuvių (LT)", tr: "Türkçe (TR)", ro: "Română (RO)", de: "Deutsch (DE)",
        sk: "Slovenčina (SK)", hr: "Hrvatski (HR)", sr: "Srpski (SR)", bg: "Български (BG)", hu: "Magyar (HU)"
      };
      SUPPORTED_13.forEach(function (code) {
        var opt = document.createElement("option");
        opt.value = code;
        opt.textContent = langNames[code] || code.toUpperCase();
        langSel.appendChild(opt);
      });
      langSel.value = getLang();
      langSel.addEventListener("change", function () {
        applyLanguageToNativeSelects(langSel.value, true);
      });
      extras.appendChild(langSel);

      var authRow = document.createElement("div");
      authRow.className = "vpns-mobile-drawer-auth";
      var loginA = document.createElement("a");
      loginA.href = "./login.html";
      loginA.setAttribute("data-vpns-drawer-login", "true");
      var regA = document.createElement("a");
      regA.href = "./create-account.html";
      regA.className = "vpns-drawer-primary";
      regA.setAttribute("data-vpns-drawer-register", "true");
      var accA = document.createElement("a");
      accA.href = "./account.html";
      accA.className = "vpns-drawer-primary";
      accA.setAttribute("data-vpns-drawer-account", "true");
      authRow.appendChild(loginA);
      authRow.appendChild(regA);
      authRow.appendChild(accA);
      extras.appendChild(authRow);

      drawer.appendChild(extras);
    }

    syncMobileHeaderState();
  }

  function ensureFooterSupportEmail() {
    if (document.querySelector("[data-vpns-footer-support]")) return;
    var container = document.querySelector(".footer-legal")
      || document.querySelector(".footer-nav-links")
      || document.querySelector(".footer-bottom")
      || document.querySelector("footer.footer")
      || document.querySelector("footer");
    if (!container) return;
    var a = document.createElement("a");
    a.href = "mailto:support@nordelvpn.com";
    a.setAttribute("data-vpns-footer-support", "true");
    a.textContent = SUPPORT_EMAIL;
    var copyrightSmall = container.querySelector("small");
    if (BRAND === "kuni" && copyrightSmall) {
      container.insertBefore(a, copyrightSmall);
    } else {
      container.appendChild(a);
    }
  }

  function installAccountMutationObserver() {
    var accRoot = document.querySelector("[data-portal-account], [data-account-app], .account-page");
    if (!accRoot || typeof window.MutationObserver !== "function") return;
    var scheduled = false;
    var obs = new window.MutationObserver(function () {
      if (isTranslatingDom || scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(function () {
        scheduled = false;
        cleanupAccountLayoutAndConsents();
        translateAccountDashboardDom();
      });
    });
    obs.observe(accRoot, { childList: true, subtree: true, characterData: true });
  }

  function deduplicateAuthFormErrors() {
    var forms = document.querySelectorAll("[data-portal-login], [data-portal-register], [data-portal-forgot], [data-portal-reset], [data-form='login'], [data-form='register'], [data-form='forgot'], [data-form='reset']");
    forms.forEach(function (form) {
      function sync() {
        var status = form.querySelector("[data-portal-status], [data-form-message]");
        if (!status || status.hidden || !status.textContent.trim()) return;
        var message = status.textContent.trim();
        var duplicate = Array.from(form.querySelectorAll("[data-field-error], .field-error")).some(function (error) {
          return !error.hidden && error.textContent.trim() === message;
        });
        if (duplicate) {
          status.hidden = true;
          status.textContent = "";
        }
      }
      new MutationObserver(sync).observe(form, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["hidden"] });
      sync();
    });
  }

  function wireNordelDemoLinks() {
    var download = document.querySelector("[data-demo-download]");
    var login = document.querySelector("[data-demo-login]");
    if (!download || !login) return;
    document.querySelectorAll("[data-demo-info]").forEach(function (control) {
      control.addEventListener("click", function () {
        var key = control.getAttribute("data-i18n");
        download.hidden = key === "app.tabs.2";
        login.hidden = key !== "app.tabs.2";
      });
    });
  }

  function wireGuestPasswordVisibility() {
    if (!/\/(?:login|create-account)\.html$/i.test(window.location.pathname)) return;
    document.querySelectorAll("main form input[type='password']").forEach(function (input, index) {
      if (!input.id) input.id = "vpns-password-" + index;
      var toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "text-button";
      toggle.setAttribute("aria-controls", input.id);
      function sync() {
        var visible = input.type === "text";
        var ru = getLang() === "ru";
        toggle.textContent = visible ? (ru ? "Скрыть" : "Hide") : (ru ? "Показать" : "Show");
        toggle.setAttribute("aria-label", visible ? (ru ? "Скрыть пароль" : "Hide password") : (ru ? "Показать пароль" : "Show password"));
        toggle.setAttribute("aria-pressed", String(visible));
      }
      toggle.addEventListener("click", function () {
        input.type = input.type === "password" ? "text" : "password";
        sync();
      });
      window.addEventListener("pageshow", function () {
        input.type = "password";
        sync();
      });
      document.addEventListener("languagechange", sync);
      (input.closest("label") || input).after(toggle);
      sync();
    });
  }


  // =========================================================================
  // Unified 4-Brand Purchase, Checkout & Key Activation Flow (Live & QA Test)
  // =========================================================================
  var SELECTED_PLAN_STORAGE_KEY = STORAGE_PREFIX + ":selected_plan";
  var AUTO_OPEN_CHECKOUT_KEY = STORAGE_PREFIX + ":auto_open_checkout";
  var CACHED_SITE_CFG_KEY = STORAGE_PREFIX + ":cached_site_cfg";
  var CACHED_PLANS_KEY = STORAGE_PREFIX + ":cached_plans";
  var CACHED_PROVIDERS_KEY = STORAGE_PREFIX + ":cached_providers";
  var INITIAL_ACCOUNT_QUERY = new URLSearchParams(window.location.search || "");
  var INITIAL_ACCOUNT_HASH = String(window.location.hash || "");
  var siteConfigFetchedFromApi = false;
  var cachedPaymentProviders = null;
  var pendingSubscriptionTabLock = false;

  // Hydrate cached site-config, plans & providers synchronously for 0ms first-frame checkout paint
  (function hydrateCheckoutCachesAndEarlyHash() {
    try {
      var rawCfg = window.sessionStorage.getItem(CACHED_SITE_CFG_KEY);
      if (rawCfg) {
        var parsedCfg = JSON.parse(rawCfg);
        if (parsedCfg && typeof parsedCfg === "object" && parsedCfg.launch_mode) {
          currentSiteConfig = Object.assign({}, currentSiteConfig, parsedCfg);
        }
      }
      var rawPlans = window.sessionStorage.getItem(CACHED_PLANS_KEY);
      if (rawPlans) {
        var parsedPlans = JSON.parse(rawPlans);
        if (Array.isArray(parsedPlans) && parsedPlans.length > 0) {
          currentPlans = parsedPlans;
        }
      }
      var rawProv = window.sessionStorage.getItem(CACHED_PROVIDERS_KEY);
      if (rawProv) {
        var parsedProv = JSON.parse(rawProv);
        if (parsedProv && Array.isArray(parsedProv.providers) && parsedProv.providers.length > 0) {
          cachedPaymentProviders = parsedProv;
        }
      }
    } catch (_) {}

    // If arriving on account.html with ?plan=... or pending auto-open intent, force #subscription before tab init
    try {
      var isAccPath = /\/account(?:\.html)?\/?$/i.test(window.location.pathname || "");
      var hasUrlPlan = Boolean(INITIAL_ACCOUNT_QUERY.get("plan"));
      var hasPayUuid = Boolean(INITIAL_ACCOUNT_QUERY.get("payment_uuid"));
      var hasAutoOpen = false;
      try { hasAutoOpen = window.sessionStorage.getItem(AUTO_OPEN_CHECKOUT_KEY) === "1"; } catch (_) {}
      if (isAccPath && !hasPayUuid && (hasUrlPlan || hasAutoOpen || INITIAL_ACCOUNT_HASH === "#subscription")) {
        pendingSubscriptionTabLock = true;
        if (window.location.hash !== "#subscription" && window.history && typeof window.history.replaceState === "function") {
          window.history.replaceState(window.history.state, document.title, window.location.pathname + window.location.search + "#subscription");
          INITIAL_ACCOUNT_HASH = "#subscription";
        }
      }
    } catch (_) {}
  })();

  var unifiedCheckoutState = {
    selectedPlanCode: "",
    selectedProvider: "stripe",
    appliedPromoCode: "",
    appliedPromoPercent: 0,
    appliedPromoRedemptionId: "",
    promoExpanded: false,
    otpStepEmail: "",
    otpRequiredForFreeTrial: false,
    submitting: false,
    lastProvidersSig: ""
  };

  var CHECKOUT_I18N = {
    en: {
      selectedPlan: "Selected plan",
      authHint: "Create your account or sign in to proceed directly to payment and receive your VPN key.",
      changePlan: "Change plan ↗",
      heading: "Activate Subscription & Receive VPN Key",
      stepPlan: "1. Select a plan (up to 5 devices simultaneously)",
      stepProvider: "2. Select payment method",
      testModeBadge: "🧪 QA Test Payment Mode (no real card charge)",
      freeTrialNote: "No payment card required — instant free trial activation.",
      promoToggle: "Have a promo code? (optional)",
      promoPlaceholder: "Enter promo code",
      promoApply: "Apply",
      promoRemove: "Remove",
      promoDiscountOk: "✓ Promo {code} applied (−{pct}%)",
      promoDaysOk: "✓ Promo activated! Bonus VPN access added to your account.",
      totalDue: "Total due",
      payBtn: "Continue to Payment — €{amount} →",
      freeTrialBtn: "Activate Free Trial (€0) →",
      creatingSession: "Creating secure payment session...",
      confirmingPayment: "Confirming your payment and issuing your VPN key...",
      paidSuccessTitle: "✓ Payment confirmed! Your VPN subscription & key are active.",
      paidSuccessBody: "You can now copy your VPN key, scan the QR code, or download the app for your device.",
      openKeyBtn: "Open My VPN Key & Apps →",
      copyKeyBtn: "Copy VPN Key",
      keyCopied: "✓ VPN key copied!",
      cancelledMsg: "Payment was cancelled. You can choose a plan below and try again.",
      failedMsg: "Payment was declined or failed. Please try again or pick another method.",
      overviewCta: "Choose Plan & Pay →",
      devices5: "5 devices",
      daysUnit: "{days} days",
      otpHeading: "Confirm your email with a 6-digit code to activate the €0 free trial:",
      otpSendBtn: "Send code to email",
      otpCodePlaceholder: "6-digit code",
      otpVerifyBtn: "Verify & Activate Trial",
      otpSentOk: "Verification code sent to your email."
    },
    ru: {
      selectedPlan: "Выбранный тариф",
      authHint: "Завершите регистрацию или войдите в аккаунт — вы сразу перейдёте к оплате и получению VPN-ключа.",
      changePlan: "Сменить тариф ↗",
      heading: "Оформление подписки и получение VPN-ключа",
      stepPlan: "1. Выберите тариф (до 5 устройств одновременно)",
      stepProvider: "2. Способ оплаты",
      testModeBadge: "🧪 Тестовый режим оплаты (без списания средств)",
      freeTrialNote: "Привязка карты не требуется — пробный доступ активируется мгновенно.",
      promoToggle: "У меня есть промокод (необязательно)",
      promoPlaceholder: "Введите промокод",
      promoApply: "Применить",
      promoRemove: "Убрать",
      promoDiscountOk: "✓ Промокод {code} применён (скидка −{pct}%)",
      promoDaysOk: "✓ Промокод активирован! Бонусные дни добавлены, VPN-ключ готов.",
      totalDue: "Итого к оплате",
      payBtn: "Перейти к оплате — €{amount} →",
      freeTrialBtn: "Активировать пробный период (€0) →",
      creatingSession: "Создаём защищённую платёжную сессию...",
      confirmingPayment: "Проверяем оплату и выпускаем ваш VPN-ключ...",
      paidSuccessTitle: "✓ Оплата подтверждена! Подписка и VPN-ключ активированы.",
      paidSuccessBody: "Теперь вы можете скопировать VPN-ключ, отсканировать QR-код или скачать приложение для вашего устройства.",
      openKeyBtn: "Открыть мой VPN-ключ и приложения →",
      copyKeyBtn: "Скопировать VPN-ключ",
      keyCopied: "✓ VPN-ключ скопирован!",
      cancelledMsg: "Оплата была отменена. Вы можете выбрать тариф ниже и попробовать снова.",
      failedMsg: "Оплата не прошла (отказ шлюза). Попробуйте снова или выберите другой способ.",
      overviewCta: "Оплатить подписку и получить ключ →",
      devices5: "5 устройств",
      daysUnit: "{days} дн.",
      otpHeading: "Подтвердите ваш Email одноразовым кодом для активации бесплатного триала (€0):",
      otpSendBtn: "Отправить код на Email",
      otpCodePlaceholder: "6-значный код",
      otpVerifyBtn: "Подтвердить и активировать",
      otpSentOk: "Код подтверждения отправлен на вашу почту."
    }
  };

  function getCheckoutCopy() {
    var l = getLang();
    if (l === "ru" || l === "uk" || l === "bg" || l === "sr") return CHECKOUT_I18N.ru;
    return CHECKOUT_I18N[l] || CHECKOUT_I18N.en;
  }

  function isLiveCheckoutActive() {
    if (
      currentSiteConfig &&
      (currentSiteConfig.launch_mode === "live" || currentSiteConfig.checkout_enabled === true)
    ) {
      return true;
    }
    if (!siteConfigFetchedFromApi && pendingSubscriptionTabLock) {
      return true;
    }
    return false;
  }

  function getEffectivePlansCatalog() {
    if (Array.isArray(currentPlans) && currentPlans.length > 0) return currentPlans;
    return IS_GRID_A
      ? [
          { plan_code: "trial", name: "Trial", duration_days: 7, price_minor: 0, device_limit: 5, is_trial: true },
          { plan_code: "basic", name: "Basic", duration_days: 30, price_minor: 700, device_limit: 5, is_trial: false },
          { plan_code: "quarterly", name: "3 Months", duration_days: 90, price_minor: 1500, device_limit: 5, is_trial: false },
          { plan_code: "complete", name: "Complete", duration_days: 365, price_minor: 5500, device_limit: 5, is_trial: false }
        ]
      : [
          { plan_code: "trial", name: "Trial (1 month)", duration_days: 30, price_minor: 100, device_limit: 5, is_trial: true },
          { plan_code: "monthly", name: "1 Month", duration_days: 30, price_minor: 700, device_limit: 5, is_trial: false },
          { plan_code: "quarterly", name: "3 Months", duration_days: 90, price_minor: 1500, device_limit: 5, is_trial: false },
          { plan_code: "yearly", name: "12 Months", duration_days: 365, price_minor: 5500, device_limit: 5, is_trial: false }
        ];
  }

  function saveSelectedPlanIntent(planCode) {
    var clean = String(planCode || "").trim().toLowerCase();
    if (!clean || clean === "plan") return;
    try {
      window.sessionStorage.setItem(SELECTED_PLAN_STORAGE_KEY, clean);
      window.sessionStorage.setItem(AUTO_OPEN_CHECKOUT_KEY, "1");
      window.sessionStorage.setItem(
        "vpn_portal_" + BRAND + ":plan-handoff",
        JSON.stringify({ email: "", planCode: clean, expiresAt: Date.now() + 900000 })
      );
    } catch (_) {}
  }

  function readSelectedPlanIntent() {
    var fromUrl = new URLSearchParams(window.location.search || "").get("plan");
    if (fromUrl && /^[a-z0-9_-]{1,64}$/i.test(fromUrl)) {
      return fromUrl.toLowerCase();
    }
    try {
      var saved = window.sessionStorage.getItem(SELECTED_PLAN_STORAGE_KEY);
      if (saved && /^[a-z0-9_-]{1,64}$/i.test(saved)) return saved.toLowerCase();
    } catch (_) {}
    return "";
  }

  function formatLocalizedPlanDisplayName(planObj) {
    if (!planObj) return "";
    var d = getDict();
    var localized = localizePlanToken(planObj.name || planObj.plan_code, d);
    return localized || planObj.name || planObj.plan_code;
  }

  function formatEurAmount(minor) {
    var val = Math.max(0, Number(minor || 0)) / 100;
    return Number.isInteger(val) ? ("€" + String(val)) : ("€" + val.toFixed(2));
  }

  function ensureUnifiedCheckoutStyles() {
    if (document.getElementById("vpns-unified-checkout-styles")) return;
    var st = document.createElement("style");
    st.id = "vpns-unified-checkout-styles";
    st.textContent =
      ".vpns-chk-wrap{display:grid;gap:16px;margin:16px 0;padding:20px;border-radius:16px;border:1px solid " + BORDER + ";background:" + SURFACE + ";grid-column:1 / -1}" +
      ".vpns-chk-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px}" +
      ".vpns-chk-head h3{margin:0;font-size:1.18rem;line-height:1.25}" +
      ".vpns-chk-test-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:.78rem;font-weight:700;background:rgba(245,158,11,.16);color:#d97706;border:1px solid rgba(245,158,11,.4)}" +
      ".vpns-chk-step-label{font-size:.86rem;font-weight:700;opacity:.88;margin-bottom:6px}" +
      ".vpns-chk-plans{display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px}" +
      ".vpns-chk-plan{position:relative;display:grid;gap:4px;padding:13px 14px;border-radius:12px;border:1.5px solid " + BORDER + ";background:rgba(128,128,128,.05);cursor:pointer;text-align:left;color:inherit;font:inherit;transition:border-color .15s,box-shadow .15s,transform .1s}" +
      ".vpns-chk-plan:hover{transform:translateY(-1px)}" +
      ".vpns-chk-plan[aria-checked='true']{border:2px solid " + ACCENT + ";box-shadow:0 0 0 2px " + SURFACE + ";background:" + SURFACE + "}" +
      ".vpns-chk-plan__top{display:flex;justify-content:space-between;align-items:baseline;gap:8px}" +
      ".vpns-chk-plan__name{font-weight:700;font-size:.96rem}" +
      ".vpns-chk-plan__price{font-weight:800;font-size:1.14rem}" +
      ".vpns-chk-plan__meta{font-size:.78rem;opacity:.78}" +
      ".vpns-chk-providers{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px}" +
      ".vpns-chk-prov{display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:12px;border:1.5px solid " + BORDER + ";cursor:pointer;font-size:.9rem;font-weight:600}" +
      ".vpns-chk-prov[data-active='true']{border:2px solid " + ACCENT + ";background:" + SURFACE + "}" +
      ".vpns-chk-promo-toggle{background:none;border:0;padding:0;color:inherit;opacity:.85;font-size:.86rem;font-weight:600;text-decoration:underline;cursor:pointer;justify-self:start}" +
      ".vpns-chk-promo-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
      ".vpns-chk-promo-row input{flex:1;min-width:170px;min-height:42px;padding:8px 12px;border-radius:10px;border:1px solid " + BORDER + ";background:transparent;color:inherit;font:inherit}" +
      ".vpns-chk-btn-sec{min-height:42px;padding:8px 16px;border-radius:10px;border:1px solid " + BORDER + ";background:transparent;color:inherit;font-weight:700;cursor:pointer}" +
      ".vpns-chk-footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding-top:12px;border-top:1px solid " + BORDER + "}" +
      ".vpns-chk-total{display:grid;gap:2px}" +
      ".vpns-chk-total__lbl{font-size:.8rem;opacity:.78}" +
      ".vpns-chk-total__val{font-size:1.4rem;font-weight:800}" +
      ".vpns-chk-total__old{font-size:.92rem;text-decoration:line-through;opacity:.6;margin-right:8px;font-weight:500}" +
      ".vpns-chk-submit{min-height:48px;padding:12px 24px;border-radius:12px;border:0;background:" + ACCENT + ";color:" + ON_ACCENT + ";font-size:1rem;font-weight:800;cursor:pointer;transition:opacity .15s}" +
      ".vpns-chk-submit:disabled{opacity:.55;cursor:wait}" +
      ".vpns-chk-alert{padding:11px 14px;border-radius:11px;font-size:.88rem;line-height:1.45}" +
      ".vpns-chk-alert--error{background:rgba(220,38,38,.13);border:1px solid rgba(220,38,38,.45)}" +
      ".vpns-chk-alert--ok{background:rgba(22,163,74,.14);border:1px solid rgba(22,163,74,.45)}" +
      ".vpns-chk-alert--warn{background:rgba(217,119,6,.14);border:1px solid rgba(217,119,6,.45)}" +
      ".vpns-auth-plan-card{margin:0 0 14px;padding:12px 15px;border-radius:12px;border:1.5px solid " + ACCENT + ";background:" + SURFACE + ";display:grid;gap:4px;font-size:.88rem}" +
      ".vpns-auth-plan-card__top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}";
    document.head.appendChild(st);
  }

  var pendingAuthToken = null;
  async function guardAuthenticatedUserOnAuthPages() {
    if (!isGuestAuthPathname(window.location.pathname)) return;
    var tok = getPortalToken();
    if (!tok || !tok.trim() || !origFetch || pendingAuthToken === tok) return;
    pendingAuthToken = tok;
    try {
      var response = await origFetch("/api/v1/portal/me", {
        cache: "no-store",
        headers: {
          Accept: "application/json",
          Authorization: "Bearer " + tok,
          "X-Brand-Slug": BRAND
        }
      });
      if (getPortalToken() !== tok) return;
      if (response.status === 401) {
        clearStoredPortalSession();
        syncAuthenticatedGuestAuthLinks();
        return;
      }
      if (!response.ok) return;
      var profile = await response.json();
      if (!profile || !profile.client || getPortalToken() !== tok) return;
      var plan = selectedAuthPlan();
      if (plan) saveSelectedPlanIntent(plan);
      window.location.replace(plan
        ? "./account.html?plan=" + encodeURIComponent(plan) + "#subscription"
        : "./account.html");
    } catch (_) {
      // Leave the form available when session verification is unavailable.
    } finally {
      if (pendingAuthToken === tok) pendingAuthToken = null;
    }
  }

  function renderAuthPageSelectedPlanBanner() {
    if (!/\/(?:login|create-account)(?:\.html)?\/?$/i.test(window.location.pathname)) return;
    guardAuthenticatedUserOnAuthPages();
    var planCode = readSelectedPlanIntent();
    if (!planCode) return;
    saveSelectedPlanIntent(planCode);
    preservePlanBetweenAuthPages();

    var form = document.querySelector("[data-portal-register], [data-portal-login], [data-form='register'], [data-form='login'], main form");
    if (!form) return;

    document.querySelectorAll("[data-selected-plan-banner]").forEach(function (b) {
      b.hidden = true;
      b.style.display = "none";
    });

    ensureUnifiedCheckoutStyles();
    var plans = getEffectivePlansCatalog();
    var matched = plans.find(function (p) { return String(p.plan_code).toLowerCase() === planCode; }) || plans[0];
    var copy = getCheckoutCopy();
    var box = document.querySelector("[data-vpns-auth-plan-banner]");
    if (!box) {
      box = document.createElement("div");
      box.className = "vpns-auth-plan-card";
      box.setAttribute("data-vpns-auth-plan-banner", "true");
      form.parentNode.insertBefore(box, form);
    }
    var pricingAnchor = (BRAND === "nordel") ? "./index.html#pricing" : "./index.html#plans";
    box.innerHTML = "";
    var top = document.createElement("div");
    top.className = "vpns-auth-plan-card__top";
    var strong = document.createElement("strong");
    strong.textContent = copy.selectedPlan + ": " + formatLocalizedPlanDisplayName(matched) + " — " + formatEurAmount(matched.price_minor);
    var changeA = document.createElement("a");
    changeA.href = pricingAnchor;
    changeA.style.cssText = "font-size:.8rem;font-weight:700;text-decoration:underline;color:inherit;";
    changeA.textContent = copy.changePlan;
    top.appendChild(strong);
    top.appendChild(changeA);
    var hint = document.createElement("div");
    hint.style.cssText = "font-size:.8rem;opacity:.85;";
    hint.textContent = copy.authHint;
    box.appendChild(top);
    box.appendChild(hint);
  }

  function activateAccountTabById(tabName) {
    var btn = document.querySelector(
      '[role="tab"][data-account-tab="' + tabName + '"], [role="tab"][data-tab="' + tabName + '"], [role="tab"]#tab-' + tabName
    );
    if (btn) {
      btn.hidden = false;
      btn.removeAttribute("hidden");
      btn.click();
      dockUnifiedCheckoutIntoActivePanel();
      return true;
    }
    return false;
  }

  function unlockBillingUiAndLoadHistory() {
    if (!isLiveCheckoutActive()) return;
    var accRoot = document.querySelector("[data-portal-account], [data-account-app], .account-page");
    if (!accRoot) return;

    document.querySelectorAll("[data-billing-ui]").forEach(function (el) {
      el.setAttribute("data-vpns-was-billing-ui", "1");
      el.removeAttribute("data-billing-ui");
      if (el.getAttribute("role") !== "tabpanel") {
        el.hidden = false;
        el.removeAttribute("hidden");
      } else {
        var tabId = el.getAttribute("aria-labelledby");
        var tabEl = tabId ? document.getElementById(tabId) : null;
        var isSel = tabEl && tabEl.getAttribute("aria-selected") === "true";
        el.hidden = !isSel;
      }
    });

    var tok = getPortalToken();
    if (!tok || !origFetch) return;
    var tbody = document.querySelector("[data-billing-list], [data-sdk-billing]");
    if (!tbody) return;

    function paintBillingRows(list) {
      if (!list || !list.length) return;
      if (tbody.querySelector("tr[data-vpns-billing-row]") && tbody.children.length === list.length) return;
      tbody.innerHTML = "";
      list.forEach(function (p) {
        var tr = document.createElement("tr");
        tr.setAttribute("data-vpns-billing-row", "1");
        var tdDate = document.createElement("td");
        var dtStr = p.paid_at || p.created_at;
        tdDate.textContent = dtStr ? new Date(dtStr).toLocaleDateString(getLang()) : "—";
        var tdPlan = document.createElement("td");
        tdPlan.textContent = localizePlanToken(p.plan_code || "—", getDict());
        var tdAmt = document.createElement("td");
        tdAmt.textContent = formatEurAmount(p.final_amount_minor != null ? p.final_amount_minor : p.amount_minor);
        var tdSt = document.createElement("td");
        var stWord = (getDict().exactMap && getDict().exactMap[p.status]) || p.status || "paid";
        tdSt.textContent = String(p.provider || "stripe").toUpperCase() + " · " + stWord;
        tr.appendChild(tdDate);
        tr.appendChild(tdPlan);
        tr.appendChild(tdAmt);
        tr.appendChild(tdSt);
        tbody.appendChild(tr);
      });
    }

    if (Array.isArray(window.__vpnsBillingCache) && window.__vpnsBillingCache.length > 0) {
      paintBillingRows(window.__vpnsBillingCache);
    }

    if (tbody.getAttribute("data-vpns-billing-loaded") === "loading") return;
    if (tbody.getAttribute("data-vpns-billing-loaded") === "1" && !arguments[0]) return;
    tbody.setAttribute("data-vpns-billing-loaded", "loading");

    origFetch("/api/v1/portal/billing/history", {
      headers: {
        Accept: "application/json",
        Authorization: "Bearer " + tok,
        "X-Brand-Slug": BRAND
      }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        tbody.setAttribute("data-vpns-billing-loaded", "1");
        var list = (data && Array.isArray(data.payments)) ? data.payments : [];
        window.__vpnsBillingCache = list;
        paintBillingRows(list);
      })
      .catch(function () {
        tbody.removeAttribute("data-vpns-billing-loaded");
      });
  }

  function getFallbackProvidersData() {
    return cachedPaymentProviders || {
      default_provider: "stripe",
      payment_mode: (currentSiteConfig && currentSiteConfig.payment_mode) || "live",
      providers: [{ code: "stripe", label: "Stripe (Cards / Apple Pay / Google Pay)" }]
    };
  }

  function loadPaymentProvidersForBrand() {
    if (!origFetch) {
      cachedPaymentProviders = getFallbackProvidersData();
      return Promise.resolve(cachedPaymentProviders);
    }
    return origFetch("/api/v1/public/" + encodeURIComponent(BRAND) + "/payment-providers", {
      headers: { Accept: "application/json", "X-Brand-Slug": BRAND }
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && Array.isArray(data.providers) && data.providers.length > 0) {
          cachedPaymentProviders = data;
          try { window.sessionStorage.setItem(CACHED_PROVIDERS_KEY, JSON.stringify(data)); } catch (_) {}
        } else if (!cachedPaymentProviders) {
          cachedPaymentProviders = getFallbackProvidersData();
        }
        return cachedPaymentProviders;
      })
      .catch(function () {
        if (!cachedPaymentProviders) cachedPaymentProviders = getFallbackProvidersData();
        return cachedPaymentProviders;
      });
  }

  function interceptAccountComparePlanLinks() {
    var accRoot = document.querySelector("[data-portal-account], [data-account-app], .account-page");
    if (!accRoot || !isLiveCheckoutActive()) return;

    var subPanel = document.getElementById("panel-subscription");
    if (subPanel) {
      subPanel.querySelectorAll("a[href*='#pricing'], a[href*='#plans']").forEach(function (a) {
        var pWrap = (a.parentElement && a.parentElement.tagName === "P" && a.parentElement.children.length === 1)
          ? a.parentElement
          : a;
        pWrap.hidden = true;
        pWrap.style.display = "none";
      });
    }

    accRoot.querySelectorAll("a[href*='#pricing'], a[href*='#plans']").forEach(function (a) {
      if (a.getAttribute("data-vpns-inline-plan-bound") === "1") return;
      a.setAttribute("data-vpns-inline-plan-bound", "1");
      a.addEventListener("click", function (ev) {
        if (!isLiveCheckoutActive()) return;
        ev.preventDefault();
        ev.stopPropagation();
        activateAccountTabById("subscription");
        var host = document.querySelector("[data-vpns-unified-checkout]");
        if (host && typeof host.scrollIntoView === "function") {
          host.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    });
  }

  function resolveActiveCheckoutDockTarget() {
    var subPanel = document.getElementById("panel-subscription");
    var plansPanel = document.getElementById("panel-plans");
    var overviewPanel = document.getElementById("panel-profile")
      || document.getElementById("panel-overview")
      || document.getElementById("panel-account");

    if (pendingSubscriptionTabLock && subPanel) {
      return { kind: "subscription", panel: subPanel };
    }

    var activeTab = document.querySelector('[role="tab"][aria-selected="true"]');
    var activeTabId = activeTab
      ? (activeTab.getAttribute("data-account-tab") || activeTab.getAttribute("data-tab") || String(activeTab.id || "").replace(/^tab-/, ""))
      : "";

    if (activeTabId === "subscription" && subPanel) {
      return { kind: "subscription", panel: subPanel };
    }
    if (activeTabId === "plans" && plansPanel) {
      return { kind: "plans", panel: plansPanel };
    }
    if ((activeTabId === "profile" || activeTabId === "overview" || activeTabId === "account" || !activeTabId) && overviewPanel && !overviewPanel.hidden) {
      return { kind: "overview", panel: overviewPanel };
    }
    if (subPanel && !subPanel.hidden) {
      return { kind: "subscription", panel: subPanel };
    }
    if (overviewPanel && !overviewPanel.hidden) {
      return { kind: "overview", panel: overviewPanel };
    }
    return subPanel ? { kind: "subscription", panel: subPanel } : null;
  }

  function dockUnifiedCheckoutIntoActivePanel(hostArg) {
    var host = hostArg || document.querySelector("[data-vpns-unified-checkout]");
    if (!host || !isLiveCheckoutActive()) return;
    var dock = resolveActiveCheckoutDockTarget();
    if (!dock || !dock.panel) return;

    if (dock.kind === "subscription") {
      var cardTarget = dock.panel.querySelector("article, .card, .account-block, .account-card") || dock.panel;
      if (host.parentNode !== cardTarget) {
        cardTarget.appendChild(host);
      }
    } else if (dock.kind === "plans") {
      if (host.parentNode !== dock.panel || dock.panel.firstElementChild !== host) {
        dock.panel.insertBefore(host, dock.panel.firstElementChild || null);
      }
    } else {
      if (host.parentNode !== dock.panel) {
        dock.panel.appendChild(host);
      }
    }
    host.hidden = false;
  }

  var tabDockListenersInstalled = false;
  function ensureTabDockListeners() {
    if (tabDockListenersInstalled) return;
    var accRoot = document.querySelector("[data-portal-account], [data-account-app], .account-page");
    if (!accRoot) return;
    tabDockListenersInstalled = true;

    accRoot.addEventListener("click", function (ev) {
      var tabOrTrigger = ev.target && ev.target.closest && ev.target.closest('[role="tab"], [data-open-tab], [data-goto-tab]');
      if (!tabOrTrigger) return;
      var targetId = tabOrTrigger.getAttribute("data-open-tab")
        || tabOrTrigger.getAttribute("data-goto-tab")
        || tabOrTrigger.getAttribute("data-account-tab")
        || tabOrTrigger.getAttribute("data-tab")
        || "";
      if (targetId && targetId !== "subscription") {
        pendingSubscriptionTabLock = false;
      }
      window.requestAnimationFrame(function () {
        dockUnifiedCheckoutIntoActivePanel();
      });
    });

    window.addEventListener("hashchange", function () {
      window.requestAnimationFrame(function () {
        dockUnifiedCheckoutIntoActivePanel();
      });
    });

    document.addEventListener("vpn-auth-gate-ready", function () {
      if (pendingSubscriptionTabLock) {
        activateAccountTabById("subscription");
      } else {
        dockUnifiedCheckoutIntoActivePanel();
      }
      interceptAccountComparePlanLinks();
      hideLegacyDisconnectedCheckoutForms();
    });
  }

  function hideLegacyDisconnectedCheckoutForms() {
    if (!isLiveCheckoutActive()) return;
    document.querySelectorAll("[data-account-promo], [data-account-checkout-form], [data-selected-plan-banner]").forEach(function (el) {
      if (el.closest && el.closest("[data-vpns-unified-checkout]")) return;
      el.hidden = true;
      el.style.display = "none";
    });
  }

  function ensureOverviewPayCtaButton() {
    if (!isLiveCheckoutActive()) return;
    var subPanel = document.getElementById("panel-subscription");
    if (!subPanel) return;
    var hasActivePaid = Boolean(
      currentPortalSubscription &&
      (currentPortalSubscription.status === "active" || currentPortalSubscription.status === "trial")
    );
    var existingBtn = document.querySelector("[data-vpns-overview-pay-cta]");
    if (hasActivePaid) {
      if (existingBtn) existingBtn.hidden = true;
      return;
    }
    var manageTrigger = document.querySelector(
      '#panel-profile [data-open-tab="subscription"], #panel-overview [data-open-tab="subscription"], #panel-account [data-open-tab="subscription"]'
    );
    if (!manageTrigger || !manageTrigger.parentNode) return;
    var copy = getCheckoutCopy();
    if (!existingBtn) {
      existingBtn = document.createElement("button");
      existingBtn.type = "button";
      existingBtn.className = "button";
      existingBtn.setAttribute("data-vpns-overview-pay-cta", "true");
      existingBtn.style.cssText = "background:" + ACCENT + ";color:" + ON_ACCENT + ";font-weight:800;";
      existingBtn.addEventListener("click", function (ev) {
        ev.preventDefault();
        activateAccountTabById("subscription");
        var host = document.querySelector("[data-vpns-unified-checkout]");
        if (host && typeof host.scrollIntoView === "function") {
          host.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
      manageTrigger.parentNode.insertBefore(existingBtn, manageTrigger);
    }
    existingBtn.hidden = false;
    existingBtn.textContent = copy.overviewCta;
  }

  function mountOrSyncUnifiedAccountCheckout(forceRender) {
    var subPanel = document.getElementById("panel-subscription");
    if (!subPanel) return;

    if (!isLiveCheckoutActive()) {
      var oldCard = document.querySelector("[data-vpns-unified-checkout]");
      if (oldCard) oldCard.hidden = true;
      return;
    }

    ensureUnifiedCheckoutStyles();
    ensureTabDockListeners();
    unlockBillingUiAndLoadHistory();
    ensureOverviewPayCtaButton();
    hideLegacyDisconnectedCheckoutForms();
    interceptAccountComparePlanLinks();

    if (pendingSubscriptionTabLock) {
      var subTab = document.querySelector('[role="tab"][data-account-tab="subscription"], [role="tab"]#tab-subscription');
      if (subTab && subTab.getAttribute("aria-selected") !== "true") {
        subTab.hidden = false;
        subTab.removeAttribute("hidden");
        subTab.click();
      }
    }

    var plans = getEffectivePlansCatalog();
    var wantedPlan = unifiedCheckoutState.selectedPlanCode || readSelectedPlanIntent();
    if (!wantedPlan || !plans.some(function (p) { return p.plan_code === wantedPlan; })) {
      var qPlan = plans.find(function (p) { return p.plan_code === "quarterly"; }) || plans[1] || plans[0];
      wantedPlan = qPlan ? qPlan.plan_code : "quarterly";
    }
    unifiedCheckoutState.selectedPlanCode = wantedPlan;

    if (!unifiedCheckoutState.appliedPromoCode) {
      var autoP = getSavedAutoPromo();
      if (autoP && autoP.code && autoP.bonus_type === "discount_percent" && Number(autoP.value) > 0) {
        unifiedCheckoutState.appliedPromoCode = String(autoP.code).toUpperCase();
        unifiedCheckoutState.appliedPromoPercent = Number(autoP.value);
      }
    }

    var host = document.querySelector("[data-vpns-unified-checkout]");
    var isFirstMount = false;
    if (!host) {
      isFirstMount = true;
      host = document.createElement("div");
      host.className = "vpns-chk-wrap";
      host.setAttribute("data-vpns-unified-checkout", "true");
    }
    host.hidden = false;

    var initialProvData = getFallbackProvidersData();
    if (isFirstMount || forceRender || !unifiedCheckoutState.submitting) {
      var activeEl = document.activeElement;
      var typingInsideCheckout = Boolean(activeEl && host.contains(activeEl) && activeEl.tagName === "INPUT");
      if (!typingInsideCheckout) {
        renderUnifiedCheckoutDom(host, plans, initialProvData);
      }
    }
    dockUnifiedCheckoutIntoActivePanel(host);

    loadPaymentProvidersForBrand().then(function (provData) {
      var nextSig = JSON.stringify([
        provData && provData.payment_mode,
        provData && provData.default_provider,
        (provData && provData.providers) || []
      ]);
      if (nextSig !== unifiedCheckoutState.lastProvidersSig && !unifiedCheckoutState.submitting) {
        unifiedCheckoutState.lastProvidersSig = nextSig;
        var activeElNow = document.activeElement;
        var typingNow = Boolean(activeElNow && host.contains(activeElNow) && activeElNow.tagName === "INPUT");
        if (!typingNow) {
          renderUnifiedCheckoutDom(host, getEffectivePlansCatalog(), provData);
        }
      }
    });
  }

  function renderUnifiedCheckoutDom(host, plans, provData) {
    if (!host) return;
    var copy = getCheckoutCopy();
    var providers = (provData && Array.isArray(provData.providers) && provData.providers.length)
      ? provData.providers.filter(function (p) { return p.enabled !== false; })
      : [{ code: "stripe", label: "Stripe (Cards / Apple Pay / Google Pay)" }];
    if (!providers.length) providers = [{ code: "stripe", label: "Stripe" }];

    if (!providers.some(function (p) { return p.code === unifiedCheckoutState.selectedProvider; })) {
      unifiedCheckoutState.selectedProvider = (provData && provData.default_provider) || providers[0].code;
    }

    var activePlan = plans.find(function (p) { return p.plan_code === unifiedCheckoutState.selectedPlanCode; }) || plans[0];
    var baseMinor = Number(activePlan.price_minor || 0);
    var discountMinor = (!activePlan.is_trial || baseMinor > 0) && unifiedCheckoutState.appliedPromoPercent > 0
      ? Math.round((baseMinor * unifiedCheckoutState.appliedPromoPercent) / 100)
      : 0;
    var finalMinor = Math.max(0, baseMinor - discountMinor);
    var isFreeZeroTrial = Boolean(activePlan.is_trial && finalMinor === 0);
    var isTestPaymentMode = Boolean(
      (currentSiteConfig && currentSiteConfig.payment_mode === "test") ||
      (provData && provData.payment_mode === "test")
    );

    var existingAlert = host.querySelector("[data-vpns-chk-alert]");
    var savedAlertClass = existingAlert ? existingAlert.className : "";
    var savedAlertText = existingAlert ? existingAlert.textContent : "";
    var savedAlertVisible = Boolean(existingAlert && !existingAlert.hidden && savedAlertText);

    host.innerHTML = "";

    var head = document.createElement("div");
    head.className = "vpns-chk-head";
    var h3 = document.createElement("h3");
    h3.textContent = copy.heading;
    head.appendChild(h3);
    if (isTestPaymentMode) {
      var tBadge = document.createElement("span");
      tBadge.className = "vpns-chk-test-badge";
      tBadge.setAttribute("data-testid", "checkout-test-mode-badge");
      tBadge.textContent = copy.testModeBadge;
      head.appendChild(tBadge);
    }
    host.appendChild(head);

    var alertBox = document.createElement("div");
    alertBox.setAttribute("data-vpns-chk-alert", "true");
    alertBox.hidden = true;
    host.appendChild(alertBox);
    if (savedAlertVisible) {
      alertBox.className = savedAlertClass;
      alertBox.textContent = savedAlertText;
      alertBox.hidden = false;
    }

    var step1 = document.createElement("div");
    var lbl1 = document.createElement("div");
    lbl1.className = "vpns-chk-step-label";
    lbl1.textContent = copy.stepPlan;
    step1.appendChild(lbl1);

    var plansGrid = document.createElement("div");
    plansGrid.className = "vpns-chk-plans";
    plansGrid.setAttribute("role", "radiogroup");
    plans.forEach(function (pl) {
      var isSelected = pl.plan_code === activePlan.plan_code;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "vpns-chk-plan";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(isSelected));
      btn.setAttribute("data-vpns-plan-choice", pl.plan_code);

      var top = document.createElement("div");
      top.className = "vpns-chk-plan__top";
      var nm = document.createElement("span");
      nm.className = "vpns-chk-plan__name";
      nm.textContent = formatLocalizedPlanDisplayName(pl);
      var pr = document.createElement("span");
      pr.className = "vpns-chk-plan__price";
      pr.textContent = formatEurAmount(pl.price_minor);
      top.appendChild(nm);
      top.appendChild(pr);

      var meta = document.createElement("div");
      meta.className = "vpns-chk-plan__meta";
      var daysTxt = copy.daysUnit.replace("{days}", String(pl.duration_days || 30));
      meta.textContent = daysTxt + " · " + (pl.device_limit || 5) + " " + (copy.devices5.replace(/^5\s*/, ""));

      btn.appendChild(top);
      btn.appendChild(meta);
      btn.addEventListener("click", function () {
        unifiedCheckoutState.selectedPlanCode = pl.plan_code;
        unifiedCheckoutState.otpRequiredForFreeTrial = false;
        saveSelectedPlanIntent(pl.plan_code);
        alertBox.hidden = true;
        renderUnifiedCheckoutDom(host, plans, provData);
      });
      plansGrid.appendChild(btn);
    });
    step1.appendChild(plansGrid);
    host.appendChild(step1);

    var step2 = document.createElement("div");
    var lbl2 = document.createElement("div");
    lbl2.className = "vpns-chk-step-label";
    lbl2.textContent = copy.stepProvider;
    step2.appendChild(lbl2);

    if (isFreeZeroTrial) {
      var freeNote = document.createElement("div");
      freeNote.style.cssText = "font-size:.88rem;opacity:.86;padding:10px 14px;border-radius:10px;border:1px dashed " + BORDER + ";";
      freeNote.textContent = copy.freeTrialNote;
      step2.appendChild(freeNote);
    } else {
      var provGrid = document.createElement("div");
      provGrid.className = "vpns-chk-providers";
      providers.forEach(function (prov) {
        var isAct = prov.code === unifiedCheckoutState.selectedProvider;
        var lbl = document.createElement("label");
        lbl.className = "vpns-chk-prov";
        lbl.setAttribute("data-active", String(isAct));
        var inp = document.createElement("input");
        inp.type = "radio";
        inp.name = "vpns_payment_provider";
        inp.value = prov.code;
        inp.checked = isAct;
        inp.addEventListener("change", function () {
          unifiedCheckoutState.selectedProvider = prov.code;
          renderUnifiedCheckoutDom(host, plans, provData);
        });
        var sp = document.createElement("span");
        sp.textContent = prov.label || prov.code.toUpperCase();
        lbl.appendChild(inp);
        lbl.appendChild(sp);
        provGrid.appendChild(lbl);
      });
      step2.appendChild(provGrid);
    }
    host.appendChild(step2);

    var promoWrap = document.createElement("div");
    if (unifiedCheckoutState.appliedPromoCode) {
      var appliedBar = document.createElement("div");
      appliedBar.className = "vpns-chk-alert vpns-chk-alert--ok";
      appliedBar.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:10px;";
      var pText = document.createElement("span");
      pText.textContent = copy.promoDiscountOk
        .replace("{code}", unifiedCheckoutState.appliedPromoCode)
        .replace("{pct}", String(unifiedCheckoutState.appliedPromoPercent));
      var clearBtn = document.createElement("button");
      clearBtn.type = "button";
      clearBtn.className = "vpns-chk-btn-sec";
      clearBtn.style.cssText = "min-height:30px;padding:4px 10px;font-size:.78rem;";
      clearBtn.textContent = copy.promoRemove;
      clearBtn.addEventListener("click", function () {
        unifiedCheckoutState.appliedPromoCode = "";
        unifiedCheckoutState.appliedPromoPercent = 0;
        unifiedCheckoutState.appliedPromoRedemptionId = "";
        renderUnifiedCheckoutDom(host, plans, provData);
      });
      appliedBar.appendChild(pText);
      appliedBar.appendChild(clearBtn);
      promoWrap.appendChild(appliedBar);
    } else if (!unifiedCheckoutState.promoExpanded) {
      var toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "vpns-chk-promo-toggle";
      toggleBtn.textContent = copy.promoToggle;
      toggleBtn.addEventListener("click", function () {
        unifiedCheckoutState.promoExpanded = true;
        renderUnifiedCheckoutDom(host, plans, provData);
      });
      promoWrap.appendChild(toggleBtn);
    } else {
      var promoForm = document.createElement("div");
      promoForm.className = "vpns-chk-promo-row";
      var promoInput = document.createElement("input");
      promoInput.type = "text";
      promoInput.maxLength = 64;
      promoInput.placeholder = copy.promoPlaceholder;
      promoInput.autocomplete = "off";
      var promoBtn = document.createElement("button");
      promoBtn.type = "button";
      promoBtn.className = "vpns-chk-btn-sec";
      promoBtn.textContent = copy.promoApply;
      promoBtn.addEventListener("click", function () {
        var codeVal = promoInput.value.trim().toUpperCase();
        if (!codeVal) return;
        applyOptionalPromoCode(codeVal, activePlan.plan_code, promoBtn, alertBox, host, plans, provData);
      });
      promoForm.appendChild(promoInput);
      promoForm.appendChild(promoBtn);
      promoWrap.appendChild(promoForm);
    }
    host.appendChild(promoWrap);

    if (unifiedCheckoutState.otpRequiredForFreeTrial) {
      var otpBox = document.createElement("div");
      otpBox.className = "vpns-chk-alert vpns-chk-alert--warn";
      otpBox.style.cssText = "display:grid;gap:8px;";
      var otpLbl = document.createElement("div");
      otpLbl.textContent = copy.otpHeading;
      var otpRow = document.createElement("div");
      otpRow.className = "vpns-chk-promo-row";
      var sendOtpBtn = document.createElement("button");
      sendOtpBtn.type = "button";
      sendOtpBtn.className = "vpns-chk-btn-sec";
      sendOtpBtn.textContent = copy.otpSendBtn;
      var otpInp = document.createElement("input");
      otpInp.type = "text";
      otpInp.maxLength = 6;
      otpInp.inputMode = "numeric";
      otpInp.placeholder = copy.otpCodePlaceholder;
      var verOtpBtn = document.createElement("button");
      verOtpBtn.type = "button";
      verOtpBtn.className = "vpns-chk-btn-sec";
      verOtpBtn.textContent = copy.otpVerifyBtn;

      var userEmail = (document.querySelector("[data-profile-email]") && document.querySelector("[data-profile-email]").textContent.trim()) || "";
      sendOtpBtn.addEventListener("click", function () {
        if (!userEmail || !origFetch) return;
        sendOtpBtn.disabled = true;
        origFetch("/api/v1/portal/auth/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Brand-Slug": BRAND },
          body: JSON.stringify({ email: userEmail, site_id: BRAND })
        }).then(function () {
          sendOtpBtn.disabled = false;
          showCheckoutAlert(alertBox, copy.otpSentOk, "ok");
        }).catch(function () { sendOtpBtn.disabled = false; });
      });
      verOtpBtn.addEventListener("click", function () {
        var code6 = otpInp.value.trim();
        if (!userEmail || code6.length !== 6 || !origFetch) return;
        verOtpBtn.disabled = true;
        origFetch("/api/v1/portal/auth/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json", "X-Brand-Slug": BRAND },
          body: JSON.stringify({ email: userEmail, code: code6, site_id: BRAND })
        }).then(function (r) {
          verOtpBtn.disabled = false;
          if (r.ok) {
            unifiedCheckoutState.otpRequiredForFreeTrial = false;
            submitUnifiedCheckout(activePlan, finalMinor, submitBtn, alertBox, host, plans, provData);
          } else {
            r.json().then(function (d) {
              showCheckoutAlert(alertBox, (d && d.error && d.error.message) || "Invalid code", "error");
            }).catch(function () {});
          }
        }).catch(function () { verOtpBtn.disabled = false; });
      });

      otpRow.appendChild(sendOtpBtn);
      otpRow.appendChild(otpInp);
      otpRow.appendChild(verOtpBtn);
      otpBox.appendChild(otpLbl);
      otpBox.appendChild(otpRow);
      host.appendChild(otpBox);
    }

    var footer = document.createElement("div");
    footer.className = "vpns-chk-footer";
    var totalCol = document.createElement("div");
    totalCol.className = "vpns-chk-total";
    var totalLbl = document.createElement("span");
    totalLbl.className = "vpns-chk-total__lbl";
    totalLbl.textContent = copy.totalDue;
    var totalVal = document.createElement("div");
    totalVal.className = "vpns-chk-total__val";
    if (discountMinor > 0) {
      var oldSp = document.createElement("span");
      oldSp.className = "vpns-chk-total__old";
      oldSp.textContent = (baseMinor / 100).toFixed(2) + " €";
      totalVal.appendChild(oldSp);
    }
    var curSp = document.createElement("span");
    curSp.textContent = "€" + (finalMinor / 100).toFixed(2);
    totalVal.appendChild(curSp);
    totalCol.appendChild(totalLbl);
    totalCol.appendChild(totalVal);

    var submitBtn = document.createElement("button");
    submitBtn.type = "button";
    submitBtn.className = "vpns-chk-submit";
    submitBtn.setAttribute("data-testid", "unified-checkout-submit");
    submitBtn.disabled = unifiedCheckoutState.submitting;
    submitBtn.textContent = isFreeZeroTrial
      ? copy.freeTrialBtn
      : copy.payBtn.replace("{amount}", (finalMinor / 100).toFixed(2));

    submitBtn.addEventListener("click", function () {
      submitUnifiedCheckout(activePlan, finalMinor, submitBtn, alertBox, host, plans, provData);
    });

    footer.appendChild(totalCol);
    footer.appendChild(submitBtn);
    host.appendChild(footer);
  }

  function showCheckoutAlert(alertBox, message, kind) {
    if (!alertBox) return;
    alertBox.className = "vpns-chk-alert " + (
      kind === "ok"
        ? "vpns-chk-alert--ok"
        : kind === "warn"
          ? "vpns-chk-alert--warn"
          : "vpns-chk-alert--error"
    );
    alertBox.textContent = message;
    alertBox.hidden = false;
  }

  function applyOptionalPromoCode(codeVal, planCode, btn, alertBox, host, plans, provData) {
    var tok = getPortalToken();
    if (!tok || !origFetch) return;
    var copy = getCheckoutCopy();
    btn.disabled = true;
    origFetch("/api/v1/portal/promo/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: "Bearer " + tok,
        "X-Brand-Slug": BRAND,
        "X-VPNS-Locale": getLang()
      },
      body: JSON.stringify({ code: codeVal, plan_code: planCode })
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, body: d }; }); })
      .then(function (res) {
        btn.disabled = false;
        if (!res.ok) {
          var builtIns = { WELCOME10: 10, LAUNCH20: 20, NORDEL15: 15 };
          if (builtIns[codeVal]) {
            unifiedCheckoutState.appliedPromoCode = codeVal;
            unifiedCheckoutState.appliedPromoPercent = builtIns[codeVal];
            unifiedCheckoutState.appliedPromoRedemptionId = "";
            unifiedCheckoutState.promoExpanded = false;
            renderUnifiedCheckoutDom(host, plans, provData);
            return;
          }
          var errMsg = (res.body && ((res.body.error && res.body.error.message) || res.body.message)) || "Invalid promo code";
          showCheckoutAlert(alertBox, errMsg, "error");
          return;
        }
        var b = res.body || {};
        var bType = b.bonus_type || (b.promo && b.promo.bonus_type) || b.kind || "";
        var bVal = Number(b.value != null ? b.value : (b.percent != null ? b.percent : (b.days != null ? b.days : 0)));
        if (bType === "bonus_days" || bType === "trial_days" || bType === "gift_days" || b.subscription) {
          unifiedCheckoutState.promoExpanded = false;
          showCheckoutAlert(alertBox, copy.promoDaysOk, "ok");
          setTimeout(function () { window.location.reload(); }, 900);
          return;
        }
        unifiedCheckoutState.appliedPromoCode = codeVal;
        unifiedCheckoutState.appliedPromoPercent = bVal > 0 ? bVal : 10;
        unifiedCheckoutState.appliedPromoRedemptionId = b.redemption_id || b.id || "";
        unifiedCheckoutState.promoExpanded = false;
        renderUnifiedCheckoutDom(host, plans, provData);
      })
      .catch(function () {
        btn.disabled = false;
      });
  }

  function submitUnifiedCheckout(activePlan, finalMinor, submitBtn, alertBox, host, plans, provData) {
    var tok = getPortalToken();
    if (!tok) {
      saveSelectedPlanIntent(activePlan.plan_code);
      window.location.assign("./login.html?plan=" + encodeURIComponent(activePlan.plan_code));
      return;
    }
    var copy = getCheckoutCopy();
    unifiedCheckoutState.submitting = true;
    submitBtn.disabled = true;
    showCheckoutAlert(alertBox, copy.creatingSession, "warn");

    var idemKey = "chk_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10);
    var retUrl = new URL("./account.html?status=success", window.location.href).href;
    var canUrl = new URL("./account.html?status=cancelled", window.location.href).href;
    var payload = {
      plan_code: activePlan.plan_code,
      provider: unifiedCheckoutState.selectedProvider || "stripe",
      payment_method: "card",
      auto_renew: false,
      return_url: retUrl,
      cancel_url: canUrl
    };
    if (unifiedCheckoutState.appliedPromoCode) {
      payload.promo_code = unifiedCheckoutState.appliedPromoCode;
    }
    if (unifiedCheckoutState.appliedPromoRedemptionId) {
      payload.promo_redemption_id = unifiedCheckoutState.appliedPromoRedemptionId;
    }

    window.fetch("/api/v1/portal/checkout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: "Bearer " + tok,
        "X-Brand-Slug": BRAND,
        "X-VPNS-Locale": getLang(),
        "Idempotency-Key": idemKey
      },
      body: JSON.stringify(payload)
    })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, status: r.status, body: d }; }); })
      .then(function (res) {
        unifiedCheckoutState.submitting = false;
        submitBtn.disabled = false;

        if (!res.ok) {
          if (res.status === 401) {
            clearStoredPortalSession();
            saveSelectedPlanIntent(activePlan.plan_code);
            window.location.assign("./login.html?plan=" + encodeURIComponent(activePlan.plan_code));
            return;
          }
          var errCode = res.body && res.body.error && res.body.error.code;
          var errMsg = (res.body && ((res.body.error && res.body.error.message) || res.body.message)) || "Checkout failed";
          if (errCode === "EMAIL_OTP_REQUIRED") {
            unifiedCheckoutState.otpRequiredForFreeTrial = true;
            renderUnifiedCheckoutDom(host, plans, provData);
            var nextAlert = host.querySelector("[data-vpns-chk-alert]");
            showCheckoutAlert(nextAlert, errMsg, "warn");
            return;
          }
          showCheckoutAlert(alertBox, errMsg, "error");
          return;
        }

        try {
          window.sessionStorage.removeItem(SELECTED_PLAN_STORAGE_KEY);
          window.sessionStorage.removeItem(AUTO_OPEN_CHECKOUT_KEY);
        } catch (_) {}

        var targetUrl = res.body && res.body.checkout && res.body.checkout.checkout_url;
        if (targetUrl) {
          window.location.assign(targetUrl);
          return;
        }
        var payUuid = res.body && res.body.payment && res.body.payment.uuid;
        window.location.assign(
          payUuid
            ? ("./account.html?status=success&payment_uuid=" + encodeURIComponent(payUuid))
            : "./account.html"
        );
      })
      .catch(function () {
        unifiedCheckoutState.submitting = false;
        submitBtn.disabled = false;
        showCheckoutAlert(alertBox, "Network error creating payment session.", "error");
      });
  }

  var returnFlowHandled = false;
  function handleAccountCheckoutRoutingAndReturn() {
    var accRoot = document.querySelector("[data-portal-account], [data-account-app], .account-page");
    if (!accRoot || returnFlowHandled) return;
    returnFlowHandled = true;

    var retStatus = INITIAL_ACCOUNT_QUERY.get("status");
    var paymentUuid = INITIAL_ACCOUNT_QUERY.get("payment_uuid");
    var urlPlan = INITIAL_ACCOUNT_QUERY.get("plan");
    var copy = getCheckoutCopy();

    if (retStatus === "cancelled" || retStatus === "failed") {
      pendingSubscriptionTabLock = true;
      try {
        window.history.replaceState({}, document.title, window.location.pathname + "#subscription");
      } catch (_) {}
      activateAccountTabById("subscription");
      mountOrSyncUnifiedAccountCheckout(true);
      setTimeout(function () {
        activateAccountTabById("subscription");
        var host = document.querySelector("[data-vpns-unified-checkout]");
        var alertBox = host && host.querySelector("[data-vpns-chk-alert]");
        if (alertBox) {
          showCheckoutAlert(alertBox, retStatus === "cancelled" ? copy.cancelledMsg : copy.failedMsg, "warn");
        }
      }, 150);
      return;
    }

    if (paymentUuid && (retStatus === "success" || !retStatus)) {
      pendingSubscriptionTabLock = false;
      try {
        window.sessionStorage.removeItem(SELECTED_PLAN_STORAGE_KEY);
        window.sessionStorage.removeItem(AUTO_OPEN_CHECKOUT_KEY);
      } catch (_) {}
      var tok = getPortalToken();
      if (!tok || !origFetch) return;

      ensureUnifiedCheckoutStyles();
      var contentCol = document.querySelector(".account-content") || accRoot;
      var banner = document.createElement("div");
      banner.className = "vpns-chk-alert vpns-chk-alert--warn";
      banner.setAttribute("data-testid", "payment-confirmation-banner");
      banner.style.cssText = "margin-bottom:16px;display:grid;gap:10px;";
      banner.textContent = copy.confirmingPayment;
      contentCol.insertBefore(banner, contentCol.firstChild);

      var started = Date.now();
      var pollStatus = function () {
        origFetch("/api/v1/portal/payments/" + encodeURIComponent(paymentUuid), {
          headers: {
            Accept: "application/json",
            Authorization: "Bearer " + tok,
            "X-Brand-Slug": BRAND
          }
        })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (data) {
            var pay = data && data.payment;
            var sub = data && data.subscription;
            if (pay && pay.status === "paid") {
              trackGaEvent("purchase", {
                transaction_id: String(pay.uuid || paymentUuid),
                value: Number(pay.final_amount_minor || 0) / 100,
                currency: pay.currency || "EUR"
              }, "purchase_" + (pay.uuid || paymentUuid));

              try {
                window.history.replaceState({}, document.title, window.location.pathname + "#vpn-access");
              } catch (_) {}

              if (sub) {
                currentPortalSubscription = sub;
              }
              unlockBillingUiAndLoadHistory(true);
              translateAccountDashboardDom();

              banner.className = "vpns-chk-alert vpns-chk-alert--ok";
              banner.innerHTML = "";
              var tStrong = document.createElement("strong");
              tStrong.textContent = copy.paidSuccessTitle;
              var tBody = document.createElement("div");
              tBody.textContent = copy.paidSuccessBody;
              var actRow = document.createElement("div");
              actRow.style.cssText = "display:flex;flex-wrap:wrap;gap:10px;margin-top:4px;";
              var openKeyBtn = document.createElement("button");
              openKeyBtn.type = "button";
              openKeyBtn.className = "vpns-chk-submit";
              openKeyBtn.style.cssText = "min-height:40px;padding:8px 16px;font-size:.88rem;";
              openKeyBtn.textContent = copy.openKeyBtn;
              openKeyBtn.addEventListener("click", function () {
                activateAccountTabById("vpn-access");
              });
              actRow.appendChild(openKeyBtn);

              if (sub && sub.access_key) {
                var copyBtn = document.createElement("button");
                copyBtn.type = "button";
                copyBtn.className = "vpns-chk-btn-sec";
                copyBtn.style.cssText = "min-height:40px;padding:8px 14px;font-size:.86rem;";
                copyBtn.textContent = copy.copyKeyBtn;
                copyBtn.addEventListener("click", function () {
                  if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(sub.access_key).then(function () {
                      copyBtn.textContent = copy.keyCopied;
                    }).catch(function () {});
                  }
                });
                actRow.appendChild(copyBtn);
              }

              banner.appendChild(tStrong);
              banner.appendChild(tBody);
              banner.appendChild(actRow);

              setTimeout(function () {
                var tabVpn = document.getElementById("tab-vpn-access");
                if (tabVpn) tabVpn.hidden = false;
                activateAccountTabById("vpn-access");
              }, 350);
              return;
            }
            if (pay && (pay.status === "failed" || pay.status === "expired")) {
              banner.className = "vpns-chk-alert vpns-chk-alert--error";
              banner.textContent = copy.failedMsg;
              activateAccountTabById("subscription");
              return;
            }
            if (Date.now() - started < 30000) {
              setTimeout(pollStatus, 1500);
            }
          })
          .catch(function () {
            if (Date.now() - started < 30000) setTimeout(pollStatus, 1500);
          });
      };
      pollStatus();
      return;
    }

    var pendingAutoOpen = false;
    try {
      pendingAutoOpen = window.sessionStorage.getItem(AUTO_OPEN_CHECKOUT_KEY) === "1";
    } catch (_) {}
    var targetPlan = (urlPlan && /^[a-z0-9_-]{1,64}$/i.test(urlPlan)) ? urlPlan.toLowerCase() : readSelectedPlanIntent();

    if (urlPlan || INITIAL_ACCOUNT_HASH === "#subscription" || pendingAutoOpen) {
      pendingSubscriptionTabLock = true;
      if (targetPlan) {
        unifiedCheckoutState.selectedPlanCode = targetPlan;
      }
      try {
        window.sessionStorage.removeItem(AUTO_OPEN_CHECKOUT_KEY);
      } catch (_) {}
      activateAccountTabById("subscription");
      mountOrSyncUnifiedAccountCheckout(true);
      setTimeout(function () {
        if (pendingSubscriptionTabLock) {
          activateAccountTabById("subscription");
          dockUnifiedCheckoutIntoActivePanel();
        }
      }, 60);
      return;
    }

    mountOrSyncUnifiedAccountCheckout(true);
  }
  function initAll() {
    syncAuthenticatedGuestAuthLinks();
    renderAuthPageSelectedPlanBanner();
    handleAccountCheckoutRoutingAndReturn();
    wireGuestPasswordVisibility();
    wireNordelDemoLinks();
    ensureInitialBrowserLocale();
    setupMobileHeaderAndBurgerDrawer();
    wireKuniTopicCards();
    renderAutoPromoBadge();
    deduplicateAuthFormErrors();
    preservePlanBetweenAuthPages();
    wireSocialAndPhoneAuth();
    cleanupAccountLayoutAndConsents();
    injectOrUpgradeDownloadsWidget();
    enhanceAccountDashboard();
    ensureFooterSupportEmail();
    translateAccountDashboardDom();
    installAccountMutationObserver();
    setTimeout(function () {
      syncAuthenticatedGuestAuthLinks();
      cleanupAccountLayoutAndConsents();
      injectOrUpgradeDownloadsWidget();
      translateAccountDashboardDom();
    }, 250);
    loadSiteConfig();
    loadBrandPlans();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }

  document.addEventListener("languagechange", function () {
    syncAuthenticatedGuestAuthLinks();
    var savedY = pendingLangScrollY !== null ? pendingLangScrollY : (window.scrollY || 0);
    var savedX = window.scrollX || 0;
    purgeLegacyLangKeys();
    renderAutoPromoBadge();
    injectOrUpgradeDownloadsWidget();
    translateAccountDashboardDom();
    renderAuthPageSelectedPlanBanner();
    mountOrSyncUnifiedAccountCheckout();
    if (savedY >= 0 && (window.scrollY || 0) !== savedY) {
      window.scrollTo(savedX, savedY);
    }
    window.requestAnimationFrame(function () {
      if ((window.scrollY || 0) !== savedY) {
        window.scrollTo(savedX, savedY);
      }
      pendingLangScrollY = null;
    });
  });
})();

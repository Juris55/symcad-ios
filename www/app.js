/* SymCad mobile app launcher — 8 languages, no dependencies. */
(() => {
  const SITE = 'https://symcad.id.lv'
  const STORAGE_KEY = 'symcad_app_lang'

  const LANGS = [
    ['lv', 'Latviešu', 'lv-LV'],
    ['en', 'English', 'en-GB'],
    ['de', 'Deutsch', 'de-DE'],
    ['ru', 'Русский', 'ru-RU'],
    ['lt', 'Lietuvių', 'lt-LT'],
    ['et', 'Eesti', 'et-EE'],
    ['uk', 'Українська', 'uk-UA'],
    ['kk', 'Қазақша', 'kk-KZ'],
  ]

  const STRINGS = {
    lv: {
      tagline: 'CAD zīmēšana, detaļas un 3D modeļi — vienmēr pa rokai.',
      open: 'Atvērt SymCad',
      quick: 'Ātrā piekļuve',
      home: 'Sākums',
      blog: 'Blogs',
      tutorial: 'Apmācības',
      gallery: 'Galerija',
      download: 'Lejupielādes',
      market: 'Tirgus',
      contact: 'Kontakti',
      account: 'Mans konts',
      language: 'Valoda',
      offline: 'Nav interneta savienojuma. Pārbaudi tīklu un mēģini vēlreiz.',
      retry: 'Mēģināt vēlreiz',
      note: '8 valodas · bez reklāmām · atjauninājumi no vietnes',
      version: 'Versija',
    },
    en: {
      tagline: 'CAD sketching, parts and 3D models — always at hand.',
      open: 'Open SymCad',
      quick: 'Quick access',
      home: 'Home',
      blog: 'Blog',
      tutorial: 'Tutorials',
      gallery: 'Gallery',
      download: 'Downloads',
      market: 'Marketplace',
      contact: 'Contact',
      account: 'My account',
      language: 'Language',
      offline: 'No internet connection. Check your network and try again.',
      retry: 'Try again',
      note: '8 languages · no ads · updates from the site',
      version: 'Version',
    },
    de: {
      tagline: 'CAD-Skizzen, Bauteile und 3D-Modelle — immer zur Hand.',
      open: 'SymCad öffnen',
      quick: 'Schnellzugriff',
      home: 'Start',
      blog: 'Blog',
      tutorial: 'Tutorials',
      gallery: 'Galerie',
      download: 'Downloads',
      market: 'Marktplatz',
      contact: 'Kontakt',
      account: 'Mein Konto',
      language: 'Sprache',
      offline: 'Keine Internetverbindung. Prüfe dein Netzwerk und versuche es erneut.',
      retry: 'Erneut versuchen',
      note: '8 Sprachen · keine Werbung · Updates von der Website',
      version: 'Version',
    },
    ru: {
      tagline: 'CAD-эскизы, детали и 3D-модели — всегда под рукой.',
      open: 'Открыть SymCad',
      quick: 'Быстрый доступ',
      home: 'Главная',
      blog: 'Блог',
      tutorial: 'Руководства',
      gallery: 'Галерея',
      download: 'Загрузки',
      market: 'Маркетплейс',
      contact: 'Контакты',
      account: 'Мой аккаунт',
      language: 'Язык',
      offline: 'Нет подключения к интернету. Проверьте сеть и повторите попытку.',
      retry: 'Повторить',
      note: '8 языков · без рекламы · обновления с сайта',
      version: 'Версия',
    },
    lt: {
      tagline: 'CAD eskizai, detalės ir 3D modeliai — visada po ranka.',
      open: 'Atidaryti SymCad',
      quick: 'Greita prieiga',
      home: 'Pradžia',
      blog: 'Tinklaraštis',
      tutorial: 'Mokymai',
      gallery: 'Galerija',
      download: 'Atsisiuntimai',
      market: 'Turgus',
      contact: 'Kontaktai',
      account: 'Mano paskyra',
      language: 'Kalba',
      offline: 'Nėra interneto ryšio. Patikrinkite tinklą ir bandykite dar kartą.',
      retry: 'Bandyti dar kartą',
      note: '8 kalbos · be reklamų · atnaujinimai iš svetainės',
      version: 'Versija',
    },
    et: {
      tagline: 'CAD visandid, osad ja 3D-mudelid — alati käepärast.',
      open: 'Ava SymCad',
      quick: 'Kiirjuurdepääs',
      home: 'Avaleht',
      blog: 'Blogi',
      tutorial: 'Õpetused',
      gallery: 'Galerii',
      download: 'Allalaadimised',
      market: 'Turg',
      contact: 'Kontakt',
      account: 'Minu konto',
      language: 'Keel',
      offline: 'Internetiühendus puudub. Kontrolli võrku ja proovi uuesti.',
      retry: 'Proovi uuesti',
      note: '8 keelt · reklaamivaba · uuendused saidilt',
      version: 'Versioon',
    },
    uk: {
      tagline: 'CAD ескізи, деталі та 3D-моделі — завжди під рукою.',
      open: 'Відкрити SymCad',
      quick: 'Швидкий доступ',
      home: 'Головна',
      blog: 'Блог',
      tutorial: 'Посібники',
      gallery: 'Галерея',
      download: 'Завантаження',
      market: 'Маркетплейс',
      contact: 'Контакти',
      account: 'Мій акаунт',
      language: 'Мова',
      offline: 'Немає з’єднання з інтернетом. Перевірте мережу та спробуйте ще раз.',
      retry: 'Спробувати ще раз',
      note: '8 мов · без реклами · оновлення із сайту',
      version: 'Версія',
    },
    kk: {
      tagline: 'CAD эскиздер, бөлшектер және 3D модельдер — әрдайым қолыңызда.',
      open: 'SymCad ашу',
      quick: 'Жылдам қатынау',
      home: 'Басты бет',
      blog: 'Блог',
      tutorial: 'Оқулықтар',
      gallery: 'Галерея',
      download: 'Жүктеулер',
      market: 'Нарық',
      contact: 'Байланыс',
      account: 'Менің аккаунтым',
      language: 'Тіл',
      offline: 'Интернет байланысы жоқ. Желіні тексеріп, қайталап көріңіз.',
      retry: 'Қайталау',
      note: '8 тіл · жарнамасыз · сайттан жаңартулар',
      version: 'Нұсқа',
    },
  }

  const byCode = Object.fromEntries(LANGS.map(([code, name, locale]) => [code, { name, locale }]))
  const select = document.getElementById('lang-select')

  function detectLanguage() {
    try {
      const forced = new URLSearchParams(location.search).get('lang')
      if (forced && byCode[forced]) return forced
    } catch { /* ignore */ }
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored && byCode[stored]) return stored
    } catch { /* ignore */ }
    const wanted = (navigator.languages?.length ? navigator.languages : [navigator.language || 'en'])
      .map((value) => String(value).toLowerCase().split('-')[0])
    return wanted.find((code) => byCode[code]) || 'en'
  }

  let lang = detectLanguage()

  function routeUrl(route) {
    return `${SITE}/${lang}/${route ? `${route}/` : ''}`
  }

  function applyLanguage(next) {
    lang = byCode[next] ? next : 'en'
    const info = byCode[lang]
    const strings = STRINGS[lang]
    document.documentElement.lang = info.locale
    document.title = `SymCad — ${strings.tagline}`
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const value = strings[node.dataset.i18n]
      if (value) node.textContent = value
    })
    document.querySelectorAll('[data-route]').forEach((link) => {
      link.href = routeUrl(link.dataset.route)
    })
    const brand = document.querySelector('.brand')
    if (brand) brand.href = routeUrl('')
    if (select) select.value = lang
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignore */ }
  }

  if (select) {
    select.innerHTML = LANGS.map(([code, name]) => `<option value="${code}">${name}</option>`).join('')
    select.value = lang
    select.addEventListener('change', (event) => applyLanguage(event.currentTarget.value))
  }

  applyLanguage(lang)

  // Offline banner
  const offline = document.getElementById('offline')
  const retry = document.getElementById('retry')
  function syncNetwork() {
    if (offline) offline.hidden = navigator.onLine !== false
  }
  window.addEventListener('online', syncNetwork)
  window.addEventListener('offline', syncNetwork)
  retry?.addEventListener('click', () => {
    syncNetwork()
    if (navigator.onLine) window.location.reload()
  })
  syncNetwork()

  // Capacitor polish: status bar colours and splash screen.
  const plugins = window.Capacitor?.Plugins
  if (plugins?.StatusBar) {
    plugins.StatusBar.setStyle?.({ style: 'DARK' })?.catch?.(() => {})
    plugins.StatusBar.setBackgroundColor?.({ color: '#07100f' })?.catch?.(() => {})
  }
  if (plugins?.SplashScreen) {
    plugins.SplashScreen.hide?.()?.catch?.(() => {})
  }
})()

// =========================================================
// Boburzhon — Premium Portfolio interactions
// =========================================================

const translations = {
  en: {
    'nav.about': 'About', 'nav.skills': 'Skills', 'nav.stack': 'Stack',
    'nav.projects': 'Projects', 'nav.services': 'Services', 'nav.contact': 'Contact',
    'nav.cta': "Let's Talk",

    'hero.eyebrow': 'Full Stack Developer',
    'hero.desc': 'I create modern websites, backend systems, Telegram bots, and digital experiences with premium design and clean architecture.',
    'hero.btnProjects': 'View Projects', 'hero.btnContact': 'Contact Me', 'hero.scroll': 'Scroll',

    'about.eyebrow': 'About Me',
    'about.title': 'Designing and building complete digital products.',
    'about.lead': 'I am a passionate developer who creates modern digital experiences. I work with both frontend and backend technologies — turning ideas into products that feel as good as they work.',
    'about.p1': "My goal is to create products that combine beautiful design, clean code, great performance, and an excellent user experience. I'm constantly learning new technologies and refining my craft.",
    'about.point1': 'Modern & business websites',
    'about.point2': 'Backend systems, APIs & databases',
    'about.point3': 'Telegram bots & automation',
    'about.point4': 'Web applications end-to-end',
    'about.badge': 'Available for work',

    'skills.eyebrow': 'Skills', 'skills.title': 'One developer, the whole product.',
    'skills.sub': 'From the first pixel to the last API call.',
    'skill1.title': 'Frontend Development',
    'skill1.desc': 'Responsive, animated interfaces built with modern HTML, CSS and JavaScript — pixel-perfect and fast.',
    'skill2.title': 'Backend Development',
    'skill2.desc': 'Server logic, REST APIs and clean architecture in Python and Node.js built to scale reliably.',
    'skill3.title': 'Database Management',
    'skill3.desc': 'Firebase Firestore & Authentication, thoughtful data modeling and secure, well-structured storage.',
    'skill4.title': 'Automation & Bots',
    'skill4.desc': 'Telegram bots and API-driven automation that save time and run business processes on autopilot.',
    'skill5.title': 'UI/UX & Motion Design',
    'skill5.desc': 'Interfaces with intention — glassmorphism, micro-interactions and motion that feels alive.',
    'skill6.title': 'Full Stack Delivery',
    'skill6.desc': 'From concept to deployment — I own the whole product, not just one layer of it.',

    'stack.eyebrow': 'Technology Stack', 'stack.title': 'Tools I build premium products with.',
    'tab.all': 'All', 'tab.frontend': 'Frontend', 'tab.backend': 'Backend',
    'tab.languages': 'Languages', 'tab.database': 'Databases', 'tab.other': 'Other Skills', 'tab.tools': 'Tools',

    'projects.eyebrow': 'Projects', 'projects.title': 'Selected work.',
    'projects.sub': 'Products designed, built and shipped end-to-end.',
    'project.featured.tag': 'Featured Project',
    'project.featured.desc': 'A modern online store website with a premium interface, fully responsive layout, Firebase-powered product management and a clean, fast user experience.',
    'project.btn.demo': 'Live Demo', 'project.btn.github': 'GitHub',
    'project.telegram.title': 'Telegram Bots',
    'project.telegram.desc': 'Custom Telegram bots and API-connected automations that streamline business tasks and customer flows.',
    'project.telegram.btn': 'Message on Telegram',
    'project.soon.title': 'New Project',
    'project.soon.desc': 'Coming soon — another product currently in design and development.',

    'services.eyebrow': 'Services', 'services.title': 'How I can help you.',
    'service1.title': 'Website Development', 'service1.desc': 'Full websites built from scratch with premium design and clean, maintainable code.',
    'service2.title': 'Landing Pages', 'service2.desc': 'High-converting, beautifully designed single pages for launches and campaigns.',
    'service3.title': 'Business Websites', 'service3.desc': 'Professional websites that represent your brand and convert visitors into clients.',
    'service4.title': 'Portfolio Websites', 'service4.desc': 'Premium personal sites that showcase your work with real impact.',
    'service5.title': 'Frontend Development', 'service5.desc': 'Modern, responsive, animated interfaces built with clean, maintainable code.',
    'service6.title': 'Backend Development', 'service6.desc': 'Robust server logic, APIs and architecture built to scale with your product.',
    'service7.title': 'Full Stack Development', 'service7.desc': 'End-to-end delivery — one developer, one vision, a complete product.',
    'service8.title': 'Telegram Bots', 'service8.desc': 'Custom bots that automate conversations, orders and business workflows.',
    'service9.title': 'Automation Solutions', 'service9.desc': 'API integrations and automated systems that remove repetitive manual work.',
    'service10.title': 'Firebase Integration', 'service10.desc': 'Authentication, Firestore and real-time data wired cleanly into your product.',
    'service11.title': 'Website Redesign', 'service11.desc': 'Transform an outdated site into a fast, modern, premium experience.',

    'contact.eyebrow': 'Contact', 'contact.title': "Let's build something great together.",
    'contact.desc': "Have a project in mind? I'd love to hear about it.",
    'contact.github': 'GitHub', 'contact.telegram': 'Telegram', 'contact.instagram': 'Instagram',
    'contact.whatsapp': 'WhatsApp', 'contact.email': 'Email',

    'settings.title': 'Settings', 'settings.appearance': 'Appearance', 'settings.language': 'Language',
    'settings.animations': 'Animations', 'settings.on': 'On', 'settings.off': 'Off',
    'settings.light': 'Light', 'settings.dark': 'Dark',

    'footer.text': 'Designed & built with care.',
  },
  ru: {
    'nav.about': 'Обо мне', 'nav.skills': 'Навыки', 'nav.stack': 'Стек',
    'nav.projects': 'Проекты', 'nav.services': 'Услуги', 'nav.contact': 'Контакты',
    'nav.cta': 'Написать',

    'hero.eyebrow': 'Full Stack Developer',
    'hero.desc': 'Я создаю современные сайты, серверные системы, Telegram-ботов и цифровые продукты с премиальным дизайном и чистой архитектурой.',
    'hero.btnProjects': 'Смотреть проекты', 'hero.btnContact': 'Связаться', 'hero.scroll': 'Листайте вниз',

    'about.eyebrow': 'Обо мне',
    'about.title': 'Проектирую и создаю законченные цифровые продукты.',
    'about.lead': 'Я увлечённый разработчик, который создаёт современные цифровые продукты. Работаю как с фронтендом, так и с бэкендом — превращаю идеи в продукты, которые выглядят и работают безупречно.',
    'about.p1': 'Моя цель — создавать продукты, сочетающие красивый дизайн, чистый код, высокую производительность и отличный пользовательский опыт. Я постоянно изучаю новые технологии и совершенствую своё мастерство.',
    'about.point1': 'Современные и бизнес-сайты',
    'about.point2': 'Серверные системы, API и базы данных',
    'about.point3': 'Telegram-боты и автоматизация',
    'about.point4': 'Веб-приложения под ключ',
    'about.badge': 'Открыт для работы',

    'skills.eyebrow': 'Навыки', 'skills.title': 'Один разработчик — весь продукт целиком.',
    'skills.sub': 'От первого пикселя до последнего запроса к API.',
    'skill1.title': 'Frontend-разработка',
    'skill1.desc': 'Адаптивные, анимированные интерфейсы на современных HTML, CSS и JavaScript — точные до пикселя и быстрые.',
    'skill2.title': 'Backend-разработка',
    'skill2.desc': 'Серверная логика, REST API и чистая архитектура на Python и Node.js, готовая к масштабированию.',
    'skill3.title': 'Управление базами данных',
    'skill3.desc': 'Firebase Firestore и Authentication, продуманное моделирование данных и надёжное хранение.',
    'skill4.title': 'Автоматизация и боты',
    'skill4.desc': 'Telegram-боты и автоматизация на основе API, которые экономят время и переводят бизнес-процессы на автопилот.',
    'skill5.title': 'UI/UX и моушн-дизайн',
    'skill5.desc': 'Интерфейсы с продуманной логикой — glassmorphism, микровзаимодействия и живая анимация.',
    'skill6.title': 'Полный цикл разработки',
    'skill6.desc': 'От идеи до релиза — я отвечаю за весь продукт, а не только за один его слой.',

    'stack.eyebrow': 'Технологический стек', 'stack.title': 'Инструменты, которыми я создаю премиальные продукты.',
    'tab.all': 'Все', 'tab.frontend': 'Frontend', 'tab.backend': 'Backend',
    'tab.languages': 'Языки', 'tab.database': 'Базы данных', 'tab.other': 'Другое', 'tab.tools': 'Инструменты',

    'projects.eyebrow': 'Проекты', 'projects.title': 'Избранные работы.',
    'projects.sub': 'Продукты, спроектированные и реализованные от идеи до релиза.',
    'project.featured.tag': 'Основной проект',
    'project.featured.desc': 'Современный сайт интернет-магазина с премиальным интерфейсом, полностью адаптивной вёрсткой, интеграцией Firebase и управлением товарами.',
    'project.btn.demo': 'Смотреть демо', 'project.btn.github': 'GitHub',
    'project.telegram.title': 'Telegram-боты',
    'project.telegram.desc': 'Telegram-боты на заказ и автоматизации на основе API, которые упрощают бизнес-процессы и работу с клиентами.',
    'project.telegram.btn': 'Написать в Telegram',
    'project.soon.title': 'Новый проект',
    'project.soon.desc': 'Скоро — ещё один продукт в разработке.',

    'services.eyebrow': 'Услуги', 'services.title': 'Чем я могу быть полезен.',
    'service1.title': 'Разработка сайтов', 'service1.desc': 'Сайты «под ключ» с премиальным дизайном и чистым, поддерживаемым кодом.',
    'service2.title': 'Лендинги', 'service2.desc': 'Продающие, красиво оформленные одностраничные сайты для запусков и рекламных кампаний.',
    'service3.title': 'Сайты для бизнеса', 'service3.desc': 'Профессиональные сайты, которые представляют ваш бренд и превращают посетителей в клиентов.',
    'service4.title': 'Портфолио-сайты', 'service4.desc': 'Премиальные персональные сайты, которые эффектно демонстрируют ваши работы.',
    'service5.title': 'Frontend-разработка', 'service5.desc': 'Современные, адаптивные, анимированные интерфейсы на чистом, поддерживаемом коде.',
    'service6.title': 'Backend-разработка', 'service6.desc': 'Надёжная серверная логика, API и архитектура, готовая расти вместе с продуктом.',
    'service7.title': 'Full Stack-разработка', 'service7.desc': 'Полный цикл разработки — один разработчик, единое видение, готовый продукт.',
    'service8.title': 'Telegram-боты', 'service8.desc': 'Боты на заказ, которые автоматизируют переписку, заказы и бизнес-процессы.',
    'service9.title': 'Автоматизация процессов', 'service9.desc': 'Интеграции API и автоматизированные системы, которые убирают рутинную ручную работу.',
    'service10.title': 'Интеграция Firebase', 'service10.desc': 'Аутентификация, Firestore и данные в реальном времени, аккуратно встроенные в ваш продукт.',
    'service11.title': 'Редизайн сайта', 'service11.desc': 'Превращаю устаревший сайт в быстрый, современный и премиальный продукт.',

    'contact.eyebrow': 'Контакты', 'contact.title': 'Давайте создадим что-то значимое вместе.',
    'contact.desc': 'Есть идея проекта? С радостью её обсужу.',
    'contact.github': 'GitHub', 'contact.telegram': 'Telegram', 'contact.instagram': 'Instagram',
    'contact.whatsapp': 'WhatsApp', 'contact.email': 'Почта',

    'settings.title': 'Настройки', 'settings.appearance': 'Внешний вид', 'settings.language': 'Язык',
    'settings.animations': 'Анимации', 'settings.on': 'Вкл', 'settings.off': 'Выкл',
    'settings.light': 'Светлая', 'settings.dark': 'Тёмная',

    'footer.text': 'Разработано с любовью к деталям.',
  },
};

const titles = {
  en: { title: 'Boburzhon — Full Stack Developer', desc: 'Boburzhon — Full Stack Developer crafting premium websites, backend systems, Telegram bots and digital experiences.' },
  ru: { title: 'Бобуржон — Full Stack разработчик', desc: 'Бобуржон — Full Stack разработчик, создающий премиальные сайты, серверные системы, Telegram-ботов и цифровые продукты.' },
};

let animationsEnabled = document.documentElement.getAttribute('data-animations') !== 'off';

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('is-hidden'), 400);
  });
  setTimeout(() => preloader.classList.add('is-hidden'), 2500);

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     Language
  ========================================================= */
  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.textContent = dict[key];
    });
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    if (titles[lang]) {
      document.title = titles[lang].title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', titles[lang].desc);
    }
    document.querySelectorAll('[data-lang-group] .lang-opt').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  document.querySelectorAll('[data-lang-group] .lang-opt').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  applyLanguage(document.documentElement.getAttribute('data-lang') || 'en');

  /* =========================================================
     Theme
  ========================================================= */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-theme-group] .theme-opt').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.themeChoice === theme);
    });
    try { localStorage.setItem('theme', theme); } catch (e) {}
  }

  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'light' ? 'dark' : 'light');
    });
  });
  document.querySelectorAll('[data-theme-group] .theme-opt').forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeChoice));
  });

  applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

  /* =========================================================
     Animations toggle
  ========================================================= */
  function applyAnimations(state) {
    animationsEnabled = state === 'on';
    if (animationsEnabled) {
      document.documentElement.removeAttribute('data-animations');
    } else {
      document.documentElement.setAttribute('data-animations', 'off');
    }
    document.querySelectorAll('[data-anim-group] .anim-opt').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.anim === state);
    });
    try { localStorage.setItem('animations', state); } catch (e) {}
  }

  document.querySelectorAll('[data-anim-group] .anim-opt').forEach((btn) => {
    btn.addEventListener('click', () => applyAnimations(btn.dataset.anim));
  });

  applyAnimations(animationsEnabled ? 'on' : 'off');

  /* =========================================================
     Settings panel
  ========================================================= */
  const settingsToggle = document.getElementById('settingsToggle');
  const settingsPanel = document.getElementById('settingsPanel');
  const settingsOverlay = document.getElementById('settingsOverlay');
  const settingsClose = document.getElementById('settingsClose');

  function openSettings() {
    settingsPanel.classList.add('is-open');
    settingsOverlay.classList.add('is-open');
  }
  function closeSettings() {
    settingsPanel.classList.remove('is-open');
    settingsOverlay.classList.remove('is-open');
  }
  settingsToggle.addEventListener('click', openSettings);
  settingsClose.addEventListener('click', closeSettings);
  settingsOverlay.addEventListener('click', closeSettings);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSettings();
  });

  /* ---------- Nav scroll state ---------- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  navToggle.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('is-open');
      navToggle.classList.remove('is-open');
      document.body.style.overflow = '';
    });
  });

  /* ---------- Active nav link on scroll ---------- */
  const navLinks = document.querySelectorAll('[data-nav]');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  sections.forEach((section) => navObserver.observe(section));

  /* ---------- Scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 6, 5) * 70}ms`;
    revealObserver.observe(el);
  });

  /* ---------- Cursor glow ---------- */
  const cursorGlow = document.getElementById('cursor-glow');
  const hasHover = window.matchMedia('(hover: hover)').matches;
  if (hasHover && cursorGlow) {
    window.addEventListener('mousemove', (e) => {
      if (!animationsEnabled) return;
      cursorGlow.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    });
  }

  /* ---------- Hero orb parallax ---------- */
  const heroOrbs = document.querySelectorAll('.orb');
  const hero = document.getElementById('hero');
  if (hasHover && hero) {
    hero.addEventListener('mousemove', (e) => {
      if (!animationsEnabled) return;
      const { innerWidth, innerHeight } = window;
      const relX = (e.clientX / innerWidth - 0.5) * 2;
      const relY = (e.clientY / innerHeight - 0.5) * 2;
      heroOrbs.forEach((orb) => {
        const depth = parseFloat(orb.dataset.depth || '30');
        orb.style.transform = `translate(${relX * depth}px, ${relY * depth}px)`;
      });
    });
    hero.addEventListener('mouseleave', () => {
      heroOrbs.forEach((orb) => (orb.style.transform = ''));
    });
  }

  /* ---------- Card tilt + spotlight ---------- */
  if (hasHover) {
    document.querySelectorAll('.card-tilt').forEach((card) => {
      const maxTilt = 6;
      card.addEventListener('mousemove', (e) => {
        if (!animationsEnabled) return;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const px = x / rect.width;
        const py = y / rect.height;
        const rotateY = (px - 0.5) * maxTilt * 2;
        const rotateX = (0.5 - py) * maxTilt * 2;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------- Tech stack filter ---------- */
  const stackTabs = document.querySelectorAll('.stack-tab');
  const chips = document.querySelectorAll('#stackGrid .chip');
  stackTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      stackTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const filter = tab.dataset.filter;
      chips.forEach((chip) => {
        const cats = (chip.dataset.cat || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        chip.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ---------- Smooth-scroll offset for fixed nav ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

});

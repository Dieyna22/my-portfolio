// ===================== TRANSLATIONS =====================
const TRANSLATIONS = {
  fr: {
    accueil: "Accueil",
    competences: "Compétences",
    realisations: "Réalisations",
    contact: "Contact",
    greeting: "Bonjour, je suis",
    me: "Dieynaba SENE",
    see_projects: "Voir mes projets",
    contact_me: "Me contacter",
    projects: "Projets",
    experience: "Ans d'expérience",
    satisfaction: "Satisfaction",
    main_tech: "Technologies Principales",
    other_skills: "Autres Compétences",
    skills_subtitle: "Technologies, frameworks et outils que je maîtrise",
    portfolio_subtitle: "Découvrez mes projets récents et réalisations professionnelles",
    contact_subtitle: "Discutons de votre prochain projet ou opportunité de collaboration",
    all_projects: "Tous",
    design: "Design",
    web_projects: "Web",
    mobile_projects: "Mobile",
    fullstack_projects: "Full Stack",
    total_projects: "Projets",
    years_experience: "Années d'expérience",
    technologies: "Technologies",
    client_satisfaction: "Satisfaction client",
    contact_email: "Email",
    send_email: "Envoyer un email",
    contact_phone: "Téléphone",
    call_me: "M'appeler",
    contact_location: "Localisation",
    contact_linkedin: "LinkedIn",
    view_profile: "Voir le profil",
    available_now: "Disponible pour de nouvelles opportunités",
    footer_title: "Développeuse FrontEnd & Mobile",
    copyright: "© 2025 Dieynaba SENE. Tous droits réservés.",
    location: "Dakar, Sénégal",
    west_africa: "Afrique de l'Ouest",
    professional_profile: "Profil professionnel",
    made_with: "Fait avec",
    and: "et",
    choose_language: "Choisir la langue",
    choose_theme: "Choisir le thème",
    theme: "Thème",
    light_mode: "Mode clair",
    dark_mode: "Mode sombre",
    skip_to_content: "Aller au contenu",
    toggle_theme: "Changer de thème",
    open_menu: "Ouvrir le menu",
    close_menu: "Fermer le menu",
    about: "Je crée des expériences web et mobiles modernes avec Angular, React Native et JavaScript. Passionnée par l'innovation et l'excellence technique.",
    expert: "Expert",
    intermediate: "Intermédiaire",
    advanced: "Avancé"
  },
  en: {
    accueil: "Home",
    competences: "Skills",
    realisations: "Projects",
    contact: "Contact",
    greeting: "Hello, I'm",
    me: "Dieynaba SENE",
    see_projects: "See my projects",
    contact_me: "Contact me",
    projects: "Projects",
    experience: "Years experience",
    satisfaction: "Satisfaction",
    main_tech: "Main Technologies",
    other_skills: "Other Skills",
    skills_subtitle: "Technologies, frameworks and tools I master",
    portfolio_subtitle: "Discover my recent projects and professional work",
    contact_subtitle: "Let's talk about your next project or collaboration opportunity",
    all_projects: "All",
    design: "Design",
    web_projects: "Web",
    mobile_projects: "Mobile",
    fullstack_projects: "Full Stack",
    total_projects: "Projects",
    years_experience: "Years of experience",
    technologies: "Technologies",
    client_satisfaction: "Client satisfaction",
    contact_email: "Email",
    send_email: "Send email",
    contact_phone: "Phone",
    call_me: "Call me",
    contact_location: "Location",
    contact_linkedin: "LinkedIn",
    view_profile: "View profile",
    available_now: "Available for new opportunities",
    footer_title: "FrontEnd & Mobile Developer",
    copyright: "© 2025 Dieynaba SENE. All rights reserved.",
    location: "Dakar, Senegal",
    west_africa: "West Africa",
    professional_profile: "Professional profile",
    made_with: "Made with",
    and: "and",
    choose_language: "Choose language",
    choose_theme: "Choose theme",
    theme: "Theme",
    light_mode: "Light mode",
    dark_mode: "Dark mode",
    skip_to_content: "Skip to content",
    toggle_theme: "Toggle theme",
    open_menu: "Open menu",
    close_menu: "Close menu",
    about: "I build modern web and mobile experiences with Angular, React Native and JavaScript. Passionate about innovation and technical excellence.",
    expert: "Expert",
    intermediate: "Intermediate",
    advanced: "Advanced"
  }
};

// ===================== PROJECTS DATA =====================
const PROJECTS = [
  {
    id: 'sites-vitrines',
    category: 'design',
    title: { fr: 'Sites vitrines', en: 'Showcase websites' },
    badge: 'Figma',
    color: 'rose',
    icon: 'fas fa-store',
    gradient: 'from-rose-400 to-amber-500',
    link: 'https://www.figma.com/design/sSrCQc7SCRG9HIKJe1rIXT/mes-designs?node-id=0-1',
    linkIcon: 'fab fa-figma',
    linkLabel: { fr: 'Voir le design', en: 'View design' },
    description: {
      fr: "Maquettes UI/UX de sites vitrines pour des marques et entreprises, pensées pour mettre en valeur leurs produits et services.",
      en: "UI/UX mockups of showcase websites for brands and businesses, designed to highlight their products and services."
    },
    date: { fr: '2025 · Personnel', en: '2025 · Personal' },
    tags: [
      'UI/UX',
      'Figma',
      { fr: 'Site vitrine', en: 'Showcase' },
      'Branding'
    ]
  },
  {
    id: 'kaay-entreprendre-design',
    category: 'design',
    title: 'Kaay Entreprendre',
    badge: 'Figma',
    color: 'amber',
    icon: 'fab fa-figma',
    image: 'assets/img/projects/entreprendre.png',
    gradient: 'from-amber-500 to-orange-500',
    link: 'https://www.figma.com/file/aqwX3ZK45sTgmdhbwwBl9k/KaayEntreprendre?type=design&mode=design',
    linkIcon: 'fab fa-figma',
    linkLabel: { fr: 'Voir le design', en: 'View design' },
    description: {
      fr: "Design de la plateforme Kaay Entreprendre dédiée à l'accompagnement des entrepreneurs.",
      en: "Design of the Kaay Entreprendre platform, dedicated to supporting entrepreneurs."
    },
    date: { fr: '2023 · Simplon', en: '2023 · Simplon' },
    tags: [
      'UI/UX',
      'Figma',
      { fr: 'Entrepreneuriat', en: 'Entrepreneurship' }
    ]
  },
  {
    id: 'andandoo-design',
    category: 'design',
    title: 'Covoiturage àndandoo',
    badge: 'Figma',
    color: 'green',
    icon: 'fab fa-figma',
    image: 'assets/img/projects/covoiturage.png',
    gradient: 'from-green-500 to-emerald-500',
    link: 'https://www.figma.com/file/G2iFARqaDsliki5QHNerEG/Application-de-covoiturage%3A-%C3%A0ndandoo?type=design&node-id=42-22934&mode=design',
    linkIcon: 'fab fa-figma',
    linkLabel: { fr: 'Voir le design', en: 'View design' },
    description: {
      fr: "Maquette de l'application de covoiturage àndandoo : recherche de trajets, réservation et profil.",
      en: "Mockup of the àndandoo carpooling app: ride search, booking and profile."
    },
    date: { fr: '2024 · Simplon', en: '2024 · Simplon' },
    tags: [
      'UI/UX',
      'Figma',
      { fr: 'App Mobile', en: 'Mobile App' },
      { fr: 'Covoiturage', en: 'Carpooling' }
    ]
  },
  {
    id: 'linguere-drive',
    category: 'mobile fullstack',
    title: 'Linguère Drive',
    badge: 'React Native',
    color: 'pink',
    icon: 'fas fa-car-side',
    logo: 'assets/img/projects/linguere-drive.png',
    gradient: 'from-pink-500 to-rose-500',
    link: 'https://lingueredrive.netlify.app/',
    linkIcon: 'fas fa-external-link-alt',
    linkLabel: { fr: 'Site web', en: 'Website' },
    extraLinks: [
      {
        link: 'https://lingueredrive.expo.app/pwa/install',
        linkIcon: 'fas fa-download',
        linkLabel: { fr: "Installer l'app", en: 'Install the app' }
      }
    ],
    description: {
      fr: "Application de covoiturage 100% féminin au Sénégal : identité vérifiée, réservation de trajets, messagerie sécurisée et bouton SOS. Disponible en PWA.",
      en: "Women-only carpooling app in Senegal: verified identity, ride booking, secure messaging and an SOS button. Available as a PWA."
    },
    date: { fr: '2026 · Personnel', en: '2026 · Personal' },
    tags: [
      'React Native',
      'Expo',
      'Laravel',
      'PWA',
      { fr: 'Covoiturage', en: 'Carpooling' }
    ]
  },
  {
    id: 'futur-choisis',
    category: 'mobile',
    title: 'Futur Choisis Mobile',
    badge: 'React Native',
    color: 'green',
    icon: 'fas fa-mobile-alt',
    gradient: 'from-green-500 to-emerald-500',
    link: 'https://futurschoisis.net/',
    linkIcon: 'fas fa-external-link-alt',
    linkLabel: { fr: 'Site web', en: 'Website' },
    description: {
      fr: "Application mobile pour apprenants type Coursera. Plateforme éducative avec cours, certifications et suivi de progression.",
      en: "Coursera-like mobile learning app. Educational platform with courses, certifications and progress tracking."
    },
    date: { fr: 'En cours · Bureau', en: 'In progress · Work' },
    tags: [
      { fr: 'App Mobile', en: 'Mobile App' },
      'React Native',
      { fr: 'Éducation', en: 'Education' },
      'E-learning'
    ]
  },
  {
    id: 'portpass',
    category: 'mobile',
    title: 'PortPass',
    badge: 'Govathon 2025',
    color: 'blue',
    icon: 'fas fa-ship',
    gradient: 'from-blue-600 to-indigo-600',
    link: null,
    linkIcon: 'fas fa-mobile-alt',
    linkLabel: { fr: 'Application mobile', en: 'Mobile app' },
    description: {
      fr: "Digitalisation des demandes de cartes d'accès portuaires. Application mobile pour simplifier les processus administratifs.",
      en: "Digitization of port access card requests. Mobile app to streamline administrative processes."
    },
    date: { fr: '2025 · Govathon', en: '2025 · Govathon' },
    tags: [
      'React Native',
      { fr: 'Administration', en: 'Admin' },
      'Mobile First',
      { fr: 'Gouvernement', en: 'Government' }
    ]
  },
  {
    id: 'vivre-senegal',
    category: 'fullstack',
    title: 'Vivre au Sénégal',
    badge: 'Full Stack',
    color: 'amber',
    icon: 'fas fa-globe-africa',
    gradient: 'from-amber-500 to-orange-500',
    link: 'https://vivreausn.com/',
    linkIcon: 'fas fa-external-link-alt',
    linkLabel: { fr: 'Visiter le site', en: 'Visit site' },
    description: {
      fr: "Plateforme de promotion et de réservation touristique au Sénégal. Hôtels, restaurants, activités.",
      en: "Senegalese tourism promotion and booking platform. Hotels, restaurants, activities."
    },
    date: { fr: '2025 · Bureau', en: '2025 · Work' },
    tags: [
      { fr: 'Tourisme', en: 'Tourism' },
      { fr: 'Réservation', en: 'Booking' },
      'Full Stack',
      'Web'
    ]
  },
  {
    id: 'kicos-web',
    category: 'fullstack',
    title: 'Kicos Web',
    badge: 'Angular',
    color: 'blue',
    icon: 'fas fa-cogs',
    gradient: 'from-blue-500 to-cyan-500',
    link: 'https://kicosweb-latest.onrender.com/',
    linkIcon: 'fas fa-external-link-alt',
    linkLabel: { fr: 'Visiter le site', en: 'Visit site' },
    description: {
      fr: "Interface d'administration pour application mobile. Développement frontend Angular, intégration API.",
      en: "Admin dashboard for a mobile app. Angular frontend development with API integration."
    },
    date: { fr: '2024–2025 · Personnel', en: '2024–2025 · Personal' },
    tags: [
      { fr: 'Admin Panel', en: 'Admin Panel' },
      'Angular',
      'API',
      'Dashboard'
    ]
  },
  {
    id: 'gestion-notes',
    category: 'web',
    title: { fr: 'Gestion de Notes', en: 'Grade Management' },
    badge: 'Angular',
    color: 'purple',
    icon: 'fas fa-clipboard-check',
    gradient: 'from-purple-500 to-pink-500',
    link: 'https://gestionnote-4dc4c.web.app',
    linkIcon: 'fas fa-external-link-alt',
    linkLabel: { fr: 'Visiter le site', en: 'Visit site' },
    description: {
      fr: "Application Angular avec LocalStorage pour la gestion des notes académiques et des étudiants.",
      en: "Angular app with LocalStorage for managing academic grades and students."
    },
    date: { fr: '2023 · Simplon', en: '2023 · Simplon' },
    tags: [
      'Angular',
      'LocalStorage',
      { fr: 'Éducation', en: 'Education' },
      'SPA'
    ]
  },
  {
    id: 'daaray-tech',
    category: 'web',
    title: 'Daaray Technologie',
    badge: 'HTML/CSS/JS',
    color: 'indigo',
    icon: 'fas fa-laptop-code',
    gradient: 'from-indigo-500 to-purple-500',
    link: 'https://darraytech.netlify.app/',
    linkIcon: 'fas fa-external-link-alt',
    linkLabel: { fr: 'Visiter le site', en: 'Visit site' },
    description: {
      fr: "Site web responsive et moderne pour une entreprise de technologie et services IT.",
      en: "Modern responsive website for a technology and IT services company."
    },
    date: { fr: '2023 · Simplon', en: '2023 · Simplon' },
    tags: [
      'Responsive',
      { fr: 'Design moderne', en: 'Modern design' },
      'JavaScript',
      'Corporate'
    ]
  }
];

// ===================== UTILITIES =====================
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => root.querySelectorAll(sel);
const t = (key, lang) => TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.fr[key] ?? key;
const tv = (val, lang) => (val && typeof val === 'object') ? (val[lang] ?? val.fr) : val;
const escapeHtml = (str) => String(str).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));
const debounce = (fn, ms) => {
  let id;
  return (...args) => {
    clearTimeout(id);
    id = setTimeout(() => fn(...args), ms);
  };
};

// ===================== STORAGE =====================
const Storage = {
  save(key, value) {
    try { localStorage.setItem(`portfolio_${key}`, value); } catch (_) {}
  },
  get(key, fallback) {
    try { return localStorage.getItem(`portfolio_${key}`) ?? fallback; }
    catch (_) { return fallback; }
  }
};

// ===================== THEME MANAGER =====================
class ThemeManager {
  constructor(getLanguage) {
    this.getLanguage = getLanguage;
    const stored = Storage.get('theme', null);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.theme = stored ?? (prefersDark ? 'dark' : 'light');
    this.apply();
    this.bindEvents();

    // React to system theme changes only if user has not chosen explicitly
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!Storage.get('theme', null)) {
        this.theme = e.matches ? 'dark' : 'light';
        this.apply(false);
      }
    });
  }

  apply(persist = true) {
    const lang = this.getLanguage();
    const isDark = this.theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);

    const icon = $('#theme-icon');
    const mobileIcon = $('#mobile-theme-icon');
    const mobileText = $('#mobile-theme-text');

    if (icon) icon.className = isDark ? 'fas fa-sun text-primary-600 text-sm' : 'fas fa-moon text-primary-600 text-sm';
    if (mobileIcon) mobileIcon.className = isDark ? 'fas fa-sun text-primary-600' : 'fas fa-moon text-primary-600';
    if (mobileText) mobileText.textContent = isDark ? t('dark_mode', lang) : t('light_mode', lang);

    if (persist) Storage.save('theme', this.theme);
  }

  toggle() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    this.apply();
  }

  bindEvents() {
    $('#theme-toggle')?.addEventListener('click', () => this.toggle());
    $('#mobile-theme-toggle')?.addEventListener('click', () => this.toggle());
  }
}

// ===================== LANGUAGE MANAGER =====================
class LanguageManager {
  constructor(onChange) {
    this.onChange = onChange;
    this.language = Storage.get('language', 'fr');
    this.apply();
    this.bindEvents();
  }

  apply() {
    document.documentElement.lang = this.language;
    const desktop = $('#language-selector');
    const mobile = $('#mobile-language-selector');
    if (desktop) desktop.value = this.language;
    if (mobile) mobile.value = this.language;

    $$('[data-translate]').forEach((el) => {
      const key = el.getAttribute('data-translate');
      const value = t(key, this.language);
      if (value != null) el.textContent = value;
    });

    $$('[data-translate-aria]').forEach((el) => {
      const key = el.getAttribute('data-translate-aria');
      el.setAttribute('aria-label', t(key, this.language));
    });

    Storage.save('language', this.language);
    this.onChange?.(this.language);
  }

  set(lang) {
    this.language = lang;
    this.apply();
  }

  bindEvents() {
    $('#language-selector')?.addEventListener('change', (e) => this.set(e.target.value));
    $('#mobile-language-selector')?.addEventListener('change', (e) => this.set(e.target.value));
  }
}

// ===================== MOBILE MENU =====================
class MobileMenu {
  constructor() {
    this.isOpen = false;
    this.bindEvents();
  }

  bindEvents() {
    const toggle = $('#mobile-menu-toggle');
    const menu = $('#mobile-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      this.isOpen ? this.close() : this.open();
    });

    $$('a', menu).forEach((link) => link.addEventListener('click', () => this.close()));

    document.addEventListener('click', (e) => {
      if (this.isOpen && !menu.contains(e.target) && !toggle.contains(e.target)) {
        this.close();
      }
    });

    menu.addEventListener('click', (e) => e.stopPropagation());
  }

  open() {
    $('#mobile-menu')?.classList.remove('hidden');
    const icon = $('#mobile-menu-icon');
    if (icon) icon.className = 'fas fa-times text-lg';
    document.body.style.overflow = 'hidden';
    this.isOpen = true;
  }

  close() {
    $('#mobile-menu')?.classList.add('hidden');
    const icon = $('#mobile-menu-icon');
    if (icon) icon.className = 'fas fa-bars text-lg';
    document.body.style.overflow = '';
    this.isOpen = false;
  }
}

// ===================== PROJECT RENDERER =====================
class ProjectRenderer {
  constructor(grid) {
    this.grid = grid;
  }

  renderCard(p, lang) {
    const title = escapeHtml(tv(p.title, lang));
    const desc = escapeHtml(tv(p.description, lang));
    const date = escapeHtml(tv(p.date, lang));
    const badge = escapeHtml(tv(p.badge, lang));
    const c = p.color;

    const tagsHtml = p.tags.map((tag) =>
      `<span class="px-2 py-0.5 bg-tertiary text-xs rounded">${escapeHtml(tv(tag, lang))}</span>`
    ).join('');

    const renderLink = ({ link, linkIcon, linkLabel }) => {
      const label = escapeHtml(tv(linkLabel, lang));
      return link
        ? `<a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer"
             class="px-3 py-1.5 bg-white text-${c}-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-xs sm:text-sm inline-flex items-center">
             <i class="${linkIcon} mr-1.5" aria-hidden="true"></i>
             <span>${label}</span>
           </a>`
        : `<span class="px-3 py-1.5 bg-white/60 text-${c}-600 font-semibold rounded-lg text-xs sm:text-sm inline-flex items-center">
             <i class="${linkIcon} mr-1.5" aria-hidden="true"></i>
             <span>${label}</span>
           </span>`;
    };
    const links = [p, ...(p.extraLinks || [])].map(renderLink).join('');

    return `
      <article class="portfolio-item ${p.category} project-card group" data-id="${escapeHtml(p.id)}">
        <div class="card overflow-hidden h-full card-hover">
          <div class="relative h-40 sm:h-48 overflow-hidden">
            ${p.image
              ? `<img src="${escapeHtml(p.image)}" alt="${title}" loading="lazy" width="800" height="600"
                   class="h-full w-full object-cover">`
              : `<div class="h-full bg-gradient-to-br ${p.gradient} flex items-center justify-center">
                   ${p.logo
                     ? `<img src="${escapeHtml(p.logo)}" alt="" loading="lazy" width="256" height="256"
                          class="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl shadow-lg">`
                     : `<i class="${p.icon} text-4xl sm:text-6xl text-white" aria-hidden="true"></i>`}
                 </div>`}
            <div class="project-overlay">
              <div class="w-full">
                <span class="px-3 py-1 bg-${c}-100 text-${c}-800 text-xs font-semibold rounded-full mb-2 inline-block">
                  ${badge}
                </span>
                <div class="mt-2 flex flex-wrap gap-2">${links}</div>
              </div>
            </div>
          </div>
          <div class="p-4 sm:p-6">
            <div class="flex items-center justify-between mb-2 sm:mb-3 gap-2">
              <h3 class="text-lg sm:text-xl font-bold">${title}</h3>
              <span class="px-2 py-0.5 sm:px-3 sm:py-1 bg-${c}-100 dark:bg-${c}-900/30 text-${c}-800 dark:text-${c}-300 text-xs font-semibold rounded-full whitespace-nowrap">
                ${badge}
              </span>
            </div>
            <p class="text-secondary text-xs sm:text-sm mb-3 sm:mb-4">${desc}</p>
            <div class="flex items-center text-secondary text-xs sm:text-sm mb-3">
              <i class="fas fa-calendar-alt mr-1.5" aria-hidden="true"></i>
              <span>${date}</span>
            </div>
            <div class="flex flex-wrap gap-1 sm:gap-2">${tagsHtml}</div>
          </div>
        </div>
      </article>
    `;
  }

  render(lang) {
    if (!this.grid) return;
    this.grid.innerHTML = PROJECTS.map((p) => this.renderCard(p, lang)).join('');
  }
}

// ===================== PORTFOLIO FILTER =====================
class PortfolioFilter {
  constructor() {
    this.current = 'all';
    this.bindEvents();
  }

  bindEvents() {
    $$('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.activate(btn.getAttribute('data-filter')));
    });
  }

  activate(filter) {
    this.current = filter;

    $$('.filter-btn').forEach((btn) => {
      const isActive = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('active', isActive);
      btn.classList.toggle('gradient-primary', isActive);
      btn.classList.toggle('text-white', isActive);
      btn.classList.toggle('text-secondary', !isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    $$('.portfolio-item').forEach((el) => {
      const match = filter === 'all' || el.classList.contains(filter);
      el.classList.toggle('is-hidden', !match);
    });
  }

  reapply() {
    this.activate(this.current);
  }
}

// ===================== SMOOTH NAVIGATION =====================
class SmoothNavigation {
  constructor() {
    $$('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#' || targetId.length < 2) return;
        const target = document.querySelector(targetId);
        if (!target) return;
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
      });
    });
  }
}

// ===================== SCROLL ANIMATIONS =====================
class ScrollAnimations {
  constructor() {
    this.animateOnScroll();
    this.animateSkillBars();
  }

  animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    $$('.reveal, .portfolio-item, section .card').forEach((el) => observer.observe(el));
  }

  animateSkillBars() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const width = entry.target.dataset.width || entry.target.style.width;
        entry.target.style.width = '0%';
        requestAnimationFrame(() => {
          entry.target.style.width = width;
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    $$('.skill-progress').forEach((bar) => {
      bar.dataset.width = bar.style.width;
      observer.observe(bar);
    });
  }
}

// ===================== APP =====================
class PortfolioApp {
  init() {
    const grid = $('#portfolio-grid');
    this.renderer = new ProjectRenderer(grid);
    this.filter = new PortfolioFilter();

    this.language = new LanguageManager((lang) => {
      this.renderer.render(lang);
      this.filter.reapply();
      // re-observe new cards for scroll animations
      if (this.animations) this.animations.animateOnScroll();
    });

    this.theme = new ThemeManager(() => this.language.language);
    this.menu = new MobileMenu();
    this.navigation = new SmoothNavigation();

    // Initial project render (language already applied by LanguageManager constructor,
    // but renderer was not yet created at that point)
    this.renderer.render(this.language.language);
    this.filter.activate('all');

    // Project counters follow the PROJECTS list
    $$('[data-project-count]').forEach((el) => {
      el.textContent = `${PROJECTS.length}${el.dataset.suffix || ''}`;
    });

    this.animations = new ScrollAnimations();

    const onResize = debounce(() => {
      const mobileMenu = $('#mobile-menu');
      if (window.innerWidth >= 768 && mobileMenu && !mobileMenu.classList.contains('hidden')) {
        this.menu.close();
      }
    }, 150);
    window.addEventListener('resize', onResize);
  }
}

document.addEventListener('DOMContentLoaded', () => new PortfolioApp().init());

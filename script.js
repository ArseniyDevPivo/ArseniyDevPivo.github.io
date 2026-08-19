const translations = {
  ru: {
    available: 'Открыт к проектам',
    eyebrow: 'Разработка · QA · Vibe coding',
    heroLineOne: 'Цифровые продукты',
    heroLineTwo: 'с ясной логикой.',
    heroDescription: 'Создаю Telegram-ботов, веб-приложения и сайты. Вникаю в задачу, собираю рабочее решение и проверяю его до передачи.',
    telegramButton: 'Написать в Telegram',
    viewServices: 'Смотреть услуги',
    basedIn: 'Разработка из России',
    aboutLabel: 'Обо мне',
    aboutTitle: 'Начинаю с понимания задачи, заканчиваю понятным результатом.',
    aboutText: 'Обладаю базовыми навыками разработки программного обеспечения и QA-тестирования. Активно развиваюсь в направлении vibe coding — использую современные инструменты, чтобы быстрее превращать идеи в рабочие продукты.',
    servicesLabel: 'Услуги',
    servicesTitle: 'Что я делаю',
    serviceOneTitle: 'Telegram-боты',
    serviceOneText: 'Автоматизация коммуникации, заявок и повторяющихся процессов.',
    serviceTwoTitle: 'Веб-приложения',
    serviceTwoText: 'Интерфейсы и инструменты под конкретные задачи бизнеса или команды.',
    serviceThreeTitle: 'Сайты',
    serviceThreeText: 'Строгие и понятные страницы, которые помогают рассказать о продукте.',
    serviceFourTitle: 'QA-тестирование',
    serviceFourText: 'Проверка сценариев, интерфейса, адаптивности и критичных пользовательских путей.',
    contactLabel: 'Контакты',
    contactEyebrow: 'Есть задача?',
    contactTitle: 'Давайте обсудим,<br><em>что можно сделать.</em>',
    messageMe: 'Написать&nbsp; ↗',
    footerText: 'Разработка цифровых решений'
  },
  en: {
    available: 'Available for projects',
    eyebrow: 'Development · QA · Vibe coding',
    heroLineOne: 'Digital products',
    heroLineTwo: 'with clear logic.',
    heroDescription: 'I build Telegram bots, web applications and websites. I understand the task, shape a working solution and test it before delivery.',
    telegramButton: 'Message on Telegram',
    viewServices: 'View services',
    basedIn: 'Building from Russia',
    aboutLabel: 'About me',
    aboutTitle: 'I start by understanding the task and finish with a result that makes sense.',
    aboutText: 'I have a foundation in software development and QA testing. I am actively growing in vibe coding, using modern tools to turn ideas into working products faster.',
    servicesLabel: 'Services',
    servicesTitle: 'What I do',
    serviceOneTitle: 'Telegram bots',
    serviceOneText: 'Automation for communication, requests and repetitive processes.',
    serviceTwoTitle: 'Web applications',
    serviceTwoText: 'Interfaces and tools built around a business or team\'s specific needs.',
    serviceThreeTitle: 'Websites',
    serviceThreeText: 'Focused, clear pages that help communicate what a product is about.',
    serviceFourTitle: 'QA testing',
    serviceFourText: 'Testing scenarios, interfaces, responsiveness and critical user journeys.',
    contactLabel: 'Contacts',
    contactEyebrow: 'Have a project?',
    contactTitle: 'Let\'s discuss<br><em>what we can build.</em>',
    messageMe: 'Message me&nbsp; ↗',
    footerText: 'Digital product development'
  }
};

const languageButtons = document.querySelectorAll('[data-lang]');
const translatableElements = document.querySelectorAll('[data-i18n]');

function setLanguage(language) {
  translatableElements.forEach((element) => {
    const value = translations[language][element.dataset.i18n];
    if (value) element.innerHTML = value;
  });

  languageButtons.forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle('is-active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });

  document.documentElement.lang = language;
  document.title = language === 'ru'
    ? 'Арсений Пивоваров — разработка цифровых продуктов'
    : 'Arseniy Pivovarov — digital product development';
  localStorage.setItem('site-language', language);
}

languageButtons.forEach((button) => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => target.focus({ preventScroll: true }), 500);
  });
});

const savedLanguage = localStorage.getItem('site-language');
if (savedLanguage && translations[savedLanguage]) setLanguage(savedLanguage);

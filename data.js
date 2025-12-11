// ---------- TRANSLATIONS ----------
const translations = {
  ru: {
    "brand.title": "Rendera",
    "brand.subtitle": "Креативный видеомонтаж",
    "nav.services": "Услуги",
    "nav.portfolio": "Портфолио",
    "nav.contacts": "Контакты",
    "hero.subtitle": "Видео монтаж / Дизайн / ИИ",
    "hero.title": "Монтаж видео / Дизайн для ваших проектов!",
    "hero.description": "Для развития ваших проектов и бизнеса — монтаж рилс, коммерческих видео, моушн-дизайн, креативы и AI-контент.",
    "hero.or_direct": "Или напиши напрямую:",
    "hero.telegram": "@rendera_prod",
    "hero.visual_desc": "Видео & Моушн",
    "form.contact_placeholder": "Ваш телефон или Telegram",
    "form.name_placeholder": "Имя (опционально)",
    "form.submit": "Оставить заявку",
    "intro.title": "Получить результат возможно уже сегодня!",
    "intro.description": "Мы более 5 лет на рынке, помогаем успешно продвигать бизнес!",
    "skills.1": "МЫ",
    "skills.2": "ПРОФЕССИОНАЛЫ",
    "skills.3": "ВЕДУЩИЕ",
    "skills.4": "К РЕЗУЛЬТАТУ",
    "services.title": "Услуги",
    "services.video.title": "Видео монтаж",
    "services.video.description": "Рилс · Коммерческие видео · Моушен-дизайн · Горизонтальные и вертикальные видео",
    "services.design.title": "Дизайн",
    "services.design.description": "Баннеры · Реклама · Упаковка · Иллюстрации · Лендинги · Кейсы брендинга",
    "services.ai.title": "ИИ контент",
    "services.ai.description": "Генерация видео, озвучка, анимация и рекламные креативы с AI-поддержкой",
    "services.portfolio_btn": "Перейти в портфолио",
    "services.details_btn": "Подробнее →",
    "portfolio.video_horizontal": "Видео монтаж — Горизонтальные",
    "portfolio.video_vertical": "Видео монтаж — Вертикальные",
    "portfolio.design_cases": "Дизайн — Кейсы",
    "portfolio.case1_title": "Кейс: Рекламная кампания",
    "portfolio.case1_description": "Описание кейса — задача, решение, результат.",
    "portfolio.case2_title": "Кейс: Брендинг и лендинг",
    "portfolio.case2_description": "Краткое описание и результат.",
    "portfolio.moodboard": "Мудборд",
    "portfolio.ai_content": "ИИ-контент",
    "footer.contacts": "Контакты",
    "footer.phone": "Тел: +7 747 517 2132",
    "footer.email": "Почта: nastkmurk@gmail.com",
    "footer.telegram": "Telegram:",
    "footer.telegram_link": "@rendera_prod",
    "footer.tagline": "Работаю над результатом"
  },
  en: {
    "brand.title": "Rendera",
    "brand.subtitle": "Creative Video Editing",
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.contacts": "Contacts",
    "hero.subtitle": "Video Editing / Design / AI",
    "hero.title": "Video Editing / Design for Your Projects!",
    "hero.description": "For the development of your projects and business — reel editing, commercial videos, motion design, creatives, and AI content.",
    "hero.or_direct": "Or write directly:",
    "hero.telegram": "@rendera_prod",
    "hero.visual_desc": "Video & Motion",
    "form.contact_placeholder": "Your phone or Telegram",
    "form.name_placeholder": "Name (optional)",
    "form.submit": "Submit Request",
    "intro.title": "Get results possible today!",
    "intro.description": "We have been on the market for over 5 years, helping to successfully promote business!",
    "skills.1": "WE",
    "skills.2": "PROFESSIONALS",
    "skills.3": "LEADING",
    "skills.4": "TO RESULTS",
    "services.title": "Services",
    "services.video.title": "Video Editing",
    "services.video.description": "Reels · Commercial videos · Motion design · Horizontal and vertical videos",
    "services.design.title": "Design",
    "services.design.description": "Banners · Advertising · Packaging · Illustrations · Landing pages · Branding cases",
    "services.ai.title": "AI Content",
    "services.ai.description": "Video generation, voiceover, animation, and advertising creatives with AI support",
    "services.portfolio_btn": "Go to Portfolio",
    "services.details_btn": "Details →",
    "portfolio.video_horizontal": "Video Editing — Horizontal",
    "portfolio.video_vertical": "Video Editing — Vertical",
    "portfolio.design_cases": "Design — Cases",
    "portfolio.case1_title": "Case: Advertising Campaign",
    "portfolio.case1_description": "Case description — task, solution, result.",
    "portfolio.case2_title": "Case: Branding and Landing",
    "portfolio.case2_description": "Brief description and result.",
    "portfolio.moodboard": "Moodboard",
    "portfolio.ai_content": "AI Content",
    "footer.contacts": "Contacts",
    "footer.phone": "Phone: +7 747 517 2132",
    "footer.email": "Email: nastkmurk@gmail.com",
    "footer.telegram": "Telegram:",
    "footer.telegram_link": "@rendera_prod",
    "footer.tagline": "Working on results"
  }
};

// ---------- LANGUAGE SWITCH ----------
let currentLang = 'ru';
const langButtons = document.querySelectorAll('.lang-btn');

function switchLanguage(lang) {
  currentLang = lang;
  
  // Update active button
  langButtons.forEach(btn => {
    if (btn.dataset.lang === lang) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
  
  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    if (translations[lang][key]) {
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.setAttribute('placeholder', translations[lang][key]);
      } else {
        element.textContent = translations[lang][key];
      }
    }
  });
  
  // Save language preference
  localStorage.setItem('preferredLang', lang);
}

// Language button click handlers
langButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    switchLanguage(btn.dataset.lang);
  });
});

// Load saved language preference
window.addEventListener('load', () => {
  const savedLang = localStorage.getItem('preferredLang') || 'ru';
  switchLanguage(savedLang);
});

// ---------- SPARKLES BACKGROUND ----------
function createSparkles() {
  const sparklesContainer = document.getElementById('sparkles');
  const sparkleCount = 30;
  
  for (let i = 0; i < sparkleCount; i++) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    
    // Create a star
    sparkle.innerHTML = '<div class="star"></div>';
    
    // Random size
    const size = Math.random() * 20 + 10;
    sparkle.style.fontSize = `${size}px`;
    
    // Random color
    const colors = [
      'rgba(255,102,178,0.8)',
      'rgba(255,255,255,0.6)',
      'rgba(255,215,0,0.6)',
      'rgba(135,206,250,0.6)'
    ];
    sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
    
    // Random position
    sparkle.style.left = `${Math.random() * 100}vw`;
    sparkle.style.top = `${Math.random() * 100}vh`;
    
    // Random animation
    const duration = Math.random() * 30 + 20;
    const delay = Math.random() * 10;
    sparkle.style.animationDuration = `${duration}s`;
    sparkle.style.animationDelay = `${delay}s`;
    
    sparklesContainer.appendChild(sparkle);
  }
}

// ---------- CARDS SLIDER ----------
const cards = document.getElementById('cards');
const prev = document.getElementById('prevBtn');
const next = document.getElementById('nextBtn');

// Проверяем, есть ли элементы на странице
if (cards && prev && next) {
  let offset = 0;
  const step = 340;

  function updateTransform() {
    const max = Math.max(0, cards.scrollWidth - cards.clientWidth);
    offset = Math.min(Math.max(0, offset), max);
    cards.style.transform = `translateX(-${offset}px)`;
  }

  prev.addEventListener('click', ()=> {
    offset = Math.max(offset - step, 0);
    updateTransform();
    prev.classList.add('animate');
    setTimeout(()=>prev.classList.remove('animate'), 450);
  });

  next.addEventListener('click', ()=> {
    offset = Math.min(offset + step, cards.scrollWidth - cards.clientWidth);
    updateTransform();
    next.classList.add('animate');
    setTimeout(()=>next.classList.remove('animate'), 450);
  });
}

// ---------- TELEGRAM FORM HANDLING ----------
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const submitText = document.getElementById('submitText');
const submitLoading = document.getElementById('submitLoading');
const notification = document.getElementById('notification');

if (form && submitBtn && submitText && submitLoading && notification) {
  // Telegram bot данные
  const telegramBotToken = '7826123048:AAGugPI5BsA8qyErpt2XBdjFFGpKmjrRvTM';
  const chatId = '1179735330';

  function showNotification(message, type = 'success') {
    notification.textContent = message;
    notification.className = 'notification';
    if (type === 'error') {
      notification.classList.add('error');
    }
    notification.style.display = 'block';
    
    // Авто-скрытие
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.4s forwards';
      setTimeout(() => {
        notification.style.display = 'none';
        notification.style.animation = '';
      }, 400);
    }, 5000);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const contactInput = document.getElementById('contactInput');
    const contact = contactInput.value.trim();
    const name = form.querySelector('[name="name"]').value.trim() || 'Не указано';
    
    if (!contact) {
      showNotification(currentLang === 'ru' ? '⚠️ Пожалуйста, введите телефон или Telegram' : '⚠️ Please enter phone or Telegram', 'error');
      contactInput.focus();
      return;
    }
    
    // Показываем загрузку
    submitText.style.display = 'none';
    submitLoading.style.display = 'inline-block';
    submitBtn.disabled = true;
    
    try {
      // Формируем сообщение для Telegram
      const currentTime = new Date().toLocaleString('ru-RU');
      const message = `🎬 *Новая заявка с сайта Rendera!*\n\n👤 *Имя:* ${name}\n📞 *Контакты:* ${contact}\n⏰ *Время:* ${currentTime}\n🌐 *Язык:* ${currentLang.toUpperCase()}`;
      
      // Отправляем запрос к API Telegram
      const url = `https://api.telegram.org/bot${telegramBotToken}/sendMessage`;
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: 'Markdown',
          disable_notification: false
        })
      });
      
      const data = await response.json();
      
      if (data.ok) {
        showNotification(currentLang === 'ru' ? '✅ Заявка отправлена! Я свяжусь с вами в ближайшее время.' : '✅ Request sent! I will contact you soon.');
        form.reset();
        
        // Добавляем анимацию успеха
        submitBtn.style.background = '#4CAF50';
        setTimeout(() => {
          submitBtn.style.background = '';
        }, 1000);
      } else {
        throw new Error('Telegram API error');
      }
      
    } catch (error) {
      console.error('Ошибка отправки:', error);
      
      // Запасной вариант: копируем данные в буфер обмена
      const textToCopy = currentLang === 'ru' 
        ? `Имя: ${name}\nКонтакты: ${contact}\nСообщение: Хочу заказать услугу`
        : `Name: ${name}\nContact: ${contact}\nMessage: I want to order a service`;
      
      try {
        await navigator.clipboard.writeText(textToCopy);
        showNotification(currentLang === 'ru' 
          ? '📋 Данные скопированы в буфер. Вставьте их в Telegram @rendera_prod'
          : '📋 Data copied to clipboard. Paste it in Telegram @rendera_prod');
        
        // Открываем Telegram
        setTimeout(() => {
          window.open('https://t.me/rendera_prod', '_blank');
        }, 1000);
      } catch (clipboardError) {
        showNotification(currentLang === 'ru'
          ? '⚠️ Ошибка отправки. Напишите напрямую в Telegram: @rendera_prod'
          : '⚠️ Sending error. Write directly in Telegram: @rendera_prod');
      }
    } finally {
      // Восстанавливаем кнопку
      submitText.style.display = 'inline';
      submitLoading.style.display = 'none';
      submitBtn.disabled = false;
    }
  });
}

// ---------- APPEAR ANIMATIONS ON SCROLL ----------
const appearEls = document.querySelectorAll('.fade-up');
if (appearEls.length > 0) {
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) {
        e.target.style.animationPlayState = 'running';
        obs.unobserve(e.target);
      }
    });
  }, {threshold: 0.1});
  appearEls.forEach(el=>obs.observe(el));
}

// smooth scroll anchors
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (e)=>{
    const href = a.getAttribute('href');
    if(href.length > 1){
      const target = document.querySelector(href);
      if(target){
        e.preventDefault();
        const top = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({top, behavior:'smooth'});
      }
    }
  });
});

// Create sparkles on load
window.addEventListener('load', () => {
  createSparkles();
});
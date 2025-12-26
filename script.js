const body = document.body;
const THEME_KEY = "dev_blog_theme";

function applyTheme(theme) {
  // #region agent log
  logDebug('script.js:applyTheme', 'Function entry', { theme: theme, currentClasses: body.className }, 'C');
  // #endregion
  
  if (theme === "light") {
    body.classList.remove("theme-dark");
    body.classList.add("theme-light");
    // #region agent log
    logDebug('script.js:applyTheme', 'Applied light theme', { 
      classesAfter: body.className,
      hasThemeLight: body.classList.contains('theme-light'),
      hasThemeDark: body.classList.contains('theme-dark')
    }, 'C');
    // #endregion
  } else {
    body.classList.remove("theme-light");
    body.classList.add("theme-dark");
    // #region agent log
    logDebug('script.js:applyTheme', 'Applied dark theme', { 
      classesAfter: body.className,
      hasThemeLight: body.classList.contains('theme-light'),
      hasThemeDark: body.classList.contains('theme-dark')
    }, 'C');
    // #endregion
  }
  
  // #region agent log
  logDebug('script.js:applyTheme', 'Function exit', { finalClasses: body.className }, 'C');
  // #endregion
}

function initThemeToggle() {
  // #region agent log
  logDebug('script.js:initThemeToggle', 'Function entry', {}, 'C');
  // #endregion
  
  const stored = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = stored || (prefersDark ? "dark" : "light");

  // #region agent log
  logDebug('script.js:initThemeToggle', 'Theme initialization', {
    stored: stored,
    prefersDark: prefersDark,
    initial: initial
  }, 'C');
  // #endregion

  applyTheme(initial);

  const toggle = document.getElementById("themeToggle");
  
  // #region agent log
  logDebug('script.js:initThemeToggle', 'Toggle button search', {
    found: !!toggle,
    toggleId: 'themeToggle'
  }, 'C');
  // #endregion
  
  if (!toggle) {
    // #region agent log
    logDebug('script.js:initThemeToggle', 'Toggle button not found - early return', {}, 'C');
    // #endregion
    return;
  }

  const icon = toggle.querySelector(".theme-toggle-icon");
  
  // #region agent log
  logDebug('script.js:initThemeToggle', 'Icon search', {
    found: !!icon,
    iconText: icon ? icon.textContent : null
  }, 'C');
  // #endregion
  
  if (icon) {
    icon.textContent = initial === "dark" ? "🌙" : "☀️";
  }

  toggle.addEventListener("click", () => {
    // #region agent log
    logDebug('script.js:initThemeToggle', 'Toggle button clicked', {
      bodyClassesBefore: body.className
    }, 'C');
    // #endregion
    
    const current = body.classList.contains("theme-light") ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    
    // #region agent log
    logDebug('script.js:initThemeToggle', 'Theme switch calculation', {
      current: current,
      next: next,
      hasThemeLight: body.classList.contains("theme-light"),
      hasThemeDark: body.classList.contains("theme-dark")
    }, 'C');
    // #endregion
    
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
    
    // #region agent log
    logDebug('script.js:initThemeToggle', 'Theme saved to localStorage', {
      savedTheme: next,
      localStorageValue: localStorage.getItem(THEME_KEY)
    }, 'C');
    // #endregion
    
    if (icon) {
      icon.textContent = next === "dark" ? "🌙" : "☀️";
      // #region agent log
      logDebug('script.js:initThemeToggle', 'Icon updated', {
        iconText: icon.textContent
      }, 'C');
      // #endregion
    }
    
    // #region agent log
    logDebug('script.js:initThemeToggle', 'After theme switch', {
      bodyClassesAfter: body.className,
      hasThemeLight: body.classList.contains("theme-light"),
      hasThemeDark: body.classList.contains("theme-dark")
    }, 'C');
    // #endregion
  });
  
  // #region agent log
  logDebug('script.js:initThemeToggle', 'Function exit', {}, 'C');
  // #endregion
}

// Обработка ошибок для отладки
window.addEventListener("error", (event) => {
  console.error("❌ JavaScript Error:", {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    error: event.error,
  });
});

window.addEventListener("unhandledrejection", (event) => {
  console.error("❌ Unhandled Promise Rejection:", event.reason);
});

// #region agent log
function logDebug(location, message, data, hypothesisId) {
  fetch('http://127.0.0.1:7242/ingest/30d393f3-0341-4936-ad98-b3df1b3bc95b', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      location: location,
      message: message,
      data: data,
      timestamp: Date.now(),
      sessionId: 'debug-session',
      runId: 'run1',
      hypothesisId: hypothesisId
    })
  }).catch(() => {});
}
// #endregion

function reorderHeroCodeElements() {
  // #region agent log
  logDebug('script.js:reorderHeroCodeElements', 'Function entry', {}, 'B');
  // #endregion
  
  const heroTitle = document.querySelector('h1.hero-title');
  if (!heroTitle) {
    // #region agent log
    logDebug('script.js:reorderHeroCodeElements', 'Hero title not found', {}, 'B');
    // #endregion
    return;
  }

  // #region agent log
  const initialChildren = Array.from(heroTitle.children).map((el, idx) => ({
    index: idx,
    className: el.className,
    textContent: el.textContent,
    isEmpty: el.textContent.trim() === ''
  }));
  logDebug('script.js:reorderHeroCodeElements', 'Initial DOM structure', { children: initialChildren }, 'B');
  // #endregion

  const children = Array.from(heroTitle.children);
  
  // Найти пустой span.hero-code (может быть на любой позиции)
  let emptySpan = children.find((el) => 
    el.classList.contains('hero-code') && 
    !el.classList.contains('hero-var') && 
    !el.classList.contains('hero-string') &&
    el.textContent.trim() === ''
  );

  // #region agent log
  logDebug('script.js:reorderHeroCodeElements', 'Empty span search (any position)', {
    found: !!emptySpan,
    emptySpanIndex: emptySpan ? children.indexOf(emptySpan) : -1,
    totalChildren: children.length
  }, 'B');
  // #endregion

  // Если пустой span не найден, но нужно переместить элемент с позиции 0 на позицию 5
  // Создадим пустой span и переместим его
  if (!emptySpan) {
    // Проверяем, есть ли элемент на позиции 0, который нужно переместить
    const firstElement = children[0];
    if (firstElement && firstElement.classList.contains('hero-code')) {
      // Создаем пустой span
      emptySpan = document.createElement('span');
      emptySpan.className = 'hero-code';
      
      // #region agent log
      logDebug('script.js:reorderHeroCodeElements', 'Created empty span', {
        className: emptySpan.className
      }, 'B');
      // #endregion
      
      // Вставляем его в начало
      heroTitle.insertBefore(emptySpan, firstElement);
      
      // #region agent log
      const afterInsert = Array.from(heroTitle.children).map((el, idx) => ({
        index: idx,
        className: el.className,
        textContent: el.textContent,
        isEmpty: el.textContent.trim() === ''
      }));
      logDebug('script.js:reorderHeroCodeElements', 'After creating empty span', { children: afterInsert }, 'B');
      // #endregion
    }
  }

  if (emptySpan) {
    // Переместить на позицию 5 (в конец, если элементов меньше 6)
    const currentIndex = Array.from(heroTitle.children).indexOf(emptySpan);
    const allChildren = Array.from(heroTitle.children);
    const targetIndex = Math.min(5, allChildren.length - 1);
    
    // #region agent log
    logDebug('script.js:reorderHeroCodeElements', 'Before move', {
      emptySpanIndex: currentIndex,
      targetIndex: targetIndex,
      totalChildren: allChildren.length
    }, 'B');
    // #endregion

    // Удалить из текущей позиции
    emptySpan.remove();
    
    // Вставить на новую позицию
    if (targetIndex >= allChildren.length - 1) {
      // Вставить в конец
      heroTitle.appendChild(emptySpan);
    } else {
      // Вставить перед элементом на позиции targetIndex (учитываем, что мы уже удалили элемент)
      const newChildren = Array.from(heroTitle.children);
      if (targetIndex < newChildren.length) {
        heroTitle.insertBefore(emptySpan, newChildren[targetIndex]);
      } else {
        heroTitle.appendChild(emptySpan);
      }
    }

    // #region agent log
    const finalChildren = Array.from(heroTitle.children).map((el, idx) => ({
      index: idx,
      className: el.className,
      textContent: el.textContent,
      isEmpty: el.textContent.trim() === ''
    }));
    logDebug('script.js:reorderHeroCodeElements', 'After move', { children: finalChildren }, 'B');
    // #endregion
  } else {
    // #region agent log
    logDebug('script.js:reorderHeroCodeElements', 'No empty span to move', {
      firstChild: children[0] ? {
        className: children[0].className,
        textContent: children[0].textContent
      } : null
    }, 'B');
    // #endregion
  }

  // #region agent log
  logDebug('script.js:reorderHeroCodeElements', 'Function exit', {}, 'B');
  // #endregion
}

// ===== Scroll Animations =====
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  document.querySelectorAll(".fade-in, .slide-in-left, .slide-in-right").forEach(el => {
    observer.observe(el);
  });
}

// ===== Progress Indicator =====
function initProgressIndicator() {
  const indicator = document.getElementById("progressIndicator");
  if (!indicator) return;

  function updateProgress() {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    indicator.style.width = Math.min(100, Math.max(0, scrolled)) + "%";
  }

  window.addEventListener("scroll", updateProgress);
  updateProgress();
}

// ===== Smooth Scroll =====
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const href = this.getAttribute("href");
      if (href === "#" || href === "") return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
}

// ===== Search Feature =====
let searchData = [];

function initSearch() {
  const searchButton = document.getElementById("searchButton");
  const searchModal = document.getElementById("searchModal");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const closeSearch = document.getElementById("closeSearch");

  if (!searchModal || !searchInput) return;

  // Load search data
  function loadSearchData() {
    fetch("data.json")
      .then(res => res.json())
      .then(data => {
        searchData = buildSearchIndex(data);
      })
      .catch(err => console.error("Error loading search data:", err));
  }
  
  loadSearchData();

  // Open search modal
  function openSearch() {
    if (searchModal) {
      searchModal.classList.add("active");
      if (searchInput) {
        setTimeout(() => searchInput.focus(), 100);
      }
    }
  }

  // Close search modal
  function closeSearchModal() {
    if (searchModal) {
      searchModal.classList.remove("active");
      if (searchInput) {
        searchInput.value = "";
        searchInput.blur();
      }
      if (searchResults) {
        searchResults.innerHTML = "";
      }
    }
  }

  // Search function
  function performSearch(query) {
    if (!query.trim()) {
      if (searchResults) searchResults.innerHTML = "";
      return;
    }

    const results = searchData.filter(item => 
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.text.toLowerCase().includes(query.toLowerCase())
    );

    if (searchResults) {
      if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item"><div class="search-result-title">Ничего не найдено</div></div>';
      } else {
        searchResults.innerHTML = results.map(item => `
          <div class="search-result-item" onclick="window.location.href='${item.url}'">
            <div class="search-result-title">${highlightText(item.title, query)}</div>
            <div class="search-result-text">${highlightText(item.text.substring(0, 100), query)}...</div>
          </div>
        `).join("");
      }
    }
  }

  function highlightText(text, query) {
    const regex = new RegExp(`(${query})`, "gi");
    return text.replace(regex, "<mark>$1</mark>");
  }

  function buildSearchIndex(data) {
    const index = [];
    
    // Home page
    if (data.home?.cards) {
      data.home.cards.forEach(card => {
        index.push({
          title: card.title,
          text: card.text,
          url: card.link?.href || "index.html"
        });
      });
    }

    // About page
    if (data.about?.cards) {
      data.about.cards.forEach(card => {
        index.push({
          title: card.title,
          text: card.text,
          url: "about.html"
        });
      });
    }

    // Projects page
    if (data.projects?.cards) {
      data.projects.cards.forEach(card => {
        index.push({
          title: card.title,
          text: card.text,
          url: "projects.html"
        });
      });
    }

    return index;
  }

  // Event listeners
  if (searchButton) {
    searchButton.addEventListener("click", openSearch);
  }

  if (closeSearch) {
    closeSearch.addEventListener("click", closeSearchModal);
  }

  if (searchModal) {
    searchModal.addEventListener("click", (e) => {
      if (e.target === searchModal) {
        closeSearchModal();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      performSearch(e.target.value);
    });

    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeSearchModal();
      }
    });
  }

  // Keyboard shortcut
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      if (searchModal && searchModal.classList.contains("active")) {
        closeSearchModal();
      } else {
        openSearch();
      }
    }
    if (e.key === "Escape" && searchModal && searchModal.classList.contains("active")) {
      closeSearchModal();
    }
  });
}

// ===== Social Links =====
function initSocialLinks() {
  const socialLinksContainer = document.getElementById("socialLinks");
  const contactSocialLinks = document.getElementById("contactSocialLinks");

  fetch("data.json")
    .then(res => res.json())
    .then(data => {
      if (!data.site?.socialLinks) return;

      const linksHTML = data.site.socialLinks.map(link => `
        <a href="${link.url}" 
           class="social-link" 
           target="_blank" 
           rel="noopener noreferrer"
           data-tooltip="${link.name}"
           aria-label="${link.name}">
          ${link.icon}
        </a>
      `).join("");

      if (socialLinksContainer) {
        socialLinksContainer.innerHTML = linksHTML;
      }
      if (contactSocialLinks) {
        contactSocialLinks.innerHTML = linksHTML;
      }
    })
    .catch(err => console.error("Error loading social links:", err));
}

// ===== Contact Form =====
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    // Clear previous errors
    document.querySelectorAll(".form-error").forEach(el => el.textContent = "");
    const successDiv = document.getElementById("formSuccess");
    if (successDiv) successDiv.style.display = "none";

    // Validation
    let hasErrors = false;

    if (!name) {
      document.getElementById("nameError").textContent = "Имя обязательно";
      hasErrors = true;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("emailError").textContent = "Введите корректный email";
      hasErrors = true;
    }

    if (!message) {
      document.getElementById("messageError").textContent = "Сообщение обязательно";
      hasErrors = true;
    }

    if (hasErrors) return;

    // Submit form (можно интегрировать с Formspree или другим сервисом)
    try {
      // Здесь можно добавить отправку на сервер
      // await fetch('https://formspree.io/f/YOUR_FORM_ID', { ... });
      
      // Пока просто показываем успех
      if (successDiv) {
        successDiv.textContent = "Спасибо! Ваше сообщение отправлено.";
        successDiv.style.display = "block";
        form.reset();
        
        setTimeout(() => {
          successDiv.style.display = "none";
        }, 5000);
      }
    } catch (error) {
      console.error("Form submission error:", error);
      if (successDiv) {
        successDiv.textContent = "Ошибка при отправке. Попробуйте позже.";
        successDiv.style.display = "block";
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // #region agent log
  logDebug('script.js:DOMContentLoaded', 'DOM loaded event', {}, 'A');
  // #endregion
  
  console.log("✅ DOM loaded, initializing features...");
  try {
    initThemeToggle();
    console.log("✅ Theme toggle initialized successfully");
    
    // #region agent log
    logDebug('script.js:DOMContentLoaded', 'Theme toggle initialized', {}, 'A');
    // #endregion
  } catch (error) {
    console.error("❌ Error initializing theme toggle:", error);
    // #region agent log
    logDebug('script.js:DOMContentLoaded', 'Theme toggle error', { error: error.message }, 'A');
    // #endregion
  }

  // Выполнить переупорядочивание элементов
  reorderHeroCodeElements();

  // После инициализации темы подгружаем данные из data.json
  initPageContent();

  // Initialize new features
  initScrollAnimations();
  initProgressIndicator();
  initSmoothScroll();
  initSearch();
  initSocialLinks();
  initContactForm();

  console.log("✅ All features initialized");
});

// ===== Данные из data.json =====

function getPageId() {
  const path = window.location.pathname;
  if (path.endsWith("about.html")) return "about";
  if (path.endsWith("projects.html")) return "projects";
  if (path.endsWith("blog.html")) return "blog";
  if (path.endsWith("contact.html")) return "contact";
  // index.html или корень
  return "home";
}

function initPageContent() {
  const pageId = getPageId();

  // #region agent log
  logDebug("script.js:initPageContent", "Init page content", { pageId }, "D");
  // #endregion

  fetch("data.json")
    .then((res) => res.json())
    .then((data) => {
      // #region agent log
      logDebug("script.js:initPageContent", "Data loaded", { keys: Object.keys(data) }, "D");
      // #endregion

      if (pageId === "home" && data.home) applyHomeData(data.home);
      if (pageId === "about" && data.about) applyAboutData(data.about);
      if (pageId === "projects" && data.projects) applyProjectsData(data.projects);
      if (pageId === "blog" && data.blog) applyBlogData(data.blog);
      if (pageId === "contact" && data.contact) applyContactData(data.contact);
    })
    .catch((error) => {
      console.error("❌ Error loading data.json:", error);
      // #region agent log
      logDebug("script.js:initPageContent", "Data load error", { message: error.message }, "D");
      // #endregion
    });
}

function applyHomeData(home) {
  // hero
  const heroEyebrow = document.querySelector(".hero-eyebrow");
  if (heroEyebrow && home.hero?.eyebrow) heroEyebrow.textContent = home.hero.eyebrow;

  const heroTitleSpans = document.querySelectorAll(".hero-title .hero-code");
  if (heroTitleSpans.length >= 5 && home.hero?.code) {
    heroTitleSpans[0].textContent = home.hero.code.keyword || "const";
    heroTitleSpans[1].textContent = home.hero.code.variable || "me";
    heroTitleSpans[2].textContent = "=";
    heroTitleSpans[3].textContent = `"${home.hero.code.value || ""}"`;
    heroTitleSpans[4].textContent = ";";
  }

  const heroSubtitle = document.querySelector(".hero-subtitle");
  if (heroSubtitle && home.hero?.subtitle) heroSubtitle.textContent = home.hero.subtitle;

  // cards
  const cards = document.querySelectorAll(".grid .card");
  if (cards.length && Array.isArray(home.cards)) {
    cards.forEach((cardEl, idx) => {
      const item = home.cards[idx];
      if (!item) return;
      const titleEl = cardEl.querySelector(".card-title");
      const textEl = cardEl.querySelector(".card-text");
      const linkEl = cardEl.querySelector(".card-link");
      const iconEl = cardEl.querySelector("[data-icon-placeholder]");
      
      if (titleEl && item.title) titleEl.textContent = item.title;
      if (textEl && item.text) textEl.textContent = item.text;
      if (iconEl && item.icon) {
        iconEl.textContent = item.icon;
        iconEl.classList.add("card-icon");
      }
      if (linkEl && item.link) {
        linkEl.textContent = item.link.text || linkEl.textContent;
        if (item.link.href) linkEl.setAttribute("href", item.link.href);
      }
    });
  }
}

function applyAboutData(about) {
  const heroEyebrow = document.querySelector(".hero-eyebrow");
  if (heroEyebrow && about.hero?.eyebrow) heroEyebrow.textContent = about.hero.eyebrow;

  const heroTitleSpans = document.querySelectorAll(".hero-title .hero-code");
  if (heroTitleSpans.length >= 3 && about.hero?.code) {
    heroTitleSpans[0].textContent = about.hero.code.keyword || "function";
    heroTitleSpans[1].textContent = about.hero.code.variable || "AboutMe";
    heroTitleSpans[2].textContent = `${about.hero.code.params || "()" } {`;
  }

  const heroSubtitle = document.querySelector(".hero-subtitle");
  if (heroSubtitle && about.hero?.subtitle) heroSubtitle.textContent = about.hero.subtitle;

  const cards = document.querySelectorAll(".grid .card");
  if (cards.length && Array.isArray(about.cards)) {
    cards.forEach((cardEl, idx) => {
      const item = about.cards[idx];
      if (!item) return;
      const titleEl = cardEl.querySelector(".card-title");
      const textEl = cardEl.querySelector(".card-text");
      if (titleEl && item.title) titleEl.textContent = item.title;
      if (textEl && item.text) textEl.textContent = item.text;
    });
  }
}

function applyProjectsData(projects) {
  const heroEyebrow = document.querySelector(".hero-eyebrow");
  if (heroEyebrow && projects.hero?.eyebrow) heroEyebrow.textContent = projects.hero.eyebrow;

  const heroTitleSpans = document.querySelectorAll(".hero-title .hero-code");
  if (heroTitleSpans.length >= 4 && projects.hero?.code) {
    heroTitleSpans[0].textContent = projects.hero.code.keyword || "const";
    heroTitleSpans[1].textContent = projects.hero.code.variable || "projects";
    heroTitleSpans[2].textContent = "=";
    heroTitleSpans[3].textContent = "[";
    if (Array.isArray(projects.hero.code.value)) {
      // строки начинаются с индекса 4
      projects.hero.code.value.forEach((val, i) => {
        const span = heroTitleSpans[4 + i];
        if (span) span.textContent = `"${val}"`;
      });
    }
  }

  const heroSubtitle = document.querySelector(".hero-subtitle");
  if (heroSubtitle && projects.hero?.subtitle) heroSubtitle.textContent = projects.hero.subtitle;
}

function applyBlogData(blog) {
  const heroEyebrow = document.querySelector(".hero-eyebrow");
  if (heroEyebrow && blog.hero?.eyebrow) heroEyebrow.textContent = blog.hero.eyebrow;

  const heroSubtitle = document.querySelector(".hero-subtitle");
  if (heroSubtitle && blog.hero?.subtitle) heroSubtitle.textContent = blog.hero.subtitle;
}

function applyContactData(contact) {
  const heroEyebrow = document.querySelector(".hero-eyebrow");
  if (heroEyebrow && contact.hero?.eyebrow) heroEyebrow.textContent = contact.hero.eyebrow;

  const heroSubtitle = document.querySelector(".hero-subtitle");
  if (heroSubtitle && contact.hero?.subtitle) heroSubtitle.textContent = contact.hero.subtitle;
}


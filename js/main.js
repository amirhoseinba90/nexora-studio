(function () {
  "use strict";

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const savedTheme = localStorage.getItem("nexora_theme");

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
      if (themeIcon) themeIcon.textContent = "☀️";
    } else {
      document.documentElement.removeAttribute("data-theme");
      if (themeIcon) themeIcon.textContent = "🌙";
    }
    localStorage.setItem("nexora_theme", theme);
  }

  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const siteHeader = document.querySelector(".site-header");
  const scrollProgress = document.getElementById("scrollProgress");
  const navLinks = Array.from(document.querySelectorAll(".main-nav a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (siteHeader) siteHeader.classList.toggle("scrolled", scrollTop > 16);
    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      scrollProgress.style.width = pct + "%";
    }
    let currentId = "";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 130) currentId = "#" + sec.id;
    });
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === currentId));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const revealEls = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll(".counter");
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;
    counters.forEach((el) => {
      const target = Number(el.getAttribute("data-target") || "0");
      const duration = 1200;
      const startTime = performance.now();
      function step(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = String(Math.round(eased * target));
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.closest(".hero")) animateCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
    setTimeout(() => {
      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.95) el.classList.add("is-visible");
      });
      animateCounters();
    }, 250);
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    animateCounters();
  }

  const filterBtns = document.querySelectorAll(".filter-btn");
  const caseCards = document.querySelectorAll(".case-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      caseCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(/\s+/);
        const show = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-visible");
      });
    });
  });

  const caseDetailsData = {
    fintech: {
      category: "فین‌تک و پرداخت سازمانی",
      title: "پلتفرم مالی و تسویه سازمانی پی‌ویو",
      desc: "طراحی مجدد داشبورد مالی و جریان‌های تسویه چندمرحله‌ای با هدف کاهش خطای انسانی، افزایش سرعت بررسی تراکنش‌ها و نمایش شفاف گزارش‌ها در نمایشگرهای مختلف.",
      highlights: ["کاهش ۴۰٪ زمان عملیات", "دیزاین سیستم یکپارچه", "واکنش‌گرا و سریع"]
    },
    commerce: {
      category: "تجارت و لجستیک",
      title: "سامانه پیگیری زنجیره تامین کارگوپالس",
      desc: "ساخت رابط کاربری متمرکز برای مانیتورینگ وضعیت بار، زمان‌بندی تحویل و هماهنگی میان تیم‌های عملیاتی و مشتریان نهایی.",
      highlights: ["نمایش لحظه‌ای وضعیت", "تجربه کاربری شفاف", "معماری ماژولار"]
    },
    health: {
      category: "سلامت دیجیتال",
      title: "پرتال نوبت‌دهی و پرونده دیجیتال مدیکر",
      desc: "طراحی تجربه کاربری ساده، خوانا و دسترس‌پذیر با کنتراست استاندارد برای رزرو نوبت، مشاهده سوابق و ارتباط موثر در موبایل و دسکتاپ.",
      highlights: ["دسترس‌پذیری بالا", "طراحی موبایل‌محور", "انیمیشن‌های روان"]
    }
  };

  const modal = document.getElementById("caseModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalHighlights = document.getElementById("modalHighlights");

  function openModal(key) {
    const info = caseDetailsData[key];
    if (!info || !modal) return;
    modalCategory.textContent = info.category;
    modalTitle.textContent = info.title;
    modalDesc.textContent = info.desc;
    modalHighlights.innerHTML = info.highlights.map((item) => `<span class="modal-chip">${item}</span>`).join("");
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.setAttribute("hidden", "");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".case-link").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-case")));
  });
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hasAttribute("hidden")) closeModal();
  });

  const accordionItems = document.querySelectorAll(".accordion-item");
  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    const panel = item.querySelector(".accordion-panel");
    if (!trigger || !panel) return;
    if (item.classList.contains("open")) panel.style.maxHeight = panel.scrollHeight + "px";
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      accordionItems.forEach((other) => {
        other.classList.remove("open");
        const ot = other.querySelector(".accordion-trigger");
        const op = other.querySelector(".accordion-panel");
        if (ot) ot.setAttribute("aria-expanded", "false");
        if (op) op.style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  });

  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = (document.getElementById("fullName")?.value || "").trim();
      const emailVal = (document.getElementById("email")?.value || "").trim();
      const serviceVal = document.getElementById("serviceType")?.value || "";
      const msgVal = (document.getElementById("message")?.value || "").trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

      if (nameVal.length < 2) {
        formStatus.textContent = "لطفاً نام و نام خانوادگی خود را وارد کنید.";
        formStatus.className = "form-status error";
        return;
      }
      if (!emailValid) {
        formStatus.textContent = "لطفاً یک نشانی ایمیل معتبر وارد کنید.";
        formStatus.className = "form-status error";
        return;
      }
      if (msgVal.length < 10) {
        formStatus.textContent = "لطفاً توضیح کوتاهی درباره پروژه (حداقل ۱۰ کاراکتر) بنویسید.";
        formStatus.className = "form-status error";
        return;
      }

      formStatus.textContent = `سپاسگزارم ${nameVal}! درخواست شما برای «${serviceVal}» با موفقیت ثبت شد.`;
      formStatus.className = "form-status success";
      contactForm.reset();
    });
  }
})();

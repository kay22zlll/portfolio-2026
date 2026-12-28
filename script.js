/* =========================================================
   Portfolio 2026 — 全站唯一外部原生 JavaScript
   4 頁共用：每個功能先確認頁面上有對應元素才執行，避免報錯
   ========================================================= */

// 有 JS 才把進場動畫的元素先藏起來；沒有 JS 時內容照常顯示
document.documentElement.classList.add("js");

/* 1. 手機版漢堡選單（全站） */
function initNavbar() {
  const toggle = document.querySelector(".navbar__toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "關閉" : "選單";
    document.body.classList.toggle("nav-open", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // 點選單內的連結：先收合再換頁
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  // Esc 收合，焦點回到漢堡按鈕
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  // 視窗跨過 768px 斷點時重設，避免選單卡在打開狀態
  const desktop = window.matchMedia("(min-width: 768px)");
  desktop.addEventListener("change", () => setOpen(false));
}

/* 2. 捲動淡入（全站） */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (items.length === 0) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach((item) => observer.observe(item));
}

/* 3. 作品分類篩選 + ?filter= 參數 + 樓梯排列（portfolio.html） */
function initFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".work-grid .work-card");
  const count = document.querySelector(".works-count");
  if (buttons.length === 0 || cards.length === 0) return;

  // 樓梯排列：依「看得見的」作品重新算位置，篩選後才不會亂掉。
  // 桌機 3 欄（0、1、2 階），平板 2 欄（0、1 階），手機單欄左右錯開（奇數件靠右）
  const tablet = window.matchMedia("(min-width: 768px)");
  const desktop = window.matchMedia("(min-width: 1024px)");
  const layoutSteps = () => {
    const columns = desktop.matches ? 3 : 2;
    let index = 0;
    cards.forEach((card) => {
      card.classList.remove("is-step-1", "is-step-2");
      if (card.hidden) return;
      const step = index % columns;
      if (step > 0) card.classList.add(`is-step-${step}`);
      index += 1;
    });
  };
  tablet.addEventListener("change", layoutSteps);
  desktop.addEventListener("change", layoutSteps);

  const applyFilter = (category) => {
    let visible = 0;

    cards.forEach((card) => {
      const match = category === "all" || card.dataset.category === category;
      card.hidden = !match;
      if (match) visible += 1;
    });

    buttons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.filter === category));
    });

    if (count) count.textContent = `共 ${visible} 件`;
    layoutSteps();
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });

  // 網址帶 ?filter=grad 等參數時自動套用（例如從首頁精選卡片點進來）
  const param = new URLSearchParams(window.location.search).get("filter");
  const valid = Array.from(buttons).some((btn) => btn.dataset.filter === param);
  applyFilter(valid ? param : "all");
}

/* 4. 影片可見時播放、離開時暫停（index、portfolio） */
function initVideoAutoplay() {
  const videos = document.querySelectorAll("video[data-autoplay]");
  if (videos.length === 0) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        // play() 回傳 Promise；被瀏覽器擋下時靜默略過，不在 Console 報錯
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, { threshold: 0.5 });

  videos.forEach((video) => observer.observe(video));
}

/* 5. 聯絡表單驗證（contact.html，示意，不串接後端） */
function initContactForm() {
  const form = document.querySelector(".contact-form");
  if (!form) return;

  const success = form.querySelector(".form-success");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const rules = {
    name: (value) => (value ? "" : "請填寫姓名"),
    email: (value) => {
      if (!value) return "請填寫 Email";
      return emailPattern.test(value) ? "" : "Email 格式不正確，例如 name@example.com";
    },
    message: (value) => {
      if (!value) return "請填寫訊息內容";
      return value.length >= 10 ? "" : `訊息至少 10 個字（目前 ${value.length} 個字）`;
    },
  };

  const showError = (field, message) => {
    const error = document.getElementById(`${field.id}-error`);
    if (error) error.textContent = message;
    if (message) {
      field.setAttribute("aria-invalid", "true");
    } else {
      field.removeAttribute("aria-invalid");
    }
  };

  const validateField = (field) => {
    const rule = rules[field.name];
    if (!rule) return true;
    const message = rule(field.value.trim());
    showError(field, message);
    return message === "";
  };

  // 修正中的欄位即時清除錯誤
  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (success) success.hidden = true;

    const fields = Array.from(form.querySelectorAll("[name]")).filter((field) => rules[field.name]);
    const results = fields.map(validateField);
    const firstInvalid = fields[results.indexOf(false)];

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    form.reset();
    if (success) success.hidden = false;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initReveal();
  initFilter();
  initVideoAutoplay();
  initContactForm();
});

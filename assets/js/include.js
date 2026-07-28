/* ==========================================================================
   Glamour Treatments — include.js
   Loads the shared header & footer partials into every page, then wires up
   the navigation, cookie banner and footer year. This keeps the site
   "dynamic": one header/footer source of truth for the whole website.

   Note: fetch() of local files requires the page to be served over
   http(s) — this works automatically once deployed on GitHub Pages.
   For local testing, run a tiny local server (see README.md).
   ========================================================================== */
(function () {
  "use strict";

  var headerTarget = document.querySelector("[data-site-header]");
  var footerTarget = document.querySelector("[data-site-footer]");

  Promise.all([
    headerTarget ? loadPartial("partials/header.html", headerTarget) : Promise.resolve(),
    footerTarget ? loadPartial("partials/footer.html", footerTarget) : Promise.resolve(),
  ])
    .catch(function (err) {
      console.warn("Glamour Treatments: Partials konnten nicht geladen werden.", err);
    })
    .finally(function () {
      initMobileNav();
      initActiveNav();
      initCookieBanner();
      initYear();
      initThemeToggle();
      document.dispatchEvent(new CustomEvent("partials:loaded"));
    });

  /* ---------------- Light / dark mode toggle (desktop + mobile button) ---------------- */
  function initThemeToggle() {
    var btns = document.querySelectorAll("[data-theme-toggle]");
    if (!btns.length) return;
    var KEY = "glamour_theme";

    function apply(theme) {
      if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      btns.forEach(function (b) {
        b.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      });
    }

    apply(safeGet(KEY) === "dark" ? "dark" : "light");

    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var isDark = document.documentElement.getAttribute("data-theme") === "dark";
        var next = isDark ? "light" : "dark";
        safeSet(KEY, next);
        apply(next);
      });
    });
  }

  function loadPartial(url, target) {
    return fetch(url)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status + " für " + url);
        return res.text();
      })
      .then(function (html) {
        target.innerHTML = html;
      });
  }

  /* ---------------- Mobile navigation ---------------- */
  function initMobileNav() {
    var burger = document.querySelector("[data-burger]");
    var panel = document.querySelector("[data-mobile-panel]");
    var closeBtn = document.querySelector("[data-mobile-close]");
    if (!burger || !panel) return;

    function open() {
      panel.classList.add("open");
      burger.classList.add("open");
      burger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
    function close() {
      panel.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
    burger.addEventListener("click", function () {
      panel.classList.contains("open") ? close() : open();
    });
    if (closeBtn) closeBtn.addEventListener("click", close);
    panel.addEventListener("click", function (e) {
      if (e.target === panel) close();
    });
    panel.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", close);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------------- Active nav link ---------------- */
  function initActiveNav() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("[data-nav-link]").forEach(function (link) {
      var href = (link.getAttribute("href") || "").split("/").pop();
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("active");
      }
    });
  }

  /* ---------------- Cookie consent banner ---------------- */
  function initCookieBanner() {
    var banner = document.querySelector("[data-cookie-banner]");
    if (!banner) return;
    var KEY = "glamour_cookie_consent";
    var stored = safeGet(KEY);

    if (!stored) {
      window.setTimeout(function () { banner.classList.add("show"); }, 700);
    }

    var acceptBtn = banner.querySelector("[data-cookie-accept]");
    var declineBtn = banner.querySelector("[data-cookie-decline]");

    if (acceptBtn) {
      acceptBtn.addEventListener("click", function () {
        safeSet(KEY, "accepted");
        banner.classList.remove("show");
      });
    }
    if (declineBtn) {
      declineBtn.addEventListener("click", function () {
        safeSet(KEY, "declined");
        banner.classList.remove("show");
      });
    }
  }

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }

  /* ---------------- Footer year ---------------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }
})();

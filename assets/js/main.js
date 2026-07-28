/* ==========================================================================
   Glamour Treatments — main.js
   Page-level behaviour that does not depend on the header/footer partials:
   scroll reveal, contact form validation, broken-image fallback, FAQ.
   (Header/footer/nav/cookie logic lives in include.js.)
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initReveal();
    initContactForm();
    initImageFallback();
    initCounters();
    initSkinFinder();
  });

  /* ---------------- Hauttyp-Finder (kleine Spielerei) ---------------- */
  var skinTips = {
    "Trockene Haut": "Deine Haut braucht vor allem eines: Feuchtigkeit, die auch bleibt. Setz auf reichhaltige, rückfettende Pflege und trink über den Tag verteilt ausreichend Wasser. Eine professionelle Analyse zeigt dir genau, wo der Feuchtigkeitshaushalt aktuell steht.",
    "Sensible Haut": "Weniger ist hier oft mehr: reduziere die Anzahl an Produkten und achte auf milde, beruhigende Inhaltsstoffe ohne Duftstoffe. Eine sanfte Routine hilft, Rötungen und Reizungen langfristig zu beruhigen.",
    "Unreine Haut": "Eine gründliche, aber schonende Reinigung ist die Basis – zu aggressive Produkte reizen die Haut oft nur zusätzlich. Regelmäßige Tiefenreinigung unterstützt dabei, Unreinheiten nachhaltig in Balance zu bringen.",
    "Fahle Haut": "Müde Haut freut sich über sanfte Peelings und Wirkstoffe, die den natürlichen Glow zurückbringen. Auch ausreichend Schlaf und ein achtsamer Umgang mit Stress zeigen sich sichtbar im Hautbild.",
    "Reife Haut": "Hier zählt vor allem Regeneration: Wirkstoffe, die die Kollagenbildung unterstützen, und eine Pflege mit Tiefenwirkung machen den Unterschied. Eine individuelle Analyse zeigt, welche Bausteine für dich am meisten bringen."
  };

  function initSkinFinder() {
    var chips = document.querySelectorAll("[data-skin-tip]");
    if (!chips.length) return;
    var resultBox = document.querySelector("[data-skin-result]");
    if (!resultBox) return;
    var resultTitle = resultBox.querySelector("[data-skin-result-title]");
    var resultText = resultBox.querySelector("[data-skin-result-text]");

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (c) { c.classList.remove("active"); });
        chip.classList.add("active");

        var skinType = chip.getAttribute("data-skin-tip");
        var tip = skinTips[skinType] || "";

        if (resultTitle) resultTitle.textContent = skinType;
        if (resultText) resultText.textContent = tip;
        resultBox.classList.add("show");
      });
    });
  }

  /* ---------------- Animated stat counters ---------------- */
  function initCounters() {
    var stats = document.querySelectorAll("[data-count]");
    if (!stats.length) return;

    function animate(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var suffix = el.getAttribute("data-suffix") || "";
      var duration = 1200;
      var start = null;

      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var value = Math.round(target * eased);
        el.textContent = value + suffix;
        if (progress < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }

    if (!("IntersectionObserver" in window)) {
      stats.forEach(animate);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animate(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    stats.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Scroll reveal ---------------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Contact form (static hosting: mailto fallback) ---------------- */
  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;
    var success = document.querySelector("[data-form-success]");
    var mailTarget = form.getAttribute("data-mail-target") || "info@michelleajouri.de";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;

      form.querySelectorAll("[data-required]").forEach(function (field) {
        var wrap = field.closest(".field");
        var value = field.value.trim();
        var isEmail = field.type === "email";
        var emailOk = !isEmail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        if (!value || !emailOk) {
          valid = false;
          if (wrap) wrap.classList.add("has-error");
        } else if (wrap) {
          wrap.classList.remove("has-error");
        }
      });

      if (!valid) return;

      var name = (form.querySelector("[name='name']") || {}).value || "";
      var email = (form.querySelector("[name='email']") || {}).value || "";
      var phone = (form.querySelector("[name='phone']") || {}).value || "";
      var treatment = (form.querySelector("[name='treatment']") || {}).value || "";
      var message = (form.querySelector("[name='message']") || {}).value || "";

      var subject = encodeURIComponent("Terminanfrage über die Website – " + name);
      var body = encodeURIComponent(
        "Name: " + name + "\n" +
        "E-Mail: " + email + "\n" +
        "Telefon: " + phone + "\n" +
        "Gewünschte Behandlung: " + treatment + "\n\n" +
        "Nachricht:\n" + message
      );

      if (success) success.classList.add("show");
      form.reset();

      window.setTimeout(function () {
        window.location.href = "mailto:" + mailTarget + "?subject=" + subject + "&body=" + body;
      }, 500);
    });

    form.querySelectorAll("[data-required]").forEach(function (field) {
      field.addEventListener("input", function () {
        var wrap = field.closest(".field");
        if (wrap) wrap.classList.remove("has-error");
      });
    });
  }

  /* ---------------- Broken image → gradient placeholder fallback ---------------- */
  function initImageFallback() {
    document.querySelectorAll(".frame img").forEach(function (img) {
      img.addEventListener("error", function () {
        img.classList.add("is-broken");
      }, { once: true });
      if (img.complete && img.naturalWidth === 0) {
        img.classList.add("is-broken");
      }
    });
  }
})();

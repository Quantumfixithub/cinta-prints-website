/* ==========================================================================
   ANIMATIONS.JS
   Handles: scroll-reveal via IntersectionObserver, animated number counters,
   back-to-top button visibility.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Scroll-reveal ---------- */
  var animatedEls = document.querySelectorAll("[data-animate]");

  if ("IntersectionObserver" in window && animatedEls.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    animatedEls.forEach(function (el, index) {
      /* stagger elements that sit inside the same grid/row */
      var staggerGroup = el.closest("[data-stagger]");
      if (staggerGroup) {
        var siblings = Array.prototype.slice.call(staggerGroup.querySelectorAll("[data-animate]"));
        var i = siblings.indexOf(el);
        el.style.setProperty("--d", i * 0.08 + "s");
      }
      observer.observe(el);
    });
  } else {
    /* Fallback: reveal everything immediately */
    animatedEls.forEach(function (el) { el.classList.add("in-view"); });
  }

  /* ---------- Animated number counters ---------- */
  var counters = document.querySelectorAll("[data-counter]");

  function animateCounter(el) {
    var target = parseFloat(el.getAttribute("data-counter"));
    var duration = 1600;
    var startTime = null;
    var suffixEl = el;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3); /* ease-out cubic */
      var current = Math.floor(eased * target);
      suffixEl.textContent = current.toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        suffixEl.textContent = target.toLocaleString();
      }
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ---------- Back-to-top button ---------- */
  var backToTop = document.querySelector(".fab-top");
  if (backToTop) {
    window.addEventListener(
      "scroll",
      function () {
        if (window.scrollY > 480) {
          backToTop.classList.add("visible");
        } else {
          backToTop.classList.remove("visible");
        }
      },
      { passive: true }
    );

    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Mark page loaded (triggers hero entrance CSS) ---------- */
  window.addEventListener("load", function () {
    document.body.classList.add("page-loaded");
  });
})();

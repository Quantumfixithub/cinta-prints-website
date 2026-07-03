/* ==========================================================================
   NAVIGATION.JS
   Handles: sticky navbar shrink-on-scroll, mobile hamburger menu,
   active nav-link highlighting based on current page.
   ========================================================================== */

(function () {
  "use strict";

  var navbar = document.querySelector(".navbar");
  var hamburger = document.querySelector(".hamburger");
  var navLinks = document.querySelector(".nav-links");
  var navOverlay = document.querySelector(".nav-overlay");

  /* ---------- Shrink navbar on scroll ---------- */
  function handleScroll() {
    if (!navbar) return;
    if (window.scrollY > 24) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ---------- Mobile hamburger toggle ---------- */
  function openMenu() {
    hamburger.classList.add("open");
    navLinks.classList.add("open");
    if (navOverlay) navOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
    hamburger.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    if (navOverlay) navOverlay.classList.remove("open");
    document.body.style.overflow = "";
    hamburger.setAttribute("aria-expanded", "false");
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      var isOpen = navLinks.classList.contains("open");
      isOpen ? closeMenu() : openMenu();
    });

    if (navOverlay) {
      navOverlay.addEventListener("click", closeMenu);
    }

    /* Close menu when a link is tapped */
    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    /* Close on escape key */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Active link highlighting ---------- */
  function highlightActiveLink() {
    var currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a[href]").forEach(function (link) {
      var href = link.getAttribute("href");
      if (href === currentPage || (currentPage === "" && href === "index.html")) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }
  highlightActiveLink();
})();

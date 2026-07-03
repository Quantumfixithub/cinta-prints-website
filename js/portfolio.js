/* ==========================================================================
   PORTFOLIO.JS
   Handles: portfolio category filtering, lightbox preview + keyboard nav,
   and the testimonials slider (used on index.html).
   ========================================================================== */

(function () {
  "use strict";

  /* ---------- Portfolio filtering ---------- */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");

      filterButtons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      portfolioItems.forEach(function (item) {
        var category = item.getAttribute("data-category");
        var matches = filter === "all" || category === filter;
        item.classList.toggle("hide", !matches);
      });
    });
  });

  /* ---------- Lightbox ---------- */
  var lightbox = document.querySelector(".lightbox");
  if (lightbox && portfolioItems.length) {
    var lightboxImage = lightbox.querySelector(".lightbox-image");
    var lightboxTitle = lightbox.querySelector(".lightbox-caption h4");
    var lightboxCategory = lightbox.querySelector(".lightbox-caption span");
    var closeBtn = lightbox.querySelector(".lightbox-close");
    var prevBtn = lightbox.querySelector(".lightbox-nav.prev");
    var nextBtn = lightbox.querySelector(".lightbox-nav.next");
    var itemsArray = Array.prototype.slice.call(portfolioItems);
    var currentIndex = 0;

    function openLightbox(index) {
      var visibleItems = itemsArray.filter(function (item) { return !item.classList.contains("hide"); });
      currentIndex = visibleItems.indexOf(itemsArray[index]) >= 0 ? index : 0;

      var item = itemsArray[index];
      var thumbSVG = item.querySelector(".thumb").innerHTML;
      var title = item.querySelector(".overlay h4").textContent;
      var category = item.querySelector(".overlay span").textContent;

      lightboxImage.innerHTML = thumbSVG;
      lightboxTitle.textContent = title;
      lightboxCategory.textContent = category;
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lightbox.classList.remove("open");
      document.body.style.overflow = "";
    }

    function showByOffset(offset) {
      var visibleItems = itemsArray.filter(function (item) { return !item.classList.contains("hide"); });
      var visibleIndex = visibleItems.indexOf(itemsArray[currentIndex]);
      var nextVisibleIndex = (visibleIndex + offset + visibleItems.length) % visibleItems.length;
      var nextItem = visibleItems[nextVisibleIndex];
      currentIndex = itemsArray.indexOf(nextItem);
      openLightbox(currentIndex);
    }

    itemsArray.forEach(function (item, index) {
      item.addEventListener("click", function () { openLightbox(index); });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (prevBtn) prevBtn.addEventListener("click", function () { showByOffset(-1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { showByOffset(1); });

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showByOffset(-1);
      if (e.key === "ArrowRight") showByOffset(1);
    });
  }

  /* ---------- Testimonial slider ---------- */
  var track = document.querySelector(".testimonial-track");
  if (track) {
    var slides = track.querySelectorAll(".testimonial-card");
    var dotsWrap = document.querySelector(".testimonial-controls");
    var current = 0;
    var autoTimer;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Show testimonial " + (i + 1));
      dot.addEventListener("click", function () { goTo(i); resetAuto(); });
      if (dotsWrap) dotsWrap.appendChild(dot);
    });

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      if (dotsWrap) {
        dotsWrap.querySelectorAll(".dot").forEach(function (d, i) {
          d.classList.toggle("active", i === current);
        });
      }
    }

    function resetAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(function () { goTo(current + 1); }, 6000);
    }

    resetAuto();
  }
})();

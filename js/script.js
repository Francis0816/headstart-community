// Headstart Community Website - script.js
// Wrapped so the code runs after the page has loaded.
document.addEventListener("DOMContentLoaded", function () {

  // 1. MOBILE MENU ---------------------------------------
  var toggle = document.getElementById("navToggle");
  var menu = document.getElementById("navMenu");

  function setMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setMenu(!menu.classList.contains("open"));
  });

  // Close the menu after tapping a link
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });

  // Close the menu with the Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { setMenu(false); closeLightbox(); }
  });

  // 2. HIGHLIGHT THE CURRENT SECTION IN THE NAV ----------
  var links = document.querySelectorAll(".nav-link");
  var sections = Array.prototype.map.call(links, function (link) {
    return document.querySelector(link.getAttribute("href"));
  });

  function updateActiveLink() {
    var position = window.scrollY + 120;
    var current = 0;
    sections.forEach(function (section, i) {
      if (section && section.offsetTop <= position) { current = i; }
    });
    links.forEach(function (link, i) {
      link.classList.toggle("active", i === current);
      if (i === current) { link.setAttribute("aria-current", "true"); }
      else { link.removeAttribute("aria-current"); }
    });
  }
  window.addEventListener("scroll", updateActiveLink, { passive: true });
  updateActiveLink();

  // 3. SCROLL REVEAL ANIMATION ---------------------------
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealItems.forEach(function (el) { observer.observe(el); });
  } else {
    // Old browsers: just show everything
    revealItems.forEach(function (el) { el.classList.add("visible"); });
  }

  // 4. GALLERY LIGHTBOX ----------------------------------
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");

  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (lightbox.hidden) { return; }
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".gallery-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var img = btn.querySelector("img");
      openLightbox(img.src, img.alt);
    });
  });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) { closeLightbox(); }
  });

  // 5. FOOTER YEAR ---------------------------------------
  document.getElementById("year").textContent = new Date().getFullYear();
});

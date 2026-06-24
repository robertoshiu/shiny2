/* =========================================================================
   顯藝科技 ShinyLogic v4 — core interactions (vanilla, defer-loaded)
   - IntersectionObserver scroll reveal (+ staggered children via --i)
   - count-up counters for [data-count]
   - nav scrolled state, smooth anchors, mobile menu
   - accordion for .js-accordion sections
   - all motion guarded by prefers-reduced-motion
   REMOVED from v3: theme toggle, marquee, wafer-rotation, signal-pulse,
                    GPU dot grid generator (v4 is light-only, static)
   ========================================================================= */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -----------------------------------------------------------------------
     Number formatting helper for counters
  ----------------------------------------------------------------------- */
  function formatNumber(value, decimals) {
    var n = Number(value).toFixed(decimals);
    var parts = n.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  }

  function renderCounter(el, value) {
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    el.textContent = prefix + formatNumber(value, decimals) + suffix;
  }

  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";

    var target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);

    renderCounter(el, target);
    var finalWidth = el.getBoundingClientRect().width;
    if (finalWidth) el.style.minWidth = finalWidth + "px";

    if (reduceMotion) {
      renderCounter(el, target);
      return;
    }

    var duration = 1400;
    var start = null;

    function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var current = target * easeOut(p);
      renderCounter(el, decimals > 0 ? current : Math.round(current));
      if (p < 1) {
        requestAnimationFrame(step);
      } else {
        renderCounter(el, target);
      }
    }
    renderCounter(el, 0);
    requestAnimationFrame(step);
  }

  /* -----------------------------------------------------------------------
     Reveal on scroll + counter trigger
  ----------------------------------------------------------------------- */
  function applyStagger(root) {
    var kids = root.querySelectorAll("[data-stagger] > *");
    Array.prototype.forEach.call(kids, function (child, i) {
      if (!child.style.getPropertyValue("--i")) {
        child.style.setProperty("--i", i);
      }
    });
  }

  function fireCounters(scope) {
    var counters = scope.querySelectorAll("[data-count]");
    Array.prototype.forEach.call(counters, function (c) { animateCounter(c); });
  }

  function initReveal() {
    var revealEls = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(revealEls, function (el) {
        el.classList.add("is-in");
        fireCounters(el);
      });
      return;
    }

    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        applyStagger(el);
        el.classList.add("is-in");
        fireCounters(el);
        obs.unobserve(el);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });

    Array.prototype.forEach.call(revealEls, function (el) { io.observe(el); });

    var loose = document.querySelectorAll("[data-count]");
    Array.prototype.forEach.call(loose, function (c) {
      if (!c.closest(".reveal")) {
        var io2 = new IntersectionObserver(function (es, o) {
          es.forEach(function (e) {
            if (e.isIntersecting) { animateCounter(e.target); o.unobserve(e.target); }
          });
        }, { threshold: 0.4 });
        io2.observe(c);
      }
    });
  }

  /* -----------------------------------------------------------------------
     Nav: scrolled state + mobile toggle + smooth anchors
  ----------------------------------------------------------------------- */
  function initNav() {
    var nav = document.querySelector(".nav");
    var toggle = document.getElementById("navToggle");
    var mobile = document.getElementById("navMobile");

    if (nav) {
      var onScroll = function () {
        if (window.scrollY > 24) nav.classList.add("is-scrolled");
        else nav.classList.remove("is-scrolled");
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    function closeMenu() {
      if (!toggle || !mobile) return;
      toggle.setAttribute("aria-expanded", "false");
      mobile.classList.remove("is-open");
      toggle.setAttribute("aria-label", toggle.dataset.labelOpen || "開啟選單");
    }

    if (toggle && mobile) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        mobile.classList.toggle("is-open", !open);
      });
      Array.prototype.forEach.call(mobile.querySelectorAll("a, button"), function (el) {
        el.addEventListener("click", closeMenu);
      });
      window.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMenu();
      });
    }

    Array.prototype.forEach.call(document.querySelectorAll('a[href^="#"]'), function (link) {
      link.addEventListener("click", function (e) {
        var id = link.getAttribute("href");
        if (id === "#" || id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        if (history.pushState) history.pushState(null, "", id);
      });
    });
  }

  /* -----------------------------------------------------------------------
     Boot
  ----------------------------------------------------------------------- */
  function init() {
    initReveal();
    initNav();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

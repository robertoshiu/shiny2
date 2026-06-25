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
    // If root itself is a [data-stagger] container, index its direct children.
    // Also index children of any nested [data-stagger] descendants (legacy support).
    var staggerRoots = [];
    if (root.hasAttribute("data-stagger")) {
      staggerRoots.push(root);
    }
    var nested = root.querySelectorAll("[data-stagger]");
    Array.prototype.forEach.call(nested, function (el) { staggerRoots.push(el); });

    Array.prototype.forEach.call(staggerRoots, function (sr) {
      var children = sr.children;
      var idx = 0;
      Array.prototype.forEach.call(children, function (child) {
        if (!child.style.getPropertyValue("--i")) {
          child.style.setProperty("--i", Math.min(idx, 7));
        }
        idx++;
      });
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
     Contact form — static submit handler (no network call)
     Shows #contactConfirm, hides/resets form. No-JS: form remains usable.
  ----------------------------------------------------------------------- */
  function initContactForm() {
    var form = document.getElementById("contactForm");
    var confirm = document.getElementById("contactConfirm");
    if (!form || !confirm) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      form.hidden = true;
      confirm.removeAttribute("hidden");
      confirm.focus();
    });
  }

  /* -----------------------------------------------------------------------
     Phase 2: Hero one-shot "settle" (定光)
     Fires once on load (above fold) or first intersection (below fold).
     Adds .is-before-settle (from-state), then .is-settled (fires keyframes),
     then cleans up on animationend — page returns to natural static state.
  ----------------------------------------------------------------------- */
  function initSettle() {
    var card = document.querySelector('.p-home .stack-card');
    if (!card) return;

    if (reduceMotion) {
      var sc = card.querySelector('.settle-count');
      if (sc) animateCounter(sc);
      return;
    }

    var fired = false;
    function fireSettle() {
      if (fired) return;
      fired = true;

      card.classList.add('is-before-settle');

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          card.classList.add('is-settled');

          // Trigger foot count-up after row cascade ends (~715ms total: last row at 395ms + 320ms)
          var sc = card.querySelector('.settle-count');
          if (sc) {
            setTimeout(function () { animateCounter(sc); }, 720);
          }

          // On band animationend: restore natural state
          var band = card.querySelector('.settle-band');
          if (band) {
            band.addEventListener('animationend', function onEnd() {
              band.removeEventListener('animationend', onEnd);
              band.style.display = 'none';
              card.classList.remove('is-settled', 'is-before-settle');
            });
          }
        });
      });
    }

    var rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85) {
      setTimeout(fireSettle, 100);
    } else {
      var sio = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            obs.unobserve(card);
            fireSettle();
          }
        });
      }, { threshold: 0.15 });
      sio.observe(card);
    }
  }

  /* -----------------------------------------------------------------------
     Phase 2: Wafer dot-grid builder (顆影)
     Builds an 18×18 = 324-cell grid. The 256 cells nearest the center
     form the visible wafer disc; the 68 outer/corner cells get .wd--void
     (visibility:hidden, still occupies grid tracks so silhouette is round).
     Of the 256 disc cells: nearest 248 = filled (.is-on), outer 8 = open rings.
     Wave classes wv-0..wv-7 assigned by distance band (≤8 bands) among
     visible cells only. CSS plays the wave cascade when .is-animating.
  ----------------------------------------------------------------------- */
  function initWaferGrid() {
    var grids = document.querySelectorAll('.wafer-grid');
    if (!grids.length) return;

    var COLS = 20, ROWS = 20;           // grid larger than the disc so corners are truly dropped → round wafer
    var TOTAL_CELLS = COLS * ROWS;      // 400
    var DISC_SIZE = 256;                // visible wafer dies (nearest 256 → genuine circle, 144 corner cells voided)
    var FILLED = 248;                   // filled (is-on) dies; outer 8 = open rings
    var cx = (COLS - 1) / 2;           // 9.5
    var cy = (ROWS - 1) / 2;           // 9.5

    // Build distance list for all cells (shared across all grid instances)
    var cells = [];
    for (var idx = 0; idx < TOTAL_CELLS; idx++) {
      var col = idx % COLS;
      var row = Math.floor(idx / COLS);
      var dx = col - cx;
      var dy = row - cy;
      cells.push({ idx: idx, dist: Math.sqrt(dx * dx + dy * dy), row: row });
    }

    // Sort by distance to find which 256 are nearest (= disc)
    var sorted = cells.slice().sort(function (a, b) { return a.dist - b.dist; });
    var discSet = {};
    for (var k = 0; k < DISC_SIZE; k++) { discSet[sorted[k].idx] = k; }

    grids.forEach(function (container) {
      // Among disc: nearest FILLED are .is-on; the outer 8 are open rings
      // Wave assignment: divide DISC_SIZE into 8 equal bands of 32 each
      var frag = document.createDocumentFragment();
      for (var i = 0; i < TOTAL_CELLS; i++) {
        var dot = document.createElement('i');
        dot.className = 'wd';
        if (i in discSet) {
          var rankInDisc = discSet[i]; // 0 = nearest, 255 = outermost visible
          if (rankInDisc < FILLED) dot.classList.add('is-on');
          var wave = Math.min(Math.floor(rankInDisc / 32), 7);
          dot.classList.add('wv-' + wave);
        } else {
          dot.classList.add('wd--void');
        }
        frag.appendChild(dot);
      }
      container.appendChild(frag);

      if (reduceMotion) return;

      var wrap = container.closest('.wafer-grid-wrap');
      if (!wrap) return;

      var wio = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            obs.unobserve(entry.target);
            var grid = entry.target.querySelector('.wafer-grid');
            if (!grid) return;
            grid.classList.add('is-animating');
            setTimeout(function () {
              grid.classList.remove('is-animating');
            }, 700);
          }
        });
      }, { threshold: 0.15 });
      wio.observe(wrap);
    });
  }

  /* -----------------------------------------------------------------------
     Boot
  ----------------------------------------------------------------------- */
  function init() {
    initReveal();
    initNav();
    initContactForm();
    initSettle();
    initWaferGrid();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

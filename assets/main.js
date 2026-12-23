/* Telomara static site interactions — vanilla JS, zero external dependencies */
(function () {
  "use strict";

  var PRODUCT_PAGES = [
    "products.html",
    "augmented-review.html",
    "schedule-m-review.html",
    "early-signs-app.html",
    "telomaravault.html"
  ];

  /* ------------------------------------------------------------------------
     1. Active navigation highlighting
     ------------------------------------------------------------------------ */
  var path = (window.location.pathname || "").split("/").pop() || "index.html";
  if (path === "") path = "index.html";

  var navLinks = document.querySelectorAll(".nav-links a, .nav-drawer a");
  navLinks.forEach(function (link) {
    var href = (link.getAttribute("href") || "").split("#")[0].split("?")[0];
    if (href === path) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  if (PRODUCT_PAGES.indexOf(path) !== -1) {
    var prodTrigger = document.getElementById("products-dropdown-btn");
    var mobileProdTrigger = document.getElementById("mobile-products-btn");
    if (prodTrigger) prodTrigger.classList.add("is-active");
    if (mobileProdTrigger) mobileProdTrigger.classList.add("is-active");
  }

  /* ------------------------------------------------------------------------
     2. Desktop Products Dropdown (click + hover + Escape + outside click)
     ------------------------------------------------------------------------ */
  var dropdownWrap = document.querySelector(".nav-item-dropdown");
  var dropdownBtn = document.getElementById("products-dropdown-btn");
  var dropdownMenu = document.getElementById("products-dropdown-menu");
  var hoverCloseTimer = null;

  function openDropdown() {
    if (!dropdownBtn || !dropdownMenu) return;
    clearTimeout(hoverCloseTimer);
    dropdownBtn.setAttribute("aria-expanded", "true");
    dropdownMenu.hidden = false;
  }

  function closeDropdown() {
    if (!dropdownBtn || !dropdownMenu) return;
    clearTimeout(hoverCloseTimer);
    dropdownBtn.setAttribute("aria-expanded", "false");
    dropdownMenu.hidden = true;
  }

  if (dropdownWrap && dropdownBtn && dropdownMenu) {
    dropdownBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var isOpen = dropdownBtn.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeDropdown();
      } else {
        openDropdown();
      }
    });

    dropdownWrap.addEventListener("mouseenter", function () {
      if (window.matchMedia("(hover: hover)").matches) {
        openDropdown();
      }
    });

    dropdownWrap.addEventListener("mouseleave", function () {
      if (window.matchMedia("(hover: hover)").matches) {
        hoverCloseTimer = setTimeout(closeDropdown, 140);
      }
    });

    document.addEventListener("click", function (e) {
      if (!dropdownWrap.contains(e.target)) {
        closeDropdown();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer + Collapsible Products Submenu
     ------------------------------------------------------------------------ */
  var navToggle = document.querySelector(".nav-toggle");
  var navDrawer = document.getElementById("nav-drawer");
  var mobileProdBtn = document.getElementById("mobile-products-btn");
  var mobileProdSub = document.getElementById("mobile-products-submenu");

  function setDrawerOpen(open) {
    if (!navToggle || !navDrawer) return;
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navDrawer.hidden = !open;
    navDrawer.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  if (navToggle && navDrawer) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    navDrawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        setDrawerOpen(false);
      });
    });
  }

  if (mobileProdBtn && mobileProdSub) {
    mobileProdBtn.addEventListener("click", function () {
      var isOpen = mobileProdBtn.getAttribute("aria-expanded") === "true";
      mobileProdBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      mobileProdSub.hidden = isOpen;
    });
  }

  /* ------------------------------------------------------------------------
     4. Logo Zoom Modal (Click logo image to zoom, Escape / backdrop to close)
     ------------------------------------------------------------------------ */
  var logoModal = document.getElementById("logo-modal");
  var logoClose = logoModal ? logoModal.querySelector(".logo-modal-close") : null;
  var logoTriggers = document.querySelectorAll(".nav-logo");

  function openLogoModal() {
    if (!logoModal) return;
    logoModal.hidden = false;
    logoModal.classList.add("is-open");
    logoModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    if (logoClose) logoClose.focus();
  }

  function closeLogoModal() {
    if (!logoModal) return;
    logoModal.classList.remove("is-open");
    logoModal.hidden = true;
    logoModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  logoTriggers.forEach(function (img) {
    img.setAttribute("title", "Click to enlarge Telomara logo");
    img.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      openLogoModal();
    });
  });

  if (logoClose) {
    logoClose.addEventListener("click", closeLogoModal);
  }

  if (logoModal) {
    logoModal.addEventListener("click", function (e) {
      if (e.target === logoModal) {
        closeLogoModal();
      }
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDropdown();
      if (navToggle && navToggle.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
      }
      if (logoModal && !logoModal.hidden) {
        closeLogoModal();
      }
    }
  });

  /* ------------------------------------------------------------------------
     5. Contact Form Inquiry Preselect via ?type= query param
     ------------------------------------------------------------------------ */
  var inquirySelect = document.getElementById("inquiry-type");
  if (inquirySelect) {
    var params = new URLSearchParams(window.location.search);
    var reqType = (params.get("type") || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
    if (reqType) {
      var byData = inquirySelect.querySelector('option[data-type="' + reqType + '"]');
      if (byData) {
        inquirySelect.value = byData.value;
      } else {
        var fallbackMap = {
          "schedule-m": "Revised Schedule M Gap Review",
          "pilot": "4-Week On-Premise Pilot",
          "partner": "QA Consultancy Partnership",
          "demo": "Sandbox / General Demo"
        };
        if (fallbackMap[reqType]) {
          inquirySelect.value = fallbackMap[reqType];
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     6. Datali-Style Puzzle-Join Intro -> Confident Hold -> Smooth Top-Left Dock
     ------------------------------------------------------------------------ */
  var introStage = document.getElementById("intro-stage");
  if (introStage && document.documentElement.classList.contains("intro-pending")) {
    var lockup = introStage.querySelector(".intro-lockup");
    var puzzle = introStage.querySelector(".intro-puzzle");
    var skipBtn = introStage.querySelector(".intro-skip");
    var navBrand = document.querySelector(".nav-brand");
    var timers = [];
    var finished = false;

    function queue(fn, ms) {
      timers.push(setTimeout(fn, ms));
    }

    function finishIntro() {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      document.documentElement.classList.remove("intro-pending");
      document.documentElement.classList.add("intro-done");
      introStage.setAttribute("aria-hidden", "true");
      try {
        sessionStorage.setItem("telomara_intro_seen", "1");
      } catch (err) {
        /* ignore storage errors */
      }
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        introStage.classList.add("is-fading");
        document.documentElement.classList.add("intro-done");
        setTimeout(finishIntro, 280);
      });
    }

    function runSequence() {
      /* Step A (0ms): Fade pieces in while visibly separated so user sees 4 puzzle tiles */
      if (puzzle) puzzle.classList.add("is-visible");

      /* Step B (260ms): Glide the 4 pieces inward to snap together */
      queue(function () {
        if (puzzle) puzzle.classList.add("is-joined");
      }, 260);

      /* Step C (920ms): Pieces lock with Sky Blue glow & Telomara wordmark glides in */
      queue(function () {
        if (puzzle) puzzle.classList.add("is-locked");
        if (lockup) lockup.classList.add("is-assembled");
      }, 920);

      /* Step D (2350ms): After a clear hold beat, glide & scale lockup to top-left header */
      queue(function () {
        if (lockup && navBrand) {
          var fromRect = lockup.getBoundingClientRect();
          var toRect = navBrand.getBoundingClientRect();
          if (fromRect.width > 0 && toRect.width > 0) {
            var scaleH = toRect.height / fromRect.height;
            var scaleW = toRect.width / fromRect.width;
            var scale = Math.min(1, Math.max(scaleH, scaleW * 0.85));
            var dx = toRect.left - fromRect.left;
            var dy = toRect.top - fromRect.top;
            lockup.classList.add("is-docking");
            lockup.style.transform =
              "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0) scale(" + scale.toFixed(3) + ")";
          }
        }
      }, 2350);

      /* Step E (3220ms): Crossfade overlay out & reveal centered Welcome Hero */
      queue(function () {
        introStage.classList.add("is-fading");
        document.documentElement.classList.add("intro-done");
      }, 3220);

      /* Step F (3780ms): Clean up overlay completely */
      queue(finishIntro, 3780);
    }

    /* Wait briefly for Telomara.jpeg to finish decoding so the animation never runs blank */
    var preload = new Image();
    var started = false;
    function startOnce() {
      if (started) return;
      started = true;
      requestAnimationFrame(function () {
        requestAnimationFrame(runSequence);
      });
    }
    preload.onload = startOnce;
    preload.onerror = startOnce;
    preload.src = "Telomara.jpeg";
    setTimeout(startOnce, 250);
  }
})();

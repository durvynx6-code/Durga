/* ==========================================================================
   V. KANAKA DURGA — Personal Cybersecurity Portfolio JavaScript
   Pure Vanilla JS (ES6+) | Modular, Accessible, Zero Frameworks
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------- 1. TOAST NOTIFICATION HELPER ---------- */
  const toastRegion = document.getElementById("toast-region");

  /**
   * Shows a brief, non-blocking notification toast at the bottom of the screen.
   * @param {string} title - Bold heading inside the toast.
   * @param {string} message - Helpful message text.
   * @param {number} duration - Auto-dismiss duration in milliseconds.
   */
  function showToast(title, message, duration = 4500) {
    if (!toastRegion) return;

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");

    const heading = document.createElement("strong");
    heading.textContent = title;

    const body = document.createElement("span");
    body.textContent = message;

    toast.appendChild(heading);
    toast.appendChild(body);
    toastRegion.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
      toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
      window.setTimeout(() => toast.remove(), 260);
    }, duration);
  }

  /* ---------- 2. THEME TOGGLE (DARK / LIGHT) ---------- */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const THEME_STORAGE_KEY = "kd-portfolio-theme";

  function applyTheme(theme) {
    const validTheme = theme === "light" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", validTheme);

    if (themeToggleBtn) {
      const nextLabel =
        validTheme === "dark"
          ? "Switch to light theme"
          : "Switch to dark theme";
      themeToggleBtn.setAttribute("aria-label", nextLabel);
    }

    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        validTheme === "dark" ? "#050811" : "#f4f7fc"
      );
    }
  }

  // Load saved preference, defaulting to dark cybersecurity theme
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    if (savedTheme) applyTheme(savedTheme);
  } catch {
    // Ignore storage errors in restricted contexts
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = htmlEl.getAttribute("data-theme") || "dark";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // Ignore storage errors
      }
    });
  }

  /* ---------- 3. SUBTLE CYBER NETWORK CANVAS BACKGROUND ---------- */
  const canvas = document.getElementById("network-canvas");

  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationId = null;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(Math.floor(window.innerWidth / 28), 52);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        radius: Math.random() * 1.6 + 0.9,
      }));
    }

    function drawNetwork() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = htmlEl.getAttribute("data-theme") === "light";
      const nodeColor = isLight ? "8, 145, 178" : "34, 211, 238";
      const maxDist = 140;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${nodeColor}, 0.6)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.28;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${nodeColor}, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(drawNetwork);
    }

    resizeCanvas();
    drawNetwork();

    let resizeTimer;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resizeCanvas, 200);
    });

    // Pause animation when tab is hidden for performance
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && animationId) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && !animationId) {
        drawNetwork();
      }
    });
  }

  /* ---------- 4. STICKY HEADER & MOBILE NAVIGATION ---------- */
  const siteHeader = document.getElementById("site-header");
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navLinksContainer = document.getElementById("nav-links");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuState(isOpen) {
    if (!hamburgerBtn || !navLinksContainer) return;
    hamburgerBtn.classList.toggle("is-open", isOpen);
    navLinksContainer.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    hamburgerBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (hamburgerBtn && navLinksContainer) {
    hamburgerBtn.addEventListener("click", () => {
      const isOpen = navLinksContainer.classList.contains("is-open");
      setMenuState(!isOpen);
    });

    // Close menu when clicking a navigation link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    // Close menu when clicking outside
    document.addEventListener("click", (event) => {
      if (
        navLinksContainer.classList.contains("is-open") &&
        !navLinksContainer.contains(event.target) &&
        !hamburgerBtn.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    // Close menu with Escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinksContainer.classList.contains("is-open")) {
        setMenuState(false);
        hamburgerBtn.focus();
      }
    });
  }

  /* ---------- 5. SMOOTH SCROLLING FOR IN-PAGE LINKS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });
  });

  /* ---------- 6. SCROLL EFFECTS: HEADER, BACK-TO-TOP & ACTIVE NAV ---------- */
  const backToTopBtn = document.getElementById("back-to-top");
  const trackedSections = Array.from(document.querySelectorAll("main section[id]"));

  function updateScrollUI() {
    const scrollY = window.scrollY;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollY > 36);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", scrollY > 420);
    }

    // Highlight active nav link based on scroll position
    const probePosition = scrollY + window.innerHeight * 0.32;
    let activeId = "home";

    trackedSections.forEach((section) => {
      const top = section.offsetTop;
      const bottom = top + section.offsetHeight;
      if (probePosition >= top && probePosition < bottom) {
        activeId = section.id;
      }
    });

    // Map secondary Experience section highlight cleanly to Certifications or keep clear
    if (activeId === "experience") {
      activeId = "certifications";
    }

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  /* ---------- 7. TYPING ANIMATION ---------- */
  const typingTarget = document.getElementById("typing-text");
  const roles = [
    "BE CSE (Cyber Security) Student",
    "Web Development Enthusiast",
    "Cybersecurity Learner",
    "Future Digital Defender",
  ];

  if (typingTarget && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function runTypingLoop() {
      const currentPhrase = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        typingTarget.textContent = currentPhrase.slice(0, charIndex);
      } else {
        charIndex += 1;
        typingTarget.textContent = currentPhrase.slice(0, charIndex);
      }

      let delay = isDeleting ? 42 : 78;

      if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 1900;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 360;
      }

      window.setTimeout(runTypingLoop, delay);
    }

    // Brief pause before beginning first erase cycle
    window.setTimeout(runTypingLoop, 1800);
  }

  /* ---------- 8. SCROLL REVEAL & SKILL PROGRESS ANIMATION ---------- */
  const revealElements = document.querySelectorAll(".reveal");
  const skillCards = document.querySelectorAll(".skill-card");

  function animateSkillBar(card) {
    const fill = card.querySelector(".progress-fill");
    const level = card.getAttribute("data-level") || "0";
    if (fill && !fill.dataset.animated) {
      fill.style.width = `${level}%`;
      fill.dataset.animated = "true";
    }
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            if (entry.target.classList.contains("skill-card")) {
              animateSkillBar(entry.target);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("in-view"));
    skillCards.forEach((card) => animateSkillBar(card));
  }

  /* ---------- 9. SKILL CATEGORY FILTER ---------- */
  const filterButtons = document.querySelectorAll("[data-skill-filter]");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-skill-filter");

      filterButtons.forEach((button) => {
        const isActive = button === btn;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-selected", String(isActive));
      });

      skillCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !shouldShow);

        if (shouldShow) {
          card.classList.add("in-view");
          animateSkillBar(card);
        }
      });
    });
  });

  /* ---------- 10. RESUME DOWNLOAD & PLACEHOLDER LINK NOTICES ---------- */
  const downloadResumeBtn = document.getElementById("download-resume-btn");

  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener("click", (event) => {
      const isReady = downloadResumeBtn.getAttribute("data-resume-ready") === "true";
      if (!isReady) {
        event.preventDefault();
        showToast(
          "Resume PDF Placeholder",
          "Place your PDF at assets/resume.pdf and set data-resume-ready=\"true\" in index.html to enable direct download."
        );
      }
    });
  }

  document.querySelectorAll("[data-placeholder-link]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const label = btn.getAttribute("data-placeholder-link") || "External Link";
      const instruction =
        btn.getAttribute("data-placeholder-instruction") ||
        "Update this placeholder in index.html with your real URL.";
      showToast(`${label} (Not Linked Yet)`, instruction, 5200);
    });
  });

  /* ---------- 11. INTERACTIVE PROJECT MODAL ---------- */
  const projectModal = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  let lastFocusedElement = null;

  function openProjectModal() {
    if (!projectModal) return;
    lastFocusedElement = document.activeElement;
    projectModal.hidden = false;
    // Allow layout paint before triggering transition
    window.requestAnimationFrame(() => {
      projectModal.classList.add("is-open");
    });
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("is-open");
    document.body.style.overflow = "";
    window.setTimeout(() => {
      projectModal.hidden = true;
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }, 220);
  }

  document.querySelectorAll("[data-open-modal='decepnet']").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      openProjectModal();
    });
  });

  // Allow keyboard Enter/Space or click on the featured DecepNet card
  const featuredCard = document.querySelector("[data-project-id='decepnet']");
  if (featuredCard) {
    featuredCard.addEventListener("keydown", (event) => {
      if (
        (event.key === "Enter" || event.key === " ") &&
        event.target === featuredCard
      ) {
        event.preventDefault();
        openProjectModal();
      }
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener("click", (event) => {
      if (event.target === projectModal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && projectModal && !projectModal.hidden) {
      closeProjectModal();
    }
  });

  /* ---------- 12. CONTACT FORM VALIDATION ---------- */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const charCount = document.getElementById("char-count");

  if (contactForm) {
    const fields = {
      name: document.getElementById("name"),
      email: document.getElementById("email"),
      subject: document.getElementById("subject"),
      message: document.getElementById("message"),
    };

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldState(input, errorMessage) {
      if (!input) return true;
      const group = input.closest(".form-group");
      const errorEl = document.getElementById(`${input.id}-error`);

      if (errorMessage) {
        group?.classList.add("has-error");
        group?.classList.remove("is-valid");
        input.setAttribute("aria-invalid", "true");
        if (errorEl) errorEl.textContent = errorMessage;
        return false;
      }

      group?.classList.remove("has-error");
      group?.classList.add("is-valid");
      input.setAttribute("aria-invalid", "false");
      if (errorEl) errorEl.textContent = "";
      return true;
    }

    function validateField(key) {
      const input = fields[key];
      if (!input) return true;
      const value = input.value.trim();

      switch (key) {
        case "name":
          if (!value) return setFieldState(input, "Please enter your name.");
          if (value.length < 2) {
            return setFieldState(input, "Name must be at least 2 characters.");
          }
          return setFieldState(input, "");

        case "email":
          if (!value) return setFieldState(input, "Please enter your email address.");
          if (!emailRegex.test(value)) {
            return setFieldState(input, "Please enter a valid email address.");
          }
          return setFieldState(input, "");

        case "subject":
          if (!value) return setFieldState(input, "Please enter a subject.");
          if (value.length < 3) {
            return setFieldState(input, "Subject must be at least 3 characters.");
          }
          return setFieldState(input, "");

        case "message":
          if (!value) return setFieldState(input, "Please write a brief message.");
          if (value.length < 10) {
            return setFieldState(
              input,
              "Message should be at least 10 characters long."
            );
          }
          return setFieldState(input, "");

        default:
          return true;
      }
    }

    // Live validation feedback
    Object.keys(fields).forEach((key) => {
      const input = fields[key];
      if (!input) return;

      input.addEventListener("blur", () => validateField(key));
      input.addEventListener("input", () => {
        if (key === "message" && charCount) {
          charCount.textContent = `${input.value.length} / 1000`;
        }
        const group = input.closest(".form-group");
        if (group?.classList.contains("has-error")) {
          validateField(key);
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const results = Object.keys(fields).map((key) => validateField(key));
      const allValid = results.every(Boolean);

      if (!allValid) {
        if (formStatus) {
          formStatus.className = "form-status error";
          formStatus.textContent =
            "Please fix the highlighted fields before submitting.";
        }
        const firstInvalid = Object.values(fields).find(
          (el) => el && el.getAttribute("aria-invalid") === "true"
        );
        firstInvalid?.focus();
        return;
      }

      if (formStatus) {
        formStatus.className = "form-status success";
        formStatus.textContent =
          "Validation successful! Your message looks ready. Connect Formspree, EmailJS, or your backend endpoint to deliver messages directly to your inbox.";
      }

      showToast(
        "Form Validated (Demo Mode)",
        "No message was sent externally because no email backend is connected yet."
      );

      contactForm.reset();
      if (charCount) charCount.textContent = "0 / 1000";
      Object.values(fields).forEach((input) => {
        if (!input) return;
        input.closest(".form-group")?.classList.remove("is-valid", "has-error");
        input.removeAttribute("aria-invalid");
      });
    });
  }
});

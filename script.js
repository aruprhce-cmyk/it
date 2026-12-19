/**
 * Arup Das - CV Website
 * Handles navigation, scroll interactions, animations, and contact form.
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const skillFills = Array.from(document.querySelectorAll('.skill-fill[data-width]'));
  const printBtn = document.getElementById('print-btn');
  const backToTopBtn = document.getElementById('back-to-top');
  const contactForm = document.getElementById('contact-form');
  const feedbackEl = document.getElementById('form-feedback');
  const yearEl = document.getElementById('current-year');

  /* --------------------------
   * Current Year
   * -------------------------- */
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }

  /* --------------------------
   * Header Scroll State
   * -------------------------- */
  const updateHeader = () => {
    if (!header) return;
    const isScrolled = window.scrollY > 10;
    header.classList.toggle('scrolled', isScrolled);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* --------------------------
   * Mobile Menu
   * -------------------------- */
  const openMenu = () => {
    if (!menuToggle || !mainNav) return;
    menuToggle.classList.add('active');
    mainNav.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  };

  const closeMenu = () => {
    if (!menuToggle || !mainNav) return;
    menuToggle.classList.remove('active');
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  };

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.contains('open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Close menu when a nav link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('open')) {
        closeMenu();
        menuToggle.focus();
      }
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!mainNav.classList.contains('open')) return;
      const target = e.target;
      if (!(target instanceof Node)) return;
      const clickedInsideNav = mainNav.contains(target);
      const clickedToggle = menuToggle.contains(target);
      if (!clickedInsideNav && !clickedToggle) {
        closeMenu();
      }
    });

    // Reset menu state on resize to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 980) {
          closeMenu();
        }
      }, 100);
    });
  }

  /* --------------------------
   * Smooth Scroll with Header Offset
   * -------------------------- */
  const getHeaderOffset = () => {
    if (!header) return 0;
    return header.offsetHeight + 20;
  };

  const smoothScrollToTarget = (targetSelector) => {
    const target = document.querySelector(targetSelector);
    if (!target) return;

    const headerOffset = getHeaderOffset();
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: Math.max(targetTop, 0),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  };

  // Apply to in-page anchor links (including brand and scroll indicator)
  document.addEventListener('click', (e) => {
    const link = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    smoothScrollToTarget(href);

    // Update hash without default jump
    history.pushState(null, '', href);
  });

  /* --------------------------
   * Active Navigation Link on Scroll
   * -------------------------- */
  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      const isActive = href === `#${sectionId}`;
      link.classList.toggle('active', isActive);
    });
  };

  const updateActiveSection = () => {
    if (sections.length === 0) return;

    const offset = getHeaderOffset() + 80;
    let currentId = '';

    sections.forEach((section) => {
      const top = section.offsetTop - offset;
      const bottom = top + section.offsetHeight;
      if (window.scrollY >= top && window.scrollY < bottom) {
        currentId = section.id;
      }
    });

    // If near bottom of page, highlight contact
    const nearBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 60;
    if (nearBottom && sections.length > 0) {
      currentId = sections[sections.length - 1].id;
    }

    if (currentId) {
      setActiveLink(currentId);
    }
  };

  window.addEventListener('scroll', updateActiveSection, { passive: true });
  window.addEventListener('load', updateActiveSection);
  updateActiveSection();

  /* --------------------------
   * Reveal on Scroll
   * -------------------------- */
  const showReveal = (el) => {
    el.classList.add('visible');
  };

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showReveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback: show everything
    revealElements.forEach(showReveal);
  }

  /* --------------------------
   * Skill Bars Animation
   * -------------------------- */
  const animateSkillBar = (bar) => {
    const width = bar.getAttribute('data-width');
    if (!width) return;
    bar.style.width = width + '%';
  };

  if ('IntersectionObserver' in window) {
    const skillObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateSkillBar(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.35
      }
    );

    skillFills.forEach((bar) => skillObserver.observe(bar));
  } else {
    skillFills.forEach(animateSkillBar);
  }

  /* --------------------------
   * Print / Download CV
   * -------------------------- */
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  /* --------------------------
   * Back to Top
   * -------------------------- */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* --------------------------
   * Contact Form (mailto)
   * -------------------------- */
  const showFeedback = (message, type) => {
    if (!feedbackEl) return;
    feedbackEl.textContent = message;
    feedbackEl.className = 'form-feedback ' + (type || '');
  };

  const clearFeedback = () => {
    if (!feedbackEl) return;
    feedbackEl.textContent = '';
    feedbackEl.className = 'form-feedback';
  };

  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  if (contactForm) {
    const inputs = Array.from(contactForm.querySelectorAll('input, textarea'));

    // Clear error state on input
    inputs.forEach((input) => {
      input.addEventListener('input', () => {
        input.classList.remove('input-error');
        clearFeedback();
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFeedback();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const subjectInput = document.getElementById('contact-subject');
      const messageInput = document.getElementById('contact-message');

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const subject = subjectInput ? subjectInput.value.trim() : '';
      const message = messageInput ? messageInput.value.trim() : '';

      // Reset error classes
      [nameInput, emailInput, subjectInput, messageInput].forEach((el) => {
        if (el) el.classList.remove('input-error');
      });

      // Validation
      if (!name) {
        if (nameInput) nameInput.classList.add('input-error');
        showFeedback('Please enter your name.', 'error');
        if (nameInput) nameInput.focus();
        return;
      }

      if (!email) {
        if (emailInput) emailInput.classList.add('input-error');
        showFeedback('Please enter your email address.', 'error');
        if (emailInput) emailInput.focus();
        return;
      }

      if (!isValidEmail(email)) {
        if (emailInput) emailInput.classList.add('input-error');
        showFeedback('Please enter a valid email address.', 'error');
        if (emailInput) emailInput.focus();
        return;
      }

      if (!subject) {
        if (subjectInput) subjectInput.classList.add('input-error');
        showFeedback('Please enter a subject.', 'error');
        if (subjectInput) subjectInput.focus();
        return;
      }

      if (!message) {
        if (messageInput) messageInput.classList.add('input-error');
        showFeedback('Please enter your message.', 'error');
        if (messageInput) messageInput.focus();
        return;
      }

      // Build mailto link
      const recipient = 'arup.das@email.com';
      const mailSubject = subject;
      const mailBody =
        `Hello Arup,\n\n` +
        `${message}\n\n` +
        `---\n` +
        `Name: ${name}\n` +
        `Email: ${email}`;

      const mailtoUrl =
        `mailto:${encodeURIComponent(recipient)}` +
        `?subject=${encodeURIComponent(mailSubject)}` +
        `&body=${encodeURIComponent(mailBody)}`;

      showFeedback('Opening your email app...', 'success');

      // Use window.location for better compatibility
      window.location.href = mailtoUrl;

      // Optionally reset the form after a short delay
      setTimeout(() => {
        contactForm.reset();
        clearFeedback();
      }, 1500);
    });
  }
});

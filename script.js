/* ============================================================
   SOUHAIB AZIZ – PORTFOLIO JAVASCRIPT
   Features:
     1. Sticky navbar shadow on scroll
     2. Active nav link highlight on scroll (IntersectionObserver)
     3. Mobile hamburger menu toggle
     4. Dark / Light theme toggle
     5. Scroll-to-top button visibility
     6. Scroll-reveal animations (IntersectionObserver)
     7. Skill bar fill animations
     8. Contact form validation
     9. Footer year auto-update
   ============================================================ */

// ── Wait for DOM to be fully ready ─────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  /* ======================================================
     1. ELEMENT REFERENCES
  ====================================================== */
  const navbar       = document.getElementById('navbar');
  const navLinks     = document.getElementById('navLinks');
  const navLinkItems = document.querySelectorAll('.nav-link');
  const hamburger    = document.getElementById('hamburger');
  const themeToggle  = document.getElementById('themeToggle');
  const themeIcon    = document.getElementById('themeIcon');
  const scrollTopBtn = document.getElementById('scrollTop');
  const yearSpan     = document.getElementById('year');
  const sections     = document.querySelectorAll('section[id]');
  const revealItems  = document.querySelectorAll('.reveal');
  const skillFills   = document.querySelectorAll('.skill-bar-fill');
  const contactForm  = document.getElementById('contactForm');


  /* ======================================================
     2. FOOTER YEAR – auto-update
  ====================================================== */
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }


  /* ======================================================
     3. NAVBAR – shadow on scroll
  ====================================================== */
  const handleNavbarScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });


  /* ======================================================
     4. ACTIVE NAV LINK – highlight current section
     Uses IntersectionObserver for performance.
  ====================================================== */
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Remove active from all links
          navLinkItems.forEach((link) => link.classList.remove('active'));
          // Add active to matching link
          const id = entry.target.getAttribute('id');
          const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    {
      // Trigger when section reaches ~25% from top
      rootMargin: '-25% 0px -70% 0px',
    }
  );

  sections.forEach((section) => sectionObserver.observe(section));


  /* ======================================================
     5. HAMBURGER MENU – mobile toggle
  ====================================================== */
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  navLinkItems.forEach((link) => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });


  /* ======================================================
     6. DARK / LIGHT THEME TOGGLE
  ====================================================== */
  // Load saved preference from localStorage (or default to 'dark')
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    updateThemeIcon(next);
  });

  // Helper: swap icon between sun and moon
  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      themeIcon.className = 'fas fa-sun';   // show sun icon when in dark mode
    } else {
      themeIcon.className = 'fas fa-moon';  // show moon icon when in light mode
    }
  }


  /* ======================================================
     7. SCROLL-TO-TOP BUTTON
  ====================================================== */
  const handleScrollTop = () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  };
  window.addEventListener('scroll', handleScrollTop, { passive: true });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ======================================================
     8. SCROLL-REVEAL ANIMATIONS
     Adds .visible class when element enters viewport.
  ====================================================== */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after reveal (plays once)
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));


  /* ======================================================
     9. SKILL BAR FILL ANIMATION
     Bars animate to their data-width value when visible.
  ====================================================== */
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const bar      = entry.target;
          const targetW  = bar.getAttribute('data-width');
          // Small delay so it animates after section is visible
          setTimeout(() => {
            bar.style.width = targetW + '%';
          }, 200);
          skillObserver.unobserve(bar);
        }
      });
    },
    { threshold: 0.5 }
  );

  skillFills.forEach((fill) => skillObserver.observe(fill));


  /* ======================================================
     10. CONTACT FORM VALIDATION
  ====================================================== */
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // prevent actual page reload

      // Get field references
      const nameInput    = document.getElementById('name');
      const emailInput   = document.getElementById('email');
      const messageInput = document.getElementById('message');
      const nameError    = document.getElementById('nameError');
      const emailError   = document.getElementById('emailError');
      const messageError = document.getElementById('messageError');
      const formSuccess  = document.getElementById('formSuccess');

      // Clear previous states
      clearField(nameInput,    nameError);
      clearField(emailInput,   emailError);
      clearField(messageInput, messageError);
      formSuccess.style.display = 'none';

      let isValid = true;

      // Validate Name
      if (nameInput.value.trim().length < 2) {
        showError(nameInput, nameError, 'Please enter your full name (min 2 characters).');
        isValid = false;
      } else {
        showSuccess(nameInput);
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailInput.value.trim())) {
        showError(emailInput, emailError, 'Please enter a valid email address.');
        isValid = false;
      } else {
        showSuccess(emailInput);
      }

      // Validate Message
      if (messageInput.value.trim().length < 10) {
        showError(messageInput, messageError, 'Message must be at least 10 characters long.');
        isValid = false;
      } else {
        showSuccess(messageInput);
      }

      // If all valid – simulate submission
      if (isValid) {
        // In a real project, replace this with a fetch/AJAX call to a backend or
        // a service like EmailJS / Formspree.
        formSuccess.style.display = 'block';
        contactForm.reset();

        // Remove success styles after reset
        setTimeout(() => {
          [nameInput, emailInput, messageInput].forEach((f) => {
            f.classList.remove('success');
          });
        }, 100);

        // Hide success message after 5 seconds
        setTimeout(() => {
          formSuccess.style.display = 'none';
        }, 5000);
      }
    });

    // Real-time inline validation on blur
    ['name', 'email', 'message'].forEach((id) => {
      const field = document.getElementById(id);
      field.addEventListener('blur', () => {
        if (field.value.trim()) {
          validateField(field);
        }
      });
    });
  }

  /* ── Helper functions for form validation ──────────────── */

  // Display an error state
  function showError(field, errorSpan, message) {
    field.classList.remove('success');
    field.classList.add('error');
    errorSpan.textContent = message;
  }

  // Display a success state
  function showSuccess(field) {
    field.classList.remove('error');
    field.classList.add('success');
  }

  // Clear a field's state
  function clearField(field, errorSpan) {
    field.classList.remove('error', 'success');
    if (errorSpan) errorSpan.textContent = '';
  }

  // Validate individual field on blur
  function validateField(field) {
    const id = field.id;
    if (id === 'name') {
      const err = document.getElementById('nameError');
      if (field.value.trim().length < 2) {
        showError(field, err, 'Name must be at least 2 characters.');
      } else {
        showSuccess(field);
        err.textContent = '';
      }
    }
    if (id === 'email') {
      const err = document.getElementById('emailError');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value.trim())) {
        showError(field, err, 'Enter a valid email address.');
      } else {
        showSuccess(field);
        err.textContent = '';
      }
    }
    if (id === 'message') {
      const err = document.getElementById('messageError');
      if (field.value.trim().length < 10) {
        showError(field, err, 'Message must be at least 10 characters.');
      } else {
        showSuccess(field);
        err.textContent = '';
      }
    }
  }

}); // end DOMContentLoaded

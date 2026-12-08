/* ==========================================================================
   MONIJ BHATTI PORTFOLIO & RESUME - MAIN JAVASCRIPT
   Modern UI Interactions, Navigation, Resume Modal, Lightbox & Filtering
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Typing Animation ---
  const typingElement = document.querySelector(".typing-text");
  if (typingElement && typeof Typed !== "undefined") {
    new Typed(".typing-text", {
      strings: [
        "PHP & WordPress Developer"
      ],
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 1800,
      loop: true
    });
  }

  // --- 2. Single Page Navigation System ---
  const navLinks = document.querySelectorAll(".nav li a, .mobile-bottom-nav-link");
  const sections = document.querySelectorAll(".section");
  const aside = document.querySelector(".aside");
  const navToggler = document.querySelector(".nav-toggler");

  function navigateTo(targetId) {
    if (!targetId) return;
    
    // Normalize targetId
    const cleanId = targetId.replace("#", "");
    const targetSection = document.getElementById(cleanId);
    if (!targetSection) return;

    // Update active section
    sections.forEach(sec => sec.classList.remove("active"));
    targetSection.classList.add("active");

    // Update active nav link
    navLinks.forEach(link => {
      const href = link.getAttribute("href").replace("#", "");
      if (href === cleanId) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });

    // Close mobile nav if open
    if (aside && aside.classList.contains("open")) {
      aside.classList.remove("open");
      if (navToggler) navToggler.classList.remove("open");
    }

    // Scroll to top of section
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      navigateTo(targetId);
      history.pushState(null, null, targetId);
    });
  });

  // Handle generic section links (e.g. "Hire Me", "Explore My Work")
  document.querySelectorAll("[data-navigate]").forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      const targetId = btn.getAttribute("data-navigate");
      navigateTo(targetId);
      history.pushState(null, null, targetId);
    });
  });

  // Mobile Nav Toggler
  if (navToggler && aside) {
    navToggler.addEventListener("click", () => {
      aside.classList.toggle("open");
      navToggler.classList.toggle("open");
    });

    // Close mobile nav on outside click
    document.addEventListener("click", e => {
      if (
        aside.classList.contains("open") &&
        !aside.contains(e.target) &&
        !navToggler.contains(e.target)
      ) {
        aside.classList.remove("open");
        navToggler.classList.remove("open");
      }
    });
  }

  // Handle deep-linking on initial load
  if (window.location.hash) {
    navigateTo(window.location.hash);
  }

  // --- 3. Resume Sub-Tabs (Education / Experience / Skills) ---
  const tabBtns = document.querySelectorAll(".resume-tab-btn");
  const tabPanes = document.querySelectorAll(".resume-tab-pane");

  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      tabPanes.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      const targetTab = btn.getAttribute("data-tab");
      const targetPane = document.getElementById(targetTab);
      if (targetPane) {
        targetPane.classList.add("active");
      }
    });
  });

  // --- 3b. Experience & Expertise Section Filter ---
  const expFilterBtns = document.querySelectorAll(".exp-filter-btn");
  const expBlocks = document.querySelectorAll(".exp-block");

  expFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      expFilterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-exp-filter");
      expBlocks.forEach(block => {
        const blockType = block.getAttribute("data-exp-block");
        if (filterVal === "all" || blockType === filterVal) {
          block.style.display = "block";
        } else {
          block.style.display = "none";
        }
      });
    });
  });

  // --- 4. Portfolio / Certificate Category Filtering ---
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioCards = document.querySelectorAll(".portfolio-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-filter");

      portfolioCards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filterVal === "all" || category === filterVal) {
          card.style.display = "flex";
          card.style.animation = "fadeSlideUp 0.35s ease forwards";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // --- 5. Interactive Lightbox Viewer ---
  const lightbox = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxSubtitle = document.getElementById("lightbox-subtitle");
  const lightboxClose = document.getElementById("lightbox-close");

  window.openLightbox = function(cardElement) {
    if (!lightbox) return;
    const img = cardElement.querySelector("img");
    const title = cardElement.querySelector(".portfolio-item-title");
    const meta = cardElement.querySelector(".portfolio-meta span:first-child");
    const cat = cardElement.querySelector(".portfolio-category-tag");

    if (img && lightboxImg) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || "Certificate preview";
    }
    if (title && lightboxTitle) {
      lightboxTitle.textContent = title.textContent.trim();
    }
    if (lightboxSubtitle) {
      const catText = cat ? cat.textContent.trim() : "";
      const metaText = meta ? meta.textContent.trim() : "";
      lightboxSubtitle.textContent = [catText, metaText].filter(Boolean).join(" • ");
    }

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", e => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("active");
    document.body.style.overflow = "auto";
  }

  // --- 6. Full Interactive & Printable Resume Modal ---
  const resumeModal = document.getElementById("resume-modal");
  const openResumeBtns = document.querySelectorAll(".btn-open-resume");
  const closeResumeBtn = document.getElementById("close-resume-modal");
  const printResumeBtn = document.getElementById("btn-print-resume");

  openResumeBtns.forEach(btn => {
    btn.addEventListener("click", e => {
      e.preventDefault();
      if (resumeModal) {
        resumeModal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });

  if (closeResumeBtn) {
    closeResumeBtn.addEventListener("click", closeResume);
  }
  if (resumeModal) {
    resumeModal.addEventListener("click", e => {
      if (e.target === resumeModal) closeResume();
    });
  }

  function closeResume() {
    if (!resumeModal) return;
    resumeModal.classList.remove("active");
    document.body.style.overflow = "auto";
  }

  if (printResumeBtn) {
    printResumeBtn.addEventListener("click", () => {
      const originalTitle = document.title;
      document.title = "Monij_Bhatti_PHP_WordPress_Developer_CV";
      showToast("Tip: Choose 'Save as PDF' in print dialog to keep clickable links.", "info");

      const restoreTitle = () => {
        document.title = originalTitle;
      };

      window.addEventListener("afterprint", restoreTitle, { once: true });
      window.print();
      setTimeout(restoreTitle, 1000);
    });
  }

  // Escape key closes modals
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeLightbox();
      closeResume();
    }
  });

  // --- 7. Toast Message Notification Utility ---
  const toast = document.getElementById("toast-msg");
  const toastText = document.getElementById("toast-text");
  const toastIcon = toast ? toast.querySelector("i") : null;
  let toastTimer = null;

  function showToast(message, type = "success") {
    if (!toast) return;

    // Reset status classes
    toast.classList.remove("toast-success", "toast-error", "toast-info");

    // Dynamic icon and type styling
    if (toastIcon) {
      toastIcon.className = "";
      if (type === "error") {
        toast.classList.add("toast-error");
        toastIcon.className = "fa-solid fa-circle-exclamation";
      } else if (type === "info") {
        toast.classList.add("toast-info");
        toastIcon.className = "fa-solid fa-circle-info";
      } else {
        toast.classList.add("toast-success");
        toastIcon.className = "fa-solid fa-circle-check";
      }
    }

    if (toastText) toastText.textContent = message;

    toast.classList.add("show");

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3800);
  }

  // --- 8. Copy to Clipboard Utility ---
  document.querySelectorAll(".copy-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const textToCopy = btn.getAttribute("data-copy");
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: ${textToCopy}`);
        }).catch(() => {
          showToast("Copied to clipboard!");
        });
      }
    });
  });

  // --- 9. Pure JavaScript Contact Form Validation ---
  // --- 9. Pure JavaScript Contact Form Validation with Full Security & XSS Protection ---
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    const nameInput = document.getElementById("form-name");
    const emailInput = document.getElementById("form-email");
    const subjectInput = document.getElementById("form-subject");
    const messageInput = document.getElementById("form-message");
    const botCheckInput = document.getElementById("form-bot-check");
    const submitBtn = document.getElementById("contact-submit-btn");

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const subjectError = document.getElementById("subject-error");
    const messageError = document.getElementById("message-error");

    let lastSubmissionTime = 0;
    const SUBMISSION_COOLDOWN_MS = 3000; // 3 second rate-limit cooldown

    // Security Helper: Check for XSS and code injection patterns
    function containsMaliciousPayload(str) {
      if (!str || typeof str !== "string") return false;
      const xssRegex = /(<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>|javascript:|data:text\/html|vbscript:|on\w+\s*=|<\s*img[^>]+onerror|alert\s*\(|eval\s*\(|<\s*iframe|<\s*object|<\s*embed)/i;
      return xssRegex.test(str);
    }

    // Security Helper: Strip CRLF to prevent Email Header Injection
    function sanitizeHeaderField(str) {
      if (!str || typeof str !== "string") return "";
      return str.replace(/[\r\n\t]/g, " ").replace(/\s+/g, " ").trim();
    }

    // Security Helper: HTML Entity Encoding
    function escapeHtml(str) {
      if (!str || typeof str !== "string") return "";
      return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    // Helper: Mark field invalid (Uses SAFE DOM Node creation to prevent DOM XSS)
    function setFieldError(input, errorElement, message) {
      if (!input || !errorElement) return false;
      input.classList.add("is-invalid");
      input.classList.remove("is-valid");

      // Safely clear and build DOM - NEVER assign unsanitized innerHTML
      errorElement.textContent = "";
      const icon = document.createElement("i");
      icon.className = "fa-solid fa-circle-exclamation";
      errorElement.appendChild(icon);
      errorElement.appendChild(document.createTextNode(" " + message));
      errorElement.classList.add("show");
      return false;
    }

    // Helper: Mark field valid
    function setFieldSuccess(input, errorElement) {
      if (!input || !errorElement) return true;
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
      errorElement.textContent = "";
      errorElement.classList.remove("show");
      return true;
    }

    // Individual Field Validators with Strict Security Sanitization
    function validateName() {
      const val = nameInput.value.trim();
      if (!val) {
        return setFieldError(nameInput, nameError, "Full name is required.");
      }
      if (val.length < 2) {
        return setFieldError(nameInput, nameError, "Name must be at least 2 characters.");
      }
      if (val.length > 80) {
        return setFieldError(nameInput, nameError, "Name cannot exceed 80 characters.");
      }
      if (containsMaliciousPayload(val)) {
        return setFieldError(nameInput, nameError, "Invalid or potentially unsafe characters detected.");
      }
      const nameRegex = /^[a-zA-Z\s.'-]+$/;
      if (!nameRegex.test(val)) {
        return setFieldError(nameInput, nameError, "Please enter a valid name (letters only).");
      }
      return setFieldSuccess(nameInput, nameError);
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      if (!val) {
        return setFieldError(emailInput, emailError, "Email address is required.");
      }
      if (val.length > 100) {
        return setFieldError(emailInput, emailError, "Email cannot exceed 100 characters.");
      }
      if (containsMaliciousPayload(val) || /[\r\n\t<>]/.test(val)) {
        return setFieldError(emailInput, emailError, "Invalid characters detected in email.");
      }
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(val)) {
        return setFieldError(emailInput, emailError, "Please enter a valid email address (e.g. name@example.com).");
      }
      return setFieldSuccess(emailInput, emailError);
    }

    function validateSubject() {
      const val = subjectInput ? subjectInput.value.trim() : "";
      if (!val) {
        return setFieldError(subjectInput, subjectError, "Subject is required.");
      }
      if (val.length < 3) {
        return setFieldError(subjectInput, subjectError, "Subject must be at least 3 characters.");
      }
      if (val.length > 150) {
        return setFieldError(subjectInput, subjectError, "Subject cannot exceed 150 characters.");
      }
      if (containsMaliciousPayload(val)) {
        return setFieldError(subjectInput, subjectError, "Potentially unsafe scripting characters detected.");
      }
      return setFieldSuccess(subjectInput, subjectError);
    }

    function validateMessage() {
      const val = messageInput.value.trim();
      if (!val) {
        return setFieldError(messageInput, messageError, "Message is required.");
      }
      if (val.length < 10) {
        return setFieldError(messageInput, messageError, `Message is too short (${val.length}/10 min characters).`);
      }
      if (val.length > 2000) {
        return setFieldError(messageInput, messageError, "Message exceeds 2000 character limit.");
      }
      if (containsMaliciousPayload(val)) {
        return setFieldError(messageInput, messageError, "Potentially unsafe scripting tags detected in message.");
      }
      return setFieldSuccess(messageInput, messageError);
    }

    // Real-time Listeners
    if (nameInput) {
      nameInput.addEventListener("input", () => {
        if (nameInput.classList.contains("is-invalid") || nameInput.value.trim().length >= 2) validateName();
      });
      nameInput.addEventListener("blur", validateName);
    }

    if (emailInput) {
      emailInput.addEventListener("input", () => {
        if (emailInput.classList.contains("is-invalid") || emailInput.value.trim().includes("@")) validateEmail();
      });
      emailInput.addEventListener("blur", validateEmail);
    }

    if (subjectInput) {
      subjectInput.addEventListener("input", () => {
        if (subjectInput.classList.contains("is-invalid") || subjectInput.value.trim().length >= 3) validateSubject();
      });
      subjectInput.addEventListener("blur", validateSubject);
    }

    if (messageInput) {
      messageInput.addEventListener("input", () => {
        if (messageInput.classList.contains("is-invalid") || messageInput.value.trim().length >= 10) validateMessage();
      });
      messageInput.addEventListener("blur", validateMessage);
    }

    // Form Submit Handler with Comprehensive Protection
    contactForm.addEventListener("submit", e => {
      e.preventDefault();

      // Anti-Spam Honeypot Verification
      if (botCheckInput && botCheckInput.value.trim() !== "") {
        console.warn("Spam bot submission blocked via honeypot trap.");
        showToast("Submission rejected.", "error");
        return;
      }

      // Rate Limiting Cooldown Check
      const now = Date.now();
      if (now - lastSubmissionTime < SUBMISSION_COOLDOWN_MS) {
        showToast("Please wait a moment before sending another message.", "info");
        return;
      }

      // Run All Validations
      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isSubjectValid = validateSubject();
      const isMessageValid = validateMessage();

      const isFormValid = isNameValid && isEmailValid && isSubjectValid && isMessageValid;

      if (!isFormValid) {
        showToast("Please correct the highlighted fields before sending.", "error");
        const firstInvalid = contactForm.querySelector(".form-control.is-invalid");
        if (firstInvalid) {
          firstInvalid.focus();
          firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      // Sanitize all values against Header Injection and XSS
      const safeName = sanitizeHeaderField(nameInput.value);
      const safeEmail = sanitizeHeaderField(emailInput.value);
      const safeSubject = sanitizeHeaderField(subjectInput.value);
      const safeMessage = messageInput.value.trim();

      lastSubmissionTime = now;

      // Button Feedback
      const originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>Preparing Email...</span>`;
      }

      showToast("Message verified! Opening your email client...", "success");

      setTimeout(() => {
        const mailtoLink = `mailto:monijbhatti555@gmail.com?subject=${encodeURIComponent(
          safeSubject + " - from " + safeName
        )}&body=${encodeURIComponent(
          `Sender Name: ${safeName}\nSender Email: ${safeEmail}\n\nMessage:\n${safeMessage}`
        )}`;

        window.location.href = mailtoLink;

        // Reset form and UI state safely
        contactForm.reset();
        [nameInput, emailInput, subjectInput, messageInput].forEach(inp => {
          if (inp) inp.classList.remove("is-valid", "is-invalid");
        });
        [nameError, emailError, subjectError, messageError].forEach(err => {
          if (err) {
            err.textContent = "";
            err.classList.remove("show");
          }
        });

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;
        }
      }, 700);
    });
  }
});

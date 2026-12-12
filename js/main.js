/* =========================================
   Modise Mabule Inc &mdash; Interactive Script
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initScrollEffects();
  initCounters();
  initServiceFilters();
  initFaqAccordion();
  initMatterAdvisor();
  initConsultationForm();
  injectFloatingControls();
  updateFooterYear();
});

/* 1. Responsive Mobile Menu */
function initNavigation() {
  const toggleBtn = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.textContent = isOpen ? "✕" : "☰";
    });

    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !toggleBtn.contains(e.target)) {
        navLinks.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.textContent = "☰";
      }
    });
  }
}

/* 2. Sticky Header Shadow & Scroll-Reveal */
function initScrollEffects() {
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 20);
    }
    const topBtn = document.querySelector(".float-top");
    if (topBtn) {
      topBtn.classList.toggle("visible", window.scrollY > 360);
    }
  });

  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }
}

/* 3. Animated Trust Counters */
function initCounters() {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute("data-counter"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1200;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const current = Math.floor(progress * target);
      el.textContent = `${current}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => observer.observe(c));
  } else {
    counters.forEach(animateCounter);
  }
}

/* 4. Interactive Practice Area Filter (services.html) */
function initServiceFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const serviceCards = document.querySelectorAll(".service-card");

  if (!filterButtons.length || !serviceCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.getAttribute("data-filter");

      serviceCards.forEach((card) => {
        const cardCat = card.getAttribute("data-category");
        if (category === "all" || cardCat === category) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

/* 5. Interactive FAQ Accordion (why-us.html) */
function initFaqAccordion() {
  const items = document.querySelectorAll(".accordion-item");
  if (!items.length) return;

  items.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    header.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      items.forEach((i) => i.classList.remove("open"));
      if (!isOpen) {
        item.classList.add("open");
      }
    });
  });
}

/* 6. Interactive Client Readiness Guide (why-us.html) */
function initMatterAdvisor() {
  const selector = document.getElementById("matterGuideSelect");
  const output = document.getElementById("matterGuideOutput");
  if (!selector || !output) return;

  const guides = {
    dismissal: {
      title: "Unfair Dismissal / CCMA Referral",
      urgency: "High &mdash; 30-day statutory referral deadline from dismissal date.",
      docs: "Employment contract, disciplinary charge sheet, minutes/outcome of hearing, dismissal letter, and recent payslips.",
      action: "Schedule an urgent consultation immediately so pleadings or condonation applications are filed within statutory limits."
    },
    disciplinary: {
      title: "Employer Disciplinary Enquiry & HR Governance",
      urgency: "Immediate &mdash; Procedural fairness is critical before any sanction.",
      docs: "Company disciplinary code, employee contract, incident statements, and prior written warnings.",
      action: "Engage our chambers to chair or prosecute the internal hearing and safeguard your business against CCMA awards."
    },
    commercial: {
      title: "Commercial Contract Drafting / Review",
      urgency: "Standard &mdash; 2 to 5 business days depending on agreement complexity.",
      docs: "Term sheet or draft agreement, CIPC company details, scope of services, and commercial payment terms.",
      action: "Submit your draft or commercial terms for risk review, liability protection, and custom drafting."
    },
    litigation: {
      title: "Civil Dispute / High Court & Magistrates' Court",
      urgency: "Time-Sensitive &mdash; Court rules impose strict notice and plea deadlines.",
      docs: "Letters of demand, summons/pleadings received, invoices, contracts, and written correspondence.",
      action: "Book a consultation with Director Modise Mabule to evaluate merits, urgency, and litigation strategy."
    }
  };

  const renderGuide = (key) => {
    const data = guides[key];
    if (!data) return;
    output.innerHTML = `
      <h4>${data.title}</h4>
      <ul class="bullet-list">
        <li><strong>Statutory Urgency:</strong> ${data.urgency}</li>
        <li><strong>Documents to Prepare:</strong> ${data.docs}</li>
        <li><strong>Recommended Next Step:</strong> ${data.action}</li>
      </ul>
      <div style="margin-top: 1.25rem;">
        <a href="contact.html" class="btn btn-navy">Book Consultation for This Matter &rarr;</a>
      </div>
    `;
  };

  selector.addEventListener("change", (e) => renderGuide(e.target.value));
  renderGuide(selector.value);
}

/* 7. Smart Consultation Form & WhatsApp Handoff (contact.html) */
function initConsultationForm() {
  const form = document.getElementById("consultationForm");
  if (!form) return;

  const statusBox = document.getElementById("formStatus");
  const whatsappSendBtn = document.getElementById("whatsappSubmitBtn");

  const validateForm = () => {
    let valid = true;
    const requiredIds = ["name", "phone", "email", "matter", "message"];

    requiredIds.forEach((id) => {
      const input = document.getElementById(id);
      const err = document.getElementById(`${id}Error`);
      if (!input) return;

      const value = input.value.trim();
      let fieldValid = value.length > 0;

      if (id === "email" && fieldValid) {
        fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      }

      if (!fieldValid) {
        input.classList.add("invalid");
        if (err) err.classList.add("visible");
        valid = false;
      } else {
        input.classList.remove("invalid");
        if (err) err.classList.remove("visible");
      }
    });

    const popia = document.getElementById("popia");
    const popiaErr = document.getElementById("popiaError");
    if (popia && !popia.checked) {
      if (popiaErr) popiaErr.classList.add("visible");
      valid = false;
    } else if (popiaErr) {
      popiaErr.classList.remove("visible");
    }

    return valid;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const name = document.getElementById("name").value.trim();
    const company = document.getElementById("company").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const matter = document.getElementById("matter").value;
    const message = document.getElementById("message").value.trim();

    const subject = encodeURIComponent(`Legal Consultation Enquiry: ${matter} &mdash; ${name}`);
    const body = encodeURIComponent(
      `Good day Modise Mabule Inc,\n\n` +
        `Name: ${name}\n` +
        `Company/Organisation: ${company || "N/A"}\n` +
        `Phone: ${phone}\n` +
        `Email: ${email}\n` +
        `Practice Area: ${matter}\n\n` +
        `Summary of Matter:\n${message}\n`
    );

    if (statusBox) {
      statusBox.className = "form-status success";
      statusBox.textContent =
        "Thank you. Opening your email client to send directly to modise@modisemabuleinc.co.za.";
    }

    window.location.href = `mailto:modise@modisemabuleinc.co.za?subject=${subject}&body=${body}`;
  });

  if (whatsappSendBtn) {
    whatsappSendBtn.addEventListener("click", () => {
      if (!validateForm()) return;

      const name = document.getElementById("name").value.trim();
      const company = document.getElementById("company").value.trim();
      const matter = document.getElementById("matter").value;
      const message = document.getElementById("message").value.trim();

      const waText = encodeURIComponent(
        `Good day Modise Mabule Inc, I would like to book a consultation.\n\n` +
          `*Name:* ${name}\n` +
          `*Organisation:* ${company || "Individual"}\n` +
          `*Matter:* ${matter}\n` +
          `*Summary:* ${message}`
      );

      window.open(`https://wa.me/27826612075?text=${waText}`, "_blank", "noopener");
    });
  }
}

/* 8. Floating WhatsApp & Back-to-Top */
function injectFloatingControls() {
  const wrapper = document.createElement("div");
  wrapper.className = "floating-tools";
  wrapper.innerHTML = `
    <button class="float-btn float-top" aria-label="Back to top" title="Back to top">&uarr;</button>
    <a class="float-btn float-whatsapp" href="https://wa.me/27826612075?text=Good%20day%20Modise%20Mabule%20Inc%2C%20I%20would%20like%20to%20enquire%20about%20a%20legal%20consultation." target="_blank" rel="noopener">
      <span>WhatsApp Chambers</span>
    </a>
  `;
  document.body.appendChild(wrapper);

  const topBtn = wrapper.querySelector(".float-top");
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* 9. Dynamic Year */
function updateFooterYear() {
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}
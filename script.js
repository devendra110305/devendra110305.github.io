const PROJECT_DETAILS = {
  "interview-coach": {
    badge: "GenAI · RAG Pipeline",
    title: "AI Interview Coach — Resume-Personalized Question Generation",
    summary:
      "Built during the GenAI & Prompt Engineering internship at Datavalley India Pvt. Ltd. Upgraded a static question-bank interview coach into a resume-aware system powered by Retrieval-Augmented Generation (RAG) and tailored LLM prompting.",
    highlights: [
      "Implemented resume-parsing logic to extract technical skills, tools, and domain context from candidate profiles.",
      "Connected extracted candidate skills to a RAG retrieval pipeline so retrieved knowledge aligns with individual expertise.",
      "Engineered structured prompts to improve question depth, accuracy, and relevance across technical interviews."
    ],
    tags: ["Python", "RAG", "LLMs", "Prompt Engineering", "Resume Parsing"],
    link: ""
  },
  "emotion-detection": {
    badge: "Computer Vision · OpenCV",
    title: "Real-Time Emotion Detection System",
    summary:
      "A Python desktop application for live facial expression recognition from webcam streams, featuring an interactive Tkinter GUI and an optimized frame-processing loop for smooth real-time predictions.",
    highlights: [
      "Captured and processed live webcam frames using OpenCV image-processing pipelines.",
      "Classified facial expressions across multiple emotion categories with low-latency inference.",
      "Designed an interactive Tkinter interface to display live video feeds and predicted emotion states clearly."
    ],
    tags: ["Python", "OpenCV", "Computer Vision", "NumPy", "Tkinter"],
    link: "https://github.com/devendra110305/emotion-detection-system"
  },
  "iot-telemetry": {
    badge: "IoT · Web Telemetry",
    title: "IoT Sensor Monitoring & Web Dashboard",
    summary:
      "Hardware-to-web prototype built during the internship at Vishishta Innovators Pvt. Ltd., combining embedded sensor acquisition with wireless alerts and responsive web visualization.",
    highlights: [
      "Built sensor prototypes with Arduino for real-time environmental/telemetry data acquisition.",
      "Integrated the ESP8266 Wi-Fi module to transmit readings and trigger remote monitoring alerts.",
      "Created responsive web interfaces to visualize live project metrics and debugged system modules end to end."
    ],
    tags: ["Arduino", "ESP8266", "HTML / CSS", "Responsive UI", "IoT"],
    link: ""
  }
};

// Footer year
const yearEl = document.getElementById("current-year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Progressive scroll-reveal when reduced motion is not preferred
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-reveal-ready");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

  const revealSectionByHash = (hash) => {
    if (!hash || !hash.startsWith("#")) return;
    const target = document.querySelector(hash);
    target?.querySelectorAll("[data-reveal]").forEach((el) => {
      el.classList.add("is-visible");
      revealObserver.unobserve(el);
    });
  };

  window.addEventListener("hashchange", () => revealSectionByHash(window.location.hash));
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => revealSectionByHash(link.getAttribute("href")));
  });
}

// Active nav link highlight
const navLinks = [...document.querySelectorAll(".site-nav a")];
const observedSections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = `#${entry.target.id}`;
        for (const link of navLinks) {
          if (link.getAttribute("href") === id) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        }
      }
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  observedSections.forEach((section) => navObserver.observe(section));
}

// Light-dismiss fallback for browsers without native dialog closedby
if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
    let pressedOutside = false;
    dialog.addEventListener("pointerdown", (e) => {
      pressedOutside = outside(e, dialog);
    });
    dialog.addEventListener("pointerup", (e) => {
      if (pressedOutside && outside(e, dialog)) dialog.close();
    });
  }
}

// Mobile navigation dialog
const mobileNavDialog = document.getElementById("mobile-nav-dialog");
const openMobileNavBtn = document.getElementById("open-mobile-nav");

if (mobileNavDialog && openMobileNavBtn) {
  openMobileNavBtn.addEventListener("click", () => {
    openMobileNavBtn.setAttribute("aria-expanded", "true");
    mobileNavDialog.showModal();
  });

  mobileNavDialog.addEventListener("close", () => {
    openMobileNavBtn.setAttribute("aria-expanded", "false");
    mobileNavDialog.returnValue = "";
  });

  mobileNavDialog.querySelectorAll("[data-mobile-link]").forEach((link) => {
    link.addEventListener("click", () => mobileNavDialog.close());
  });
}

// Project category filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll("#projects-grid .project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((other) => {
      const active = other === btn;
      other.classList.toggle("is-active", active);
      other.setAttribute("aria-pressed", String(active));
    });

    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.hidden = !show;
      if (show) card.classList.add("is-visible");
    });
  });
});

// Project case study modal
const projectDialog = document.getElementById("project-dialog");
const dialogBadge = document.getElementById("dialog-project-badge");
const dialogTitle = document.getElementById("dialog-project-title");
const dialogSummary = document.getElementById("dialog-project-summary");
const dialogHighlights = document.getElementById("dialog-project-highlights");
const dialogTags = document.getElementById("dialog-project-tags");
const dialogLink = document.getElementById("dialog-project-link");

document.querySelectorAll("[data-project-id]").forEach((button) => {
  button.addEventListener("click", () => {
    const details = PROJECT_DETAILS[button.dataset.projectId];
    if (!details || !projectDialog) return;

    dialogBadge.textContent = details.badge;
    dialogTitle.textContent = details.title;
    dialogSummary.textContent = details.summary;

    dialogHighlights.replaceChildren(
      ...details.highlights.map((item) => {
        const li = document.createElement("li");
        li.textContent = item;
        return li;
      })
    );

    dialogTags.replaceChildren(
      ...details.tags.map((tag) => {
        const li = document.createElement("li");
        li.textContent = tag;
        return li;
      })
    );

    if (details.link) {
      dialogLink.href = details.link;
      dialogLink.hidden = false;
    } else {
      dialogLink.hidden = true;
    }

    projectDialog.showModal();
  });
});

projectDialog?.addEventListener("close", () => {
  projectDialog.returnValue = "";
});

// Toast & Copy Email helper
const toast = document.getElementById("toast-status");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2800);
}

async function copyEmail(email) {
  try {
    await navigator.clipboard.writeText(email);
    showToast(`Copied ${email} to clipboard.`);
  } catch {
    showToast(`Email: ${email}`);
  }
}

document.querySelectorAll("[data-email]").forEach((btn) => {
  btn.addEventListener("click", () => copyEmail(btn.dataset.email));
});

// Accessible post-interaction form validation (per modern-web-guidance)
const linkError = (el, shown) => {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
  else el.removeAttribute("aria-describedby");
};

const announcer = document.createElement("div");
announcer.setAttribute("aria-live", "polite");
announcer.classList.add("visually-hidden");
document.body.append(announcer);

let announceTimer;
let announcedField;

const spokenText = (node) => {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => n.replaceWith(`${n.getAttribute("aria-label")}: `));
  return copy.textContent.replace(/\s+/g, " ").trim();
};

const announceError = (el) => {
  const error = document.getElementById(el.dataset.error);
  if (!error) return;
  const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
  clearTimeout(announceTimer);
  announcer.textContent = "";
  announcedField = el;
  announceTimer = setTimeout(() => {
    announcer.textContent = label + spokenText(error);
  }, 500);
};

const supportsUserInvalid = CSS.supports("selector(:user-invalid)");
const dirtyState = new WeakMap();
const flagged = new WeakSet();
const announced = new WeakSet();

const syncFieldAria = (el, announce = false) => {
  if (!el.matches?.("input, select, textarea")) return;
  const isUserInvalid = supportsUserInvalid
    ? el.matches(":user-invalid")
    : el.classList.contains("user-invalid-fallback");

  if (isUserInvalid) {
    if (announce && !announced.has(el)) {
      announceError(el);
      announced.add(el);
    }
    el.setAttribute("aria-invalid", "true");
    linkError(el, true);
    flagged.add(el);
  } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
    el.setAttribute("aria-invalid", "false");
    linkError(el, false);
    flagged.delete(el);
    announced.delete(el);
    if (announcedField === el) {
      clearTimeout(announceTimer);
      announcer.textContent = "";
    }
  }
};

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

const contactSubmitBtn = document.getElementById("contact-submit-btn");

if (contactForm) {
  const controls = [...contactForm.querySelectorAll("input, select, textarea")].filter(
    (el) => el.type !== "hidden" && el.name !== "_honey"
  );
  controls.forEach((el) => el.setAttribute("aria-invalid", "false"));

  if (!supportsUserInvalid) {
    const updateFallback = (input) => {
      const valid = input.validity.valid;
      input.classList.toggle("user-invalid-fallback", !valid);
      input.classList.toggle("user-valid-fallback", valid);
    };

    contactForm.addEventListener(
      "blur",
      (e) => {
        const input = e.target;
        if (!input.checkValidity) return;
        const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
        state.hasBlurred = true;
        dirtyState.set(input, state);
        if (state.hasInteracted) updateFallback(input);
      },
      true
    );

    contactForm.addEventListener("input", (e) => {
      const input = e.target;
      if (!input.checkValidity) return;
      const state = dirtyState.get(input) || { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(input, state);
      if (state.hasBlurred) updateFallback(input);
    });
  }

  contactForm.addEventListener("blur", (e) => syncFieldAria(e.target, true), true);
  contactForm.addEventListener("input", (e) => {
    if (e.target.hasAttribute("aria-invalid")) syncFieldAria(e.target);
  });
  contactForm.addEventListener(
    "invalid",
    (e) => {
      const input = e.target;
      if (!supportsUserInvalid) {
        dirtyState.set(input, { hasInteracted: true, hasBlurred: true });
        input.classList.toggle("user-invalid-fallback", !input.validity.valid);
      }
      announced.add(input);
      syncFieldAria(input);
    },
    true
  );

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      const firstInvalid = contactForm.querySelector(":invalid");
      firstInvalid?.focus();
      return;
    }

    const data = new FormData(contactForm);
    if (String(data.get("_honey") || "").trim() !== "") return;

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "Portfolio Inquiry").trim() || "Portfolio Inquiry";
    const message = String(data.get("message") || "").trim();

    if (contactSubmitBtn) {
      contactSubmitBtn.disabled = true;
      contactSubmitBtn.textContent = "Sending…";
    }
    if (formStatus) {
      formStatus.textContent = "Sending your message…";
    }

    try {
      const response = await fetch("https://formsubmit.co/ajax/devendrakumar949217@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          _replyto: email,
          topic: subject,
          _subject: `[Portfolio] ${subject} — ${name}`,
          _template: "table",
          _url: "https://devendra110305.github.io/",
          message
        })
      });

      const result = await response.json().catch(() => ({}));
      const msg = String(result.message || "");

      if (/activat/i.test(msg)) {
        if (formStatus) {
          formStatus.textContent =
            "FormSubmit sent a one-time activation email to devendrakumar949217@gmail.com — click Activate Form in Gmail, then send again.";
        }
        showToast("Check Gmail to activate the contact form.");
        return;
      }

      if (!response.ok || result.success === "false" || result.success === false) {
        throw new Error(msg || `HTTP ${response.status}`);
      }

      contactForm.reset();
      controls.forEach((el) => {
        el.classList.remove("user-invalid-fallback", "user-valid-fallback");
        el.setAttribute("aria-invalid", "false");
        linkError(el, false);
      });

      if (formStatus) {
        formStatus.textContent = "Message sent! Thank you — Devendra will get back to you soon.";
      }
      showToast("Message delivered to Devendra.");
    } catch {
      const mailtoBody = `Hi Devendra,\n\n${message}\n\nFrom: ${name} (${email})`;
      const mailtoUrl = `mailto:devendrakumar949217@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;
      if (formStatus) {
        formStatus.textContent = "Opening your email client with the pre-filled message…";
      }
      window.location.href = mailtoUrl;
    } finally {
      if (contactSubmitBtn) {
        contactSubmitBtn.disabled = false;
        contactSubmitBtn.textContent = "Send Message";
      }
    }
  });
}

/* Ruchika Pande — Portfolio Interactivity */
(() => {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Year */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* 2. Theme Toggle (persisted) */
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("rp-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.setAttribute("data-theme", savedTheme);
  }
  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("rp-theme", next);
  });

  /* 3. Print / Resume Save */
  document.getElementById("print-btn")?.addEventListener("click", () => {
    window.print();
  });

  /* 4. Mobile Menu */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    if (mobileNav) mobileNav.hidden = expanded;
  });
  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle?.setAttribute("aria-expanded", "false");
      if (mobileNav) mobileNav.hidden = true;
    });
  });

  /* 5. Scroll Reveal */
  const revealItems = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealItems.forEach((el) => revealObs.observe(el));
  }

  /* 6. Active Nav Link Tracking */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => navObs.observe(s));
  }

  /* 7. Project Filter Tabs */
  const filterBtns = document.querySelectorAll("[data-project-filter]");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-project-filter");
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const match = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* 8. Toast helper + Copy to Clipboard */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") || "";
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        const input = document.createElement("input");
        input.value = text;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        input.remove();
        showToast(`Copied: ${text}`);
      }
    });
  });

  /* 9. Project Architecture Modal */
  const PROJECT_DETAILS = {
    "fin-ai": {
      eyebrow: "AI / RAG Pipeline Architecture",
      title: "Financial Assistant Chatbot — FIN AI",
      summary:
        "An AI-powered financial assistant built with Python, LLMs, NLP, and LangChain to answer finance-related queries accurately using retrieved domain context.",
      flow: [
        "Financial Knowledge Sources",
        "Document Chunking",
        "Embeddings",
        "Vector Retrieval (RAG)",
        "Prompt Engineering",
        "LLM Grounded Response",
      ],
      points: [
        "Developed an AI-powered financial assistant chatbot using Python, LLMs, NLP, and LangChain to answer finance-related queries in natural language.",
        "Implemented a Retrieval-Augmented Generation (RAG) pipeline to retrieve relevant financial information and generate accurate, context-aware answers.",
        "Integrated LLM-based question-answering workflows turning user queries into structured, meaningful responses grounded in retrieved context.",
        "Applied prompt engineering techniques to improve relevance, consistency, and accuracy while reducing irrelevant or hallucinated outputs.",
      ],
      tags: ["Python", "LLMs", "NLP", "LangChain", "RAG", "Prompt Engineering"],
    },
    gesture: {
      eyebrow: "Computer Vision Pipeline Architecture",
      title: "Gesture Recognition System",
      summary:
        "A real-time, hands-free computer interaction system using OpenCV frame capture, MediaPipe hand landmark tracking, and machine learning classification.",
      flow: [
        "Live Webcam Stream",
        "OpenCV Frame Processing",
        "MediaPipe Hand Landmarks",
        "Structured Feature Vector",
        "ML Gesture Classifier",
        "Hands-Free Action",
      ],
      points: [
        "Designed and developed an AI-based gesture recognition system enabling hands-free computer interaction.",
        "Implemented real-time hand detection using OpenCV for continuous video frame processing.",
        "Integrated MediaPipe for accurate hand landmark detection and tracking across live frames.",
        "Converted raw webcam image frames into structured landmark data and applied machine learning techniques to classify hand gestures effectively.",
      ],
      tags: ["Python", "OpenCV", "MediaPipe", "Computer Vision", "Machine Learning"],
    },
  };

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalDiagram = document.getElementById("modal-diagram");
  const modalPoints = document.getElementById("modal-points");
  const modalTags = document.getElementById("modal-tags");
  let lastTrigger = null;

  const openModal = (key, trigger) => {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;
    lastTrigger = trigger || null;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;

    modalDiagram.innerHTML = "";
    data.flow.forEach((step, idx) => {
      const box = document.createElement("span");
      box.className = "arch-step";
      box.textContent = step;
      modalDiagram.appendChild(box);
      if (idx < data.flow.length - 1) {
        const arrow = document.createElement("span");
        arrow.className = "arch-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";
        modalDiagram.appendChild(arrow);
      }
    });

    modalPoints.innerHTML = "";
    data.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      modalPoints.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((t) => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = t;
      modalTags.appendChild(tag);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    lastTrigger?.focus();
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-open-modal"), btn);
    });
  });

  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* 10. Quick Mailto Contact Form */
  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !subject || !message) {
      showToast("Please fill in your name, subject, and message.");
      return;
    }
    const mailto = `mailto:ruchikapande105@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `Hi Ruchika,\n\n${message}\n\nBest regards,\n${name}`
    )}`;
    window.location.href = mailto;
    showToast("Opening your email client…");
  });

  /* 11. Subtle Animated Pipeline Node Canvas */
  const canvas = document.getElementById("pipeline-canvas");
  if (!canvas || reducedMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  const mouse = { x: -9999, y: -9999 };

  const resize = () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(44, Math.max(22, Math.floor((width * height) / 28000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 1.1,
    }));
  };

  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  resize();

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const isLight = root.getAttribute("data-theme") === "light";
    const nodeColor = isLight ? "rgba(8, 145, 178, 0.5)" : "rgba(34, 211, 238, 0.55)";
    const lineRGB = isLight ? "79, 70, 229" : "129, 140, 248";

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 145) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 145) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (mDist < 160) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - mDist / 160) * 0.3})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }

    requestAnimationFrame(draw);
  };

  requestAnimationFrame(draw);
})();

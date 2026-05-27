/* ─────────────────────────────────────────
   LOGIN PAGE
───────────────────────────────────────── */
function switchTab(tab) {
  const signin = document.getElementById('formSignin');
  const signup = document.getElementById('formSignup');
  const tabSI = document.getElementById('tabSignIn');
  const tabSU = document.getElementById('tabSignUp');
  if (tab === 'signin') {
    signin.style.display = ''; signup.style.display = 'none';
    tabSI.classList.add('active'); tabSU.classList.remove('active');
  } else {
    signup.style.display = ''; signin.style.display = 'none';
    tabSU.classList.add('active'); tabSI.classList.remove('active');
  }
}

function doLogin() {
  const overlay = document.getElementById('loginPage');
  overlay.style.opacity = '0';
  overlay.style.transition = 'opacity 0.5s ease';
  setTimeout(() => { overlay.classList.add('hidden'); }, 500);
}

function skipLogin() {
  doLogin();
}

function showLogin() {
  const overlay = document.getElementById('loginPage');
  overlay.classList.remove('hidden');
  overlay.style.opacity = '1';
}

window.switchTab = switchTab;
window.doLogin = doLogin;
window.skipLogin = skipLogin;
window.showLogin = showLogin;

/* =========================================
   ELEVHER AI — script.js
   Animations · Counters · Interactions
   ========================================= */

"use strict";

/* ── DOM Ready ── */
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavbar();
  initScrollReveal();
  initCounters();
  initProgressBars();
  initRingCounters();
  initChat();
  initUploadSimulator();
  initHamburger();
  initSmoothScroll();
});

/* ─────────────────────────────────────────
   LOADER
───────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;

  // Hide loader after fill animation completes (~1.9s)
  setTimeout(() => {
    loader.classList.add("hidden");
    // Trigger first-visible reveals
    document.body.style.overflow = "";
    revealVisible();
  }, 2000);

  // Prevent scroll while loading
  document.body.style.overflow = "hidden";
}

/* ─────────────────────────────────────────
   NAVBAR — scroll effect
───────────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ─────────────────────────────────────────
   HAMBURGER MENU
───────────────────────────────────────── */
function initHamburger() {
  const btn = document.getElementById("hamburger");
  const menu = document.getElementById("navMobile");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    menu.classList.toggle("open");
    // Animate hamburger lines
    const spans = btn.querySelectorAll("span");
    const isOpen = menu.classList.contains("open");
    if (isOpen) {
      spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
      spans[1].style.opacity = "0";
      spans[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
    } else {
      spans.forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
    }
  });

  // Close on link click
  menu.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      btn.querySelectorAll("span").forEach(s => { s.style.transform = ""; s.style.opacity = ""; });
    });
  });
}

/* ─────────────────────────────────────────
   SMOOTH SCROLL
───────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", e => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 76; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

/* ─────────────────────────────────────────
   SCROLL REVEAL
───────────────────────────────────────── */
function revealVisible() {
  const reveals = document.querySelectorAll(".reveal:not(.visible)");
  reveals.forEach((el, i) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      // Stagger siblings in a grid
      const delay = getStaggerDelay(el) * 80;
      setTimeout(() => {
        el.classList.add("visible");
        // Animate progress bars when they become visible
        animateProgressBarsIn(el);
      }, delay);
    }
  });
}

function getStaggerDelay(el) {
  // Find sibling index for stagger effect
  const parent = el.parentElement;
  if (!parent) return 0;
  const siblings = [...parent.querySelectorAll(".reveal")];
  return siblings.indexOf(el);
}

function initScrollReveal() {
  // Initial check
  revealVisible();
  window.addEventListener("scroll", revealVisible, { passive: true });
  window.addEventListener("resize", revealVisible, { passive: true });
}

/* ─────────────────────────────────────────
   ANIMATED COUNTERS
───────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll(".counter");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = "true";
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const step = 16;
  const steps = duration / step;
  let current = 0;
  const increment = target / steps;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    // Format with commas if large
    el.textContent = Math.round(current).toLocaleString();
  }, step);
}

/* ─────────────────────────────────────────
   RING COUNTERS (Score Cards)
───────────────────────────────────────── */
function initRingCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = "true";
        animateRings(entry.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll(".score-card").forEach(card => observer.observe(card));
}

function animateRings(card) {
  const ring = card.querySelector(".score-ring");
  const numEl = card.querySelector(".ring-num");
  const fill = card.querySelector(".ring-fill");
  if (!ring || !numEl || !fill) return;

  const pct = parseInt(ring.dataset.pct, 10);
  const circumference = 201; // 2 * PI * 32
  const target = pct;
  const duration = 1400;
  const step = 16;
  const steps = duration / step;
  let current = 0;
  const increment = target / steps;
  const offsetIncrement = (circumference * (1 - pct / 100)) / steps;
  let offset = circumference;

  const timer = setInterval(() => {
    current += increment;
    offset -= (circumference * (pct / 100)) / steps;

    if (current >= target) {
      current = target;
      offset = circumference * (1 - pct / 100);
      clearInterval(timer);
    }

    fill.style.strokeDashoffset = Math.max(0, offset);
    numEl.textContent = Math.round(current);
  }, step);
}

/* ─────────────────────────────────────────
   PROGRESS BARS
───────────────────────────────────────── */
function initProgressBars() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateProgressBarsIn(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll(".progress-fill[data-width]").forEach(bar => {
    observer.observe(bar);
  });
}

function animateProgressBarsIn(container) {
  const bars = container.querySelectorAll
    ? container.querySelectorAll(".progress-fill[data-width]")
    : [];

  // Also check if container IS a progress fill
  if (container.classList.contains("progress-fill") && container.dataset.width) {
    if (!container.dataset.animated) {
      container.dataset.animated = "true";
      setTimeout(() => {
        container.style.width = container.dataset.width + "%";
      }, 100);
    }
  }

  bars.forEach((bar, i) => {
    if (!bar.dataset.animated) {
      bar.dataset.animated = "true";
      setTimeout(() => {
        bar.style.width = bar.dataset.width + "%";
      }, i * 120 + 100);
    }
  });
}

/* ─────────────────────────────────────────
   UPLOAD SIMULATOR
───────────────────────────────────────── */
function simulateUpload() {
  const zone = document.getElementById("uploadZone");
  const progress = document.getElementById("uploadProgress");
  const fill = document.getElementById("upFill");
  const status = document.getElementById("upStatus");
  if (!zone || !progress || !fill || !status) return;

  zone.style.display = "none";
  progress.style.display = "block";

  const messages = [
    "Uploading resume...",
    "Parsing document structure...",
    "Extracting keywords with AI...",
    "Checking ATS compatibility...",
    "Analyzing career gaps...",
    "Generating suggestions...",
    "Analysis complete! ✓"
  ];

  let width = 0;
  let msgIdx = 0;

  const interval = setInterval(() => {
    width += Math.random() * 12 + 4;
    if (width > 100) width = 100;
    fill.style.width = width + "%";

    // Update message
    const newIdx = Math.floor((width / 100) * (messages.length - 1));
    if (newIdx !== msgIdx) {
      msgIdx = newIdx;
      status.textContent = messages[msgIdx];
    }

    if (width >= 100) {
      clearInterval(interval);
      status.textContent = messages[messages.length - 1];

      // Reveal results
      setTimeout(() => {
        const results = document.getElementById("resumeResults");
        if (results) {
          results.style.opacity = "0";
          results.style.transform = "translateY(16px)";
          results.style.transition = "all 0.6s ease";
          requestAnimationFrame(() => {
            results.style.opacity = "1";
            results.style.transform = "none";
          });
        }
      }, 600);
    }
  }, 120);
}

// Expose for inline handler
window.simulateUpload = simulateUpload;

/* ─────────────────────────────────────────
   AI CHAT WIDGET
───────────────────────────────────────── */
function initChat() {
  const fab = document.getElementById("fabChat");
  const widget = document.getElementById("chatWidget");
  const closeBtn = document.getElementById("chatClose");
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSend");
  const messages = document.getElementById("chatMessages");

  if (!fab || !widget) return;

  // Toggle open/close
  fab.addEventListener("click", () => {
    widget.classList.toggle("open");
    if (widget.classList.contains("open") && input) {
      setTimeout(() => input.focus(), 100);
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => widget.classList.remove("open"));
  }

  // Send message
  const sendMessage = () => {
    if (!input || !input.value.trim()) return;
    const text = input.value.trim();
    input.value = "";

    // User bubble
    appendMessage(text, "user", messages);

    // AI response
    setTimeout(() => {
      const reply = getAIReply(text);
      appendMessage(reply, "bot", messages);
    }, 700 + Math.random() * 500);
  };

  if (sendBtn) sendBtn.addEventListener("click", sendMessage);
  if (input) {
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") sendMessage();
    });
  }
}

function appendMessage(text, type, container) {
  const msg = document.createElement("div");
  msg.className = `chat-msg ${type}`;
  msg.textContent = text;
  msg.style.opacity = "0";
  msg.style.transform = "translateY(8px)";
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;

  requestAnimationFrame(() => {
    msg.style.transition = "all 0.3s ease";
    msg.style.opacity = "1";
    msg.style.transform = "none";
  });
}

// Simple canned AI responses
function getAIReply(userMsg) {
  const msg = userMsg.toLowerCase();

  if (msg.includes("skill") || msg.includes("learn")) {
    return "Based on your profile, I recommend focusing on UX Strategy and Design Systems — these are the top 2 gaps for Senior UX roles right now. Want me to build a learning plan? 🎯";
  }
  if (msg.includes("resume") || msg.includes("cv")) {
    return "Your resume scores 82/100 for ATS. The biggest wins would be: (1) adding a career-break narrative paragraph, (2) including 3 missing keywords. Want me to draft those sections? ✨";
  }
  if (msg.includes("confident") || msg.includes("scared") || msg.includes("nervous") || msg.includes("afraid")) {
    return "It's completely normal to feel this way after a break. 87% of our users felt the same — and they all landed roles. Let's start small: tell me one skill you're genuinely proud of. 💜";
  }
  if (msg.includes("interview")) {
    return "Great focus! Let's prep. Your top interview question to practice: 'Tell me about your career gap.' I can help you craft a confident, authentic answer. Ready? 🎤";
  }
  if (msg.includes("job") || msg.includes("apply")) {
    return "I found 3 UX Lead roles matching your profile at Razorpay, Meesho, and Zepto — all with return-to-work programs. Want me to tailor your cover letter for one? 🌟";
  }
  if (msg.includes("roadmap") || msg.includes("plan") || msg.includes("next")) {
    return "Your week 3 plan is ready! This week: build 2 portfolio projects + 2 mock interviews. You've completed 40% of your roadmap already — amazing progress! 🗺️";
  }
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey")) {
    return "Hey there! 👋 I'm your personal AI Career Coach. I'm here to help with skill gaps, resume tips, job prep, or just a confidence boost. What are you working on today?";
  }
  if (msg.includes("thank")) {
    return "You're so welcome! Remember — you've got this. Every step forward, no matter how small, is building toward your comeback. 💪🌸";
  }

  return "Great question! Based on your career profile and goals, I'd suggest focusing on that this week. Want me to add it to your roadmap and create a step-by-step action plan? 📋";
}

/* ─────────────────────────────────────────
   DASHBOARD SIDEBAR LINKS
───────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const dbLinks = document.querySelectorAll(".db-link");
  dbLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      // Only prevent default for # links
      if (link.getAttribute("href") === "#") e.preventDefault();
      dbLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
});

/* ─────────────────────────────────────────
   PARALLAX (subtle hero orbs)
───────────────────────────────────────── */
window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const orbs = document.querySelectorAll(".hero-bg .orb");
  orbs.forEach((orb, i) => {
    const speed = 0.03 + i * 0.01;
    orb.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true });

/* ─────────────────────────────────────────
   FEATURE CARD TILT (micro-interaction)
───────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".feat-card, .testi-card, .score-card");
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.transition = "transform 0.4s ease";
    });
    card.addEventListener("mouseenter", () => {
      card.style.transition = "transform 0.1s ease";
    });
  });
});

/* ─────────────────────────────────────────
   ANIMATED GRADIENT BACKGROUND (CTA)
───────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const ctaBox = document.querySelector(".cta-box");
  if (!ctaBox) return;

  let angle = 0;
  setInterval(() => {
    angle = (angle + 0.5) % 360;
    ctaBox.style.background = `linear-gradient(${angle}deg, rgba(245,240,255,0.9), rgba(255,240,249,0.9), rgba(240,255,250,0.7))`;
  }, 50);
});

/* ─────────────────────────────────────────
   ROADMAP WEEK REVEAL
───────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const rmWeeks = document.querySelectorAll(".rm-week");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = "true";
        const badge = entry.target.querySelector(".rm-badge");
        const cards = entry.target.querySelectorAll(".rm-card");
        if (badge) {
          badge.style.transform = "scale(0)";
          badge.style.transition = "transform 0.4s cubic-bezier(0.34,1.56,0.64,1)";
          setTimeout(() => { badge.style.transform = "scale(1)"; }, 100);
        }
        cards.forEach((card, i) => {
          card.style.opacity = "0";
          card.style.transform = "translateX(20px)";
          card.style.transition = "all 0.5s ease";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "none";
          }, 200 + i * 150);
        });
      }
    });
  }, { threshold: 0.3 });

  rmWeeks.forEach(w => observer.observe(w));
});

console.log("✦ ELEVHER AI — Hackathon Ready 🚀");

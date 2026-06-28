"use strict";

/* ── Theme ───────────────────────────────────────────────── */
const html      = document.documentElement;
const themeBtn  = document.getElementById("theme-btn");
const themeIcon = document.getElementById("theme-icon");

function setTheme(dark) {
  if (dark) {
    html.classList.remove("light");
    themeIcon.textContent = "☀️";
    localStorage.setItem("theme", "dark");
  } else {
    html.classList.add("light");
    themeIcon.textContent = "🌙";
    localStorage.setItem("theme", "light");
  }
}

const saved = localStorage.getItem("theme");
setTheme(saved !== "light");

themeBtn.addEventListener("click", () => setTheme(html.classList.contains("light")));

/* ── Mobile nav ──────────────────────────────────────────── */
const menuBtn  = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

/* ── Active nav on scroll ────────────────────────────────── */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(a => {
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { threshold: 0.35 }
);
sections.forEach(s => navObserver.observe(s));

/* ── Typewriter ──────────────────────────────────────────── */
const phrases = [
  "AI Engineer | ML Engineer | GenAI Developer",
  "Building Production-Grade AI Systems",
  "Computer Vision | LLMs | RAG Pipelines",
  "Open to AI, ML & Data Science Roles",
];

const typeEl    = document.getElementById("typewriter");
const cursorEl  = document.getElementById("cursor");
let pi = 0, ci = 0, deleting = false;

function typeStep() {
  const phrase = phrases[pi];
  typeEl.textContent = deleting ? phrase.slice(0, ci--) : phrase.slice(0, ci++);

  let delay = deleting ? 40 : 65;

  if (!deleting && ci > phrase.length) {
    deleting = true;
    delay = 1800;
  } else if (deleting && ci < 0) {
    deleting = false;
    pi = (pi + 1) % phrases.length;
    ci = 0;
    delay = 400;
  }
  setTimeout(typeStep, delay);
}
setTimeout(typeStep, 600);

/* ── Reveal on scroll ────────────────────────────────────── */
const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      revealObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.12 }
);
reveals.forEach(r => revealObserver.observe(r));

/* ── Animated counters ───────────────────────────────────── */
function animateCounter(el) {
  const target  = parseFloat(el.dataset.target);
  const suffix  = el.dataset.suffix || "";
  const prefix  = el.dataset.prefix || "";
  const decimal = el.dataset.decimal || 0;
  const duration = 1800;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = (target * ease).toFixed(decimal);
    el.textContent = prefix + value + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver(
  (entries) => entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  }),
  { threshold: 0.5 }
);
document.querySelectorAll(".counter-value").forEach(el => counterObserver.observe(el));

/* ── Scroll-to-top ───────────────────────────────────────── */
const scrollTopBtn = document.getElementById("scroll-top");
window.addEventListener("scroll", () => {
  scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
});
scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ── Contact form ────────────────────────────────────────── */
const form       = document.getElementById("contact-form");
const sendBtn    = document.getElementById("send-btn");
const feedback   = document.getElementById("form-feedback");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  sendBtn.disabled = true;
  sendBtn.textContent = "Sending…";
  feedback.className = "form-feedback";
  feedback.style.display = "none";

  const data = {
    name:    form.name.value.trim(),
    email:   form.email.value.trim(),
    message: form.message.value.trim(),
  };

  try {
    const res  = await fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();

    if (json.success) {
      feedback.textContent = json.message;
      feedback.className   = "form-feedback success";
      form.reset();
    } else {
      feedback.textContent = json.error || "Something went wrong.";
      feedback.className   = "form-feedback error";
    }
  } catch {
    feedback.textContent = "Network error. Please try again.";
    feedback.className   = "form-feedback error";
  } finally {
    sendBtn.disabled = false;
    sendBtn.innerHTML = "Send Message &nbsp;&#9658;";
    setTimeout(() => { feedback.className = "form-feedback"; }, 6000);
  }
});

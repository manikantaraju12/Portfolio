// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav scroll state
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Mobile menu
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open ? "hidden" : "";
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  })
);

// Stagger hero reveal
document.querySelectorAll(".hero .reveal").forEach((el, i) => el.style.setProperty("--i", i));

// Scroll reveal + counters
const counters = new Set();
function runCounter(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || "0", 10);
  const suffix = el.dataset.suffix || "";
  const dur = 1400;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / dur, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    const val = (target * eased).toFixed(decimals);
    el.textContent = val + (p === 1 ? suffix : "");
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        const num = e.target.querySelector?.("[data-count]");
        if (num && !counters.has(num)) { counters.add(num); runCounter(num); }
        io.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
window.addEventListener("load", () =>
  document.querySelectorAll(".hero .reveal").forEach((el) => el.classList.add("in"))
);

// Contact form -> opens mail client pre-filled (works with zero backend)
const form = document.getElementById("contactForm");
form.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const data = new FormData(form);
  const name = encodeURIComponent(data.get("name") || "");
  const email = encodeURIComponent(data.get("email") || "");
  const msg = encodeURIComponent(data.get("message") || "");
  const subject = `Portfolio enquiry from ${data.get("name") || "someone"}`;
  const body = `Name: ${data.get("name")}%0AEmail: ${data.get("email")}%0A%0A${msg}`;
  window.location.href = `mailto:manikantaraj36@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
  document.getElementById("formHint").textContent = "Opening your email app…";
});

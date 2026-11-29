document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll(".game-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-7px) perspective(800px) rotateX(${y * -3}deg) rotateY(${x * 3}deg)`;
  });
  card.addEventListener("pointerleave", () => { card.style.transform = ""; });
});

document.documentElement.classList.add("reveal-ready");

const revealTargets = document.querySelectorAll(
  ".hero-copy, .hero-card, .section-heading, .about-content, .game-card, .stats-panel, .contact h2, .contact-link"
);

revealTargets.forEach((element) => element.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

revealTargets.forEach((element) => revealObserver.observe(element));

const progress = document.createElement("div");
progress.className = "scroll-progress";
document.body.appendChild(progress);

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

const hero = document.querySelector(".hero");
const heroCopy = document.querySelector(".hero-copy");
const heroCard = document.querySelector(".hero-card");

if (hero && window.matchMedia("(pointer: fine)").matches) {
  hero.addEventListener("pointermove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    heroCopy.style.transform = `translate(${x * -8}px, ${y * -8}px)`;
    heroCard.style.transform = `rotate(2deg) translate(${x * 10}px, ${y * 10}px)`;
  });

  hero.addEventListener("pointerleave", () => {
    heroCopy.style.transform = "";
    heroCard.style.transform = "rotate(2deg)";
  });
}

document.querySelectorAll(".button, .contact-link, .nav-cta").forEach((button) => {
  button.addEventListener("pointermove", (event) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });
  button.addEventListener("pointerleave", () => { button.style.transform = ""; });
});

if (window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.body.style.cursor = "none";

  const cursor = document.createElement("div");
  const ring = document.createElement("div");
  cursor.className = "osu-cursor";
  ring.className = "osu-cursor-ring";
  document.body.append(cursor, ring);

  let x = 0;
  let y = 0;
  let ringX = 0;
  let ringY = 0;
  let lastTrail = 0;

  document.addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
    cursor.style.opacity = "1";
    ring.style.opacity = "1";
    cursor.style.transform = `translate(${x - 4}px, ${y - 4}px)`;

    const now = performance.now();
    if (now - lastTrail > 28) {
      const trail = document.createElement("div");
      trail.className = "osu-trail";
      trail.style.left = `${x - 4.5}px`;
      trail.style.top = `${y - 4.5}px`;
      document.body.appendChild(trail);
      trail.addEventListener("animationend", () => trail.remove());
      lastTrail = now;
    }
  });

  document.addEventListener("pointerdown", () => ring.classList.add("is-active"));
  document.addEventListener("pointerup", () => ring.classList.remove("is-active"));
  document.addEventListener("pointerleave", () => {
    cursor.style.opacity = "0";
    ring.style.opacity = "0";
  });

  function animateRing() {
    ringX += (x - ringX) * 0.18;
    ringY += (y - ringY) * 0.18;
    ring.style.transform = `translate(${ringX - 17}px, ${ringY - 17}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();
}

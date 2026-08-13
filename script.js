/* =========================================================
   PORTFOLIO SCRIPT
   Sections:
   1. Typing / scrolling text animation (after "I AM")
   2. Floating particle generator
   3. Sticky header background on scroll
   4. Mobile menu toggle
   5. Smooth scroll + active nav link highlighting
   6. Scroll-reveal animations + animated skill progress bars
   7. Contact form (frontend-only)
   8. Back-to-top button
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. TYPING / SCROLLING TEXT ANIMATION ---------- */
  // EDIT TIP: add/remove strings here to change what appears after "I AM"
  const roles = [
    "Ashena Parveen M",
    "B.Sc. Computer Science Student",
    "Future Software Developer",
    "Creative Learner"
  ];

  const typedEl = document.getElementById("typed-role");
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      charIndex++;
      typedEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1400);
        return;
      }
    } else {
      charIndex--;
      typedEl.textContent = currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    const speed = isDeleting ? 35 : 65;
    setTimeout(typeLoop, speed);
  }

  typeLoop();

  /* ---------- 2. FLOATING PARTICLES ---------- */
  const particleContainer = document.getElementById("particles");
  const PARTICLE_COUNT = 30;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "vw";
    p.style.bottom = "-10px";
    p.style.animationDuration = (8 + Math.random() * 14) + "s";
    p.style.animationDelay = (Math.random() * 12) + "s";
    p.style.width = p.style.height = (2 + Math.random() * 3) + "px";
    particleContainer.appendChild(p);
  }

  /* ---------- 3. STICKY HEADER BACKGROUND ---------- */
  const header = document.getElementById("header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 30);
  });

  /* ---------- 4. MOBILE MENU TOGGLE ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      menuToggle.classList.remove("open");
      navLinks.classList.remove("open");
    });
  });

  /* ---------- 5. ACTIVE NAV LINK ON SCROLL ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  function setActiveLink() {
    let current = "";
    const scrollPos = window.scrollY + 140;

    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        current = section.getAttribute("id");
      }
    });

    navItems.forEach(link => {
      link.classList.toggle("active-link", link.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", setActiveLink);
  setActiveLink();

  /* ---------- 6. SCROLL REVEAL + ANIMATED PROGRESS BARS ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");

        const bars = entry.target.querySelectorAll(".progress-fill");
        bars.forEach(bar => {
          const percent = bar.getAttribute("data-percent");
          bar.style.width = percent + "%";
        });

        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- 7. CONTACT FORM (frontend only) ---------- */
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); // no backend — just show a confirmation message
    formNote.textContent = "✅ Thanks! Your message has been noted (demo form — connect a backend to actually send it).";
    contactForm.reset();
  });

  /* ---------- 8. BACK TO TOP BUTTON ---------- */
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

});

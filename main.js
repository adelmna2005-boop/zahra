/* =========================
   Reveal Animation (التأثيرات عند التمرير)
========================= */
const observerOptions = { threshold: 0.15 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, observerOptions);

document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
});

/* =========================
   Smooth Scroll (التمرير السلس)
========================= */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    const navLinks = document.getElementById("navLinks");
    const menuToggle = document.getElementById("menuToggle");
    navLinks.classList.remove("show");
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

/* =========================
   Contact Form (نموذج التواصل)
========================= */
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message sent successfully!");
    contactForm.reset();
  });
}

/* =========================
   Typing Effect (تأثير الكتابة لاسم زهرة)
========================= */
const typingElement = document.querySelector(".typing-name");
const text = "Zahra Adel";
let index = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingElement) return;

  if (!isDeleting) {
    typingElement.textContent = text.slice(0, index + 1);
    index++;
    if (index === text.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typingElement.textContent = text.slice(0, index - 1);
    index--;
    if (index === 0) {
      isDeleting = false;
    }
  }
  setTimeout(typeEffect, isDeleting ? 80 : 120);
}
typeEffect();

/* =========================
   Mobile Menu (قائمة الموبايل)
========================= */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    if (navLinks.classList.contains("show")) {
      menuToggle.innerHTML = '<i class="fas fa-xmark"></i>';
    } else {
      menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    }
  });
}

/* =========================
   Active Nav Link on Scroll (تحديث الرابط النشط عند التمرير)
========================= */
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (window.pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

/* =========================
   Dark / Light Mode (الوضع الليلي والنهاري)
========================= */
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

function updateThemeIcon() {
  if (body.classList.contains("light-mode")) {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
}

if (localStorage.getItem("theme") === "light") {
  body.classList.add("light-mode");
}
updateThemeIcon();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-mode");
    if (body.classList.contains("light-mode")) {
      localStorage.setItem("theme", "light");
    } else {
      localStorage.setItem("theme", "dark");
    }
    updateThemeIcon();
  });
}

/* =========================
   Tilt Hover Effect (تأثير الإمالة الثلاثي الأبعاد للكروت)
========================= */
const tiltCards = document.querySelectorAll(".tilt-card");
tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
  });
});

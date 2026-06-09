/**
 * Portfolio Interactivity
 */

document.addEventListener("DOMContentLoaded", () => {
  // --- Navigation Menu Toggle ---
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  function toggleMenu() {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", !isExpanded);
    navMenu.classList.toggle("active");
  }

  menuToggle.addEventListener("click", toggleMenu);

  // Close menu when clicking a link (mobile)
  document.querySelectorAll(".nav-list a").forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("active")) {
        toggleMenu();
      }
    });
  });

  // --- Smooth Scrolling ---
  // Note: CSS scroll-behavior: smooth handles most cases,
  // but JS can ensure consistency and handle offsets.
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // --- Project Filtering ---
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project");

  function filterProjects(category) {
    projects.forEach((project) => {
      const projectCategory = project.getAttribute("data-category");
      if (category === "all" || projectCategory === category) {
        project.classList.remove("hidden");
      } else {
        project.classList.add("hidden");
      }
    });

    // Update active button state
    filterButtons.forEach((btn) => {
      if (btn.getAttribute("data-filter") === category) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-filter");
      filterProjects(category);
    });
  });

  // --- Lightbox Modal ---
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = lightbox.querySelector(".lightbox-content");
  const lightboxClose = lightbox.querySelector(".lightbox-close");
  const triggers = document.querySelectorAll(".lightbox-trigger");

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      lightboxImg.src = e.target.src;
      lightboxImg.alt = e.target.alt;
      lightbox.classList.add("active");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden"; // Stop scrolling
    });
  });

  function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "auto";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // --- Form Validation ---
  const contactForm = document.querySelector("#contact form");
  const formStatus = document.getElementById("form-status");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Simple validation check
    if (!name || !email || !message) {
      showFormStatus("Please fill in all fields.", "error");
      return;
    }

    if (!validateEmail(email)) {
      showFormStatus("Please enter a valid email address.", "error");
      return;
    }

    // Simulate success
    showFormStatus(
      "Thank you for your message! I will get back to you soon.",
      "success",
    );
    contactForm.reset();
  });

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function showFormStatus(message, type) {
    formStatus.textContent = message;
    formStatus.classList.remove("visually-hidden", "error", "success");
    formStatus.classList.add(type);

    // Hide after 5 seconds if success
    if (type === "success") {
      setTimeout(() => {
        formStatus.classList.add("visually-hidden");
      }, 5000);
    }
  }
});

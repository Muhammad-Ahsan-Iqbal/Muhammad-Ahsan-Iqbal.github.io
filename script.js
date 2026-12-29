/* ==========================================================================
   Portfolio interactions — vanilla JS, zero dependencies
   ========================================================================== */
(function () {
  "use strict";

  document.documentElement.classList.add("js");

  const header = document.getElementById("site-header");
  const nav = document.getElementById("primary-nav");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  /* Mobile navigation */
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  navToggle.addEventListener("click", function () {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      navToggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (nav.classList.contains("is-open") && !header.contains(event.target)) {
      setMenu(false);
    }
  });

  /* Header elevation + active section indicator */
  let ticking = false;
  function updateOnScroll() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);

    const offset = header.offsetHeight + 120;
    let currentId = sections[0] ? sections[0].id : "home";
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= offset) currentId = section.id;
    }
    navLinks.forEach(function (link) {
      link.classList.toggle("is-active", link.getAttribute("href") === "#" + currentId);
    });
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });
  updateOnScroll();

  /* Subtle reveal on scroll */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { observer.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Contact form -> prefilled email (no backend required) */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const emailAddress = "muhammadahsaniqbal1819@gmail.com";

  function setInvalid(field, invalid) {
    field.setAttribute("aria-invalid", invalid ? "true" : "false");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = form.elements.name;
    const email = form.elements.email;
    const message = form.elements.message;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());

    setInvalid(name, !name.value.trim());
    setInvalid(email, !emailValid);
    setInvalid(message, !message.value.trim());

    if (!name.value.trim() || !emailValid || !message.value.trim()) {
      status.textContent = "Please complete all fields with a valid email address.";
      status.classList.add("is-error");
      (!name.value.trim() ? name : !emailValid ? email : message).focus();
      return;
    }

    status.classList.remove("is-error");
    const subject = encodeURIComponent("Portfolio inquiry from " + name.value.trim());
    const body = encodeURIComponent(
      message.value.trim() + "\n\n---\nFrom: " + name.value.trim() + " (" + email.value.trim() + ")"
    );
    window.location.href = "mailto:" + emailAddress + "?subject=" + subject + "&body=" + body;
    status.textContent = "Opening your email client. You can also write directly to " + emailAddress + ".";
  });

  [form.elements.name, form.elements.email, form.elements.message].forEach(function (field) {
    field.addEventListener("input", function () { setInvalid(field, false); });
  });
})();

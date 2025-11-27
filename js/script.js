"use strict";

//? DOM Elements
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const charCount = document.getElementById("char-count");
const toast = document.getElementById("toast");
const yearEl = document.querySelector(".year");
const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalImage = document.getElementById("modal-image");
const modalDesc = document.getElementById("modal-desc");
const modalTech = document.getElementById("modal-tech");
const modalLink = document.getElementById("modal-link");
const modalClose = document.querySelector(".modal-close");
const overlay = document.querySelector(".overlay");
const navToggle = document.getElementById("nav-toggle");
const primaryNav = document.getElementById("primary-nav");
const skills = document.querySelectorAll(".skill");
const container = document.querySelector(".projects-grid");

const projects = {
  1: {
    title: "Rwanda Driving license Web Application",
    desc: `The Rwanda Driving License (RDL) web application digitizes the management of driving test candidates and results in Kigali
It replaces inefficient paper-based records with a secure, responsive, and user-friendly system built using HTML, CSS, JavaScript, and pure PHP (no frameworks).
"`,
    tech: "HTML, CSS, JavaScript, PHP, MySQL",
    img: "assets/rdl.png",
    link: "https://github.com/Fabrice-Dush/Dushimimana_Fabrice_Practical",
  },
  2: {
    title: "FullStack blogs web application",
    desc: "Blogs application allows users to create, read, update and delete blogs. Users can also comment, like on a certain blog",
    tech: "React, Express, MongoDB",
    img: "assets/blogs.png",
    link: "https://github.com/Fabrice-Dush/BlogFrontend",
  },
  3: {
    title: "JavaScript Calculator",
    desc: "A simple javascript program for adding, subtracting, dividing, and multiplying",
    tech: "HTML5, CSS3, Vanilla JavaScript",
    img: "assets/calculator.png",
    link: "https://github.com/Fabrice-Dush/Calculator",
  },
};

yearEl.textContent = new Date().getFullYear();

function closeModal() {
  modal.classList.add("hidden");
  overlay.classList.add("hidden");
}

function openModal() {
  modal.classList.remove("hidden");
  overlay.classList.remove("hidden");
}

//? Helper: offset scroll to account for sticky header
function scrollTheElIntoView(hash) {
  const el = document.querySelector(hash);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth" });
}

//? Attach smooth scrolling behavior to nav links
document.querySelectorAll(".nav-link").forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();
    const href = a.getAttribute("href");
    scrollTheElIntoView(href);
    //? close mobile nav if open
    closeMobileNav();
  });
});

//? Mobile nav toggle
navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  if (primaryNav.style.display === "flex") {
    primaryNav.style.display = "";
  } else {
    primaryNav.style.display = "flex";
    primaryNav.style.flexDirection = "column";
  }
});

function closeMobileNav() {
  if (window.getComputedStyle(navToggle).display !== "none") {
    navToggle.setAttribute("aria-expanded", "false");
    primaryNav.style.display = "";
  }
}

//? Skill bar animation on intersection
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const bar = entry.target.querySelector(".skill-fill");
        const level = entry.target.getAttribute("data-level") || 70;
        bar.style.width = level + "%";
        skillObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);

skills.forEach((s) => skillObserver.observe(s));

//? Project modal logic
container.addEventListener("click", function (event) {
  const btn = event.target.closest(".view-details");
  if (!btn) return;
  console.log(btn);

  openModal();

  const project = projects[Number.parseFloat(btn.dataset.project)];
  console.log(project);

  modal.insertAdjacentHTML(
    "beforeend",
    ` <h3 id="modal-title">${project.title}</h3>
      <img id="modal-image" class="modal__img" src="${project.img}" alt="${project.title}" />
      <p id="modal-desc">${project.desc}</p>
      <p><strong>Tech:</strong> <span id="modal-tech">${project.tech}</span></p>
      <a id="modal-link" href="${project.link}" target="_blank" rel="noopener" class="btn">GitHub Repo</a>
      `
  );
});

modal.addEventListener("click", function (event) {
  if (!event.target.closest(".modal-close")) return;
  closeModal();
});

overlay.addEventListener("click", closeModal);

const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ'\-\s]+$/; //? allow letters, spaces, accents, hyphen apostrophe
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

messageInput.addEventListener("input", () => {
  charCount.textContent =
    messageInput.value.length + " / " + messageInput.maxLength;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;

  //? Name validation
  if (!nameInput.value.trim()) {
    nameError.textContent = "Please enter your name.";
    valid = false;
  } else if (!nameRegex.test(nameInput.value.trim())) {
    nameError.textContent =
      "Name must contain only letters, spaces, hyphens or apostrophes.";
    valid = false;
  } else {
    nameError.textContent = "";
  }

  //? Email validation
  if (!emailInput.value.trim()) {
    emailError.textContent = "Please enter your email.";
    valid = false;
  } else if (!emailRegex.test(emailInput.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    valid = false;
  } else {
    emailError.textContent = "";
  }

  //? Message validation
  if (!messageInput.value.trim()) {
    messageError.textContent = "Please enter a message.";
    valid = false;
  } else if (messageInput.value.length > messageInput.maxLength) {
    messageError.textContent = "Message is too long.";
    valid = false;
  } else {
    messageError.textContent = "";
  }

  if (valid) {
    showToast("Message sent — thanks!");
    form.reset();
    charCount.textContent = "0 / " + messageInput.maxLength;
  }
});

function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

//? Accessibility: allow Enter to open project cards when focused
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const btn = card.querySelector(".view-details");
      if (btn) btn.click();
    }
  });
});

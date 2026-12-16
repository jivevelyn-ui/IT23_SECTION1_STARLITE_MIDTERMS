/* ==========================================
   NBSC ROTC UNIT WEBSITE
   Front-end demonstration features
========================================== */

// 1. Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      menuToggle.textContent = "☰";
    });
  });
}

// 2. Dark/light theme toggle (preference is saved in localStorage)
const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("nbscTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
}

function updateThemeButton() {
  if (!themeToggle) return;
  const darkIsActive = document.body.classList.contains("dark-theme");
  themeToggle.textContent = darkIsActive ? "☀" : "◐";
  themeToggle.setAttribute("aria-label", darkIsActive ? "Switch to light theme" : "Switch to dark theme");
}

updateThemeButton();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const newTheme = document.body.classList.contains("dark-theme") ? "dark" : "light";
    localStorage.setItem("nbscTheme", newTheme);
    updateThemeButton();
  });
}

// 3. News search and category filter
const newsSearch = document.getElementById("newsSearch");
const newsFilter = document.getElementById("newsFilter");
const newsCards = document.querySelectorAll(".news-card");
const noNews = document.getElementById("noNews");

function filterNews() {
  if (!newsSearch || !newsFilter) return;

  const searchTerm = newsSearch.value.toLowerCase().trim();
  const selectedCategory = newsFilter.value;
  let visibleCount = 0;

  newsCards.forEach((card) => {
    const matchesText = card.textContent.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "all" ||
      card.dataset.category === selectedCategory;
    const shouldShow = matchesText && matchesCategory;

    card.hidden = !shouldShow;
    if (shouldShow) visibleCount += 1;
  });

  if (noNews) noNews.hidden = visibleCount !== 0;
}

if (newsSearch) newsSearch.addEventListener("input", filterNews);
if (newsFilter) newsFilter.addEventListener("change", filterNews);

// 4. Gallery category filter
const galleryFilters = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    galleryFilters.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    galleryItems.forEach((item) => {
      item.hidden = selected !== "all" && item.dataset.category !== selected;
    });
  });
});

// 5. Accessible gallery lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.querySelector(".lightbox-close");
const galleryButtons = document.querySelectorAll(".gallery-open");
let lastFocusedGalleryButton = null;

function openLightbox(imagePath, caption, trigger) {
  if (!lightbox || !lightboxImage) return;

  lastFocusedGalleryButton = trigger;
  lightboxImage.src = imagePath;
  lightboxImage.alt = caption;
  if (lightboxCaption) lightboxCaption.textContent = caption;

  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!lightbox || lightbox.hidden) return;

  lightbox.hidden = true;
  lightboxImage.src = "";
  document.body.classList.remove("lightbox-open");

  if (lastFocusedGalleryButton) lastFocusedGalleryButton.focus();
}

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openLightbox(button.dataset.image, button.dataset.caption, button);
  });
});

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

// 6. Contact form validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const fields = {
    fullName: {
      error: "nameError",
      message: "Please enter your name (at least 2 characters)."
    },
    email: {
      error: "emailError",
      message: "Please enter a valid email address."
    },
    subject: {
      error: "subjectError",
      message: "Please enter a subject (at least 3 characters)."
    },
    message: {
      error: "messageError",
      message: "Please enter a message (at least 10 characters)."
    }
  };

  function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fields[fieldId].error);
    if (!field || !errorElement) return true;

    const valid = field.checkValidity() && field.value.trim().length > 0;
    errorElement.textContent = valid ? "" : fields[fieldId].message;
    field.setAttribute("aria-invalid", String(!valid));
    return valid;
  }

  Object.keys(fields).forEach((fieldId) => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.addEventListener("input", () => validateField(fieldId));
      field.addEventListener("blur", () => validateField(fieldId));
    }
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = Object.keys(fields).map(validateField);
    const allValid = results.every(Boolean);
    const formMessage = document.getElementById("formMessage");

    if (!allValid) {
      if (formMessage) formMessage.textContent = "Please correct the highlighted fields.";
      const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const name = document.getElementById("fullName").value.trim();
    if (formMessage) {
      formMessage.textContent = `Thank you, ${name}. Your form passed the validation demonstration. No message was sent.`;
      formMessage.classList.add("success");
    }
    contactForm.reset();

    Object.keys(fields).forEach((fieldId) => {
      const field = document.getElementById(fieldId);
      const errorElement = document.getElementById(fields[fieldId].error);
      if (field) field.removeAttribute("aria-invalid");
      if (errorElement) errorElement.textContent = "";
    });
  });
}

// 7. Current year in footer
document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

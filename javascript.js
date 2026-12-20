
/* ==========================================
   NBSC ROTC UNIT WEBSITE
   Front-end demonstration features
========================================== */


/* ==========================================
   1. MOBILE NAVIGATION
========================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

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


/* ==========================================
   2. DARK / LIGHT THEME TOGGLE
   Saves the user's theme preference
========================================== */

const themeToggle = document.querySelector(".theme-toggle");

const savedTheme = localStorage.getItem("nbscTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
}

function updateThemeButton() {

  if (!themeToggle) return;

  const darkIsActive = document.body.classList.contains("dark-theme");

  themeToggle.textContent = darkIsActive ? "☀" : "◐";

  themeToggle.setAttribute(
    "aria-label",
    darkIsActive ? "Switch to light theme" : "Switch to dark theme"
  );

}

updateThemeButton();

if (themeToggle) {

  themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-theme");

    const newTheme = document.body.classList.contains("dark-theme")
      ? "dark"
      : "light";

    localStorage.setItem("nbscTheme", newTheme);

    updateThemeButton();

  });

}


/* ==========================================
   3. NEWS SEARCH AND CATEGORY FILTER
   Works with .facebook-card elements
========================================== */

const newsSearch = document.getElementById("newsSearch");
const newsFilter = document.getElementById("newsFilter");

const newsCards = document.querySelectorAll(".facebook-card");

const noNews = document.getElementById("noNews");

function filterNews() {

  if (!newsSearch || !newsFilter) return;

  const searchTerm = newsSearch.value.toLowerCase().trim();

  const selectedCategory = newsFilter.value;

  let visibleCount = 0;

  newsCards.forEach((card) => {

    const cardText = card.textContent.toLowerCase();

    const cardCategory = card.dataset.category;

    const matchesText = cardText.includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" ||
      cardCategory === selectedCategory;

    const shouldShow = matchesText && matchesCategory;

    card.hidden = !shouldShow;

    if (shouldShow) {
      visibleCount++;
    }

  });

  if (noNews) {
    noNews.hidden = visibleCount !== 0;
  }

}

if (newsSearch) {
  newsSearch.addEventListener("input", filterNews);
}

if (newsFilter) {
  newsFilter.addEventListener("change", filterNews);
}


/* ==========================================
   4. GALLERY CATEGORY FILTER
========================================== */

const galleryFilters = document.querySelectorAll(".filter-btn");

const galleryItems = document.querySelectorAll(".gallery-item");

galleryFilters.forEach((button) => {

  button.addEventListener("click", () => {

    const selected = button.dataset.filter;

    // Update active filter button

    galleryFilters.forEach((filterButton) => {

      const isActive = filterButton === button;

      filterButton.classList.toggle("active", isActive);

      filterButton.setAttribute(
        "aria-pressed",
        String(isActive)
      );

    });

    // Show matching gallery items

    galleryItems.forEach((item) => {

      const matchesCategory =
        selected === "all" ||
        item.dataset.category === selected;

      item.hidden = !matchesCategory;

    });

  });

});


/* ==========================================
   5. ACCESSIBLE GALLERY LIGHTBOX
========================================== */

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxCaption = document.getElementById("lightboxCaption");

const lightboxClose = document.querySelector(".lightbox-close");

const galleryButtons = document.querySelectorAll(".gallery-open");

let lastFocusedGalleryButton = null;


// Open lightbox

function openLightbox(imagePath, caption, trigger) {

  if (!lightbox || !lightboxImage) return;

  lastFocusedGalleryButton = trigger;

  lightboxImage.src = imagePath;

  lightboxImage.alt = caption;

  if (lightboxCaption) {
    lightboxCaption.textContent = caption;
  }

  lightbox.hidden = false;

  document.body.classList.add("lightbox-open");

  if (lightboxClose) {
    lightboxClose.focus();
  }

}


// Close lightbox

function closeLightbox() {

  if (!lightbox || lightbox.hidden) return;

  lightbox.hidden = true;

  if (lightboxImage) {
    lightboxImage.src = "";
  }

  document.body.classList.remove("lightbox-open");

  if (lastFocusedGalleryButton) {
    lastFocusedGalleryButton.focus();
  }

}


// Gallery image click events

galleryButtons.forEach((button) => {

  button.addEventListener("click", () => {

    openLightbox(
      button.dataset.image,
      button.dataset.caption || "",
      button
    );

  });

});


// Close button

if (lightboxClose) {

  lightboxClose.addEventListener("click", closeLightbox);

}


// Close when clicking outside the image

if (lightbox) {

  lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
      closeLightbox();
    }

  });

}


// Close using Escape key

document.addEventListener("keydown", (event) => {

  if (event.key === "Escape") {
    closeLightbox();
  }

});


/* ==========================================
   6. CONTACT FORM VALIDATION
========================================== */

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


  // Validate individual fields

  function validateField(fieldId) {

    const field = document.getElementById(fieldId);

    const errorElement = document.getElementById(
      fields[fieldId].error
    );

    if (!field || !errorElement) return true;

    const valid =
      field.checkValidity() &&
      field.value.trim().length > 0;

    errorElement.textContent = valid
      ? ""
      : fields[fieldId].message;

    field.setAttribute("aria-invalid", String(!valid));

    return valid;

  }


  // Validate while typing and when leaving a field

  Object.keys(fields).forEach((fieldId) => {

    const field = document.getElementById(fieldId);

    if (field) {

      field.addEventListener("input", () => {
        validateField(fieldId);
      });

      field.addEventListener("blur", () => {
        validateField(fieldId);
      });

    }

  });


  // Form submission

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const results = Object.keys(fields).map(validateField);

    const allValid = results.every(Boolean);

    const formMessage = document.getElementById("formMessage");


    if (!allValid) {

      if (formMessage) {
        formMessage.textContent =
          "Please correct the highlighted fields.";

        formMessage.classList.remove("success");
      }

      const firstInvalid = contactForm.querySelector(
        '[aria-invalid="true"]'
      );

      if (firstInvalid) {
        firstInvalid.focus();
      }

      return;

    }


    // Show success message

    const name = document.getElementById("fullName").value.trim();

    if (formMessage) {

      formMessage.textContent =
        `Thank you, ${name}. Your form passed the validation demonstration. No message was sent.`;

      formMessage.classList.add("success");

    }


    // Reset form

    contactForm.reset();


    // Clear validation messages

    Object.keys(fields).forEach((fieldId) => {

      const field = document.getElementById(fieldId);

      const errorElement = document.getElementById(
        fields[fieldId].error
      );

      if (field) {
        field.removeAttribute("aria-invalid");
      }

      if (errorElement) {
        errorElement.textContent = "";
      }

    });

  });

}


/* ==========================================
   7. AUTOMATIC CURRENT YEAR IN FOOTER
========================================== */

document.querySelectorAll(".current-year").forEach((element) => {

  element.textContent = new Date().getFullYear();

});


/* ==========================================
   END OF JAVASCRIPT
========================================== */

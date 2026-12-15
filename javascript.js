
// ==========================================
// 10RCDG WEBSITE JAVASCRIPT
// Front-end demonstration only
// ==========================================


// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after selecting a page

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


// ==========================================
// 2. NEWS SEARCH AND CDC FILTER
// ==========================================

const newsSearch = document.getElementById("newsSearch");
const newsFilter = document.getElementById("newsFilter");
const newsCards = document.querySelectorAll(".news-card");
const noNews = document.getElementById("noNews");

function filterNews() {

    if (!newsSearch || !newsFilter) return;

    const searchValue = newsSearch.value.toLowerCase().trim();
    const selectedCDC = newsFilter.value;

    let visibleCount = 0;

    newsCards.forEach(card => {

        const text = card.textContent.toLowerCase();
        const cardCDC = card.dataset.cdc;

        const matchesSearch = text.includes(searchValue);

        const matchesCDC =
            selectedCDC === "all" ||
            cardCDC === selectedCDC;

        const showCard = matchesSearch && matchesCDC;

        card.hidden = !showCard;

        if (showCard) {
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


// ==========================================
// 3. GALLERY CATEGORY FILTER
// ==========================================

const galleryFilters = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

galleryFilters.forEach(button => {

    button.addEventListener("click", () => {

        // Remove previous active state

        galleryFilters.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        galleryItems.forEach(item => {

            const itemCategory = item.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                itemCategory === selectedCategory;

            item.hidden = !shouldShow;

        });

    });

});


// ==========================================
// 4. GALLERY IMAGE LIGHTBOX
// ==========================================

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.querySelector(".lightbox-close");

const galleryButtons = document.querySelectorAll(".gallery-open");

function openLightbox(image, caption) {

    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = image;
    lightboxImage.alt = caption;

    if (lightboxCaption) {
        lightboxCaption.textContent = caption;
    }

    lightbox.hidden = false;

    if (lightboxClose) {
        lightboxClose.focus();
    }

}

function closeLightbox() {

    if (!lightbox) return;

    lightbox.hidden = true;

    if (lightboxImage) {
        lightboxImage.src = "";
    }

}

galleryButtons.forEach(button => {

    button.addEventListener("click", () => {

        const image = button.dataset.image;
        const caption = button.dataset.caption;

        openLightbox(image, caption);

    });

});

if (lightboxClose) {

    lightboxClose.addEventListener("click", closeLightbox);

}

if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });

}

document.addEventListener("keydown", event => {

    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
        closeLightbox();
    }

});


// ==========================================
// 5. CONTACT FORM VALIDATION
// ==========================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        const name = document.getElementById("fullName").value.trim();

        if (formMessage) {

            formMessage.textContent =
                "Thank you, " + name +
                "! Your message passed the form validation demonstration.";

            formMessage.className = "success-message";

        }

        // Clear the demonstration form

        contactForm.reset();

    });

}


// ==========================================
// 6. CURRENT YEAR IN FOOTER
// ==========================================

document.querySelectorAll(".current-year").forEach(element => {

    element.textContent = new Date().getFullYear();

});


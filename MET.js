
// ============================
// M.E.T - MENUISERIE EBENISTE
// ============================

// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// FERMER LE MENU APRES UN CLIC

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// ANNEE AUTOMATIQUE

document.getElementById("year").textContent =
    new Date().getFullYear();

// FORMULAIRE DE CONTACT WHATSAPP

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    if (!nom || !telephone || !service || !message) {
        alert("Veuillez remplir tous les champs.");
        return;
    }

    const numeroWhatsApp = "221775277284";

    const texte =
        "Bonjour M.E.T - Menuiserie Ébéniste Thiarène !\n\n" +
        "Nom : " + nom + "\n" +
        "Téléphone : " + telephone + "\n" +
        "Service souhaité : " + service + "\n" +
        "Mon projet : " + message + "\n\n" +
        "Je souhaite obtenir des informations sur vos prestations.";

    const lienWhatsApp =
        "https://wa.me/" + numeroWhatsApp +
        "?text=" + encodeURIComponent(texte);

    window.open(lienWhatsApp, "_blank");

});

// ANIMATIONS AU DEFILEMENT

const elementsToAnimate = document.querySelectorAll(
    ".about-content, .about-image, .service-card, " +
    ".portfolio-item, .section-heading, .advantages-grid > div, " +
    ".contact-grid"
);

elementsToAnimate.forEach(function(element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.12
});

elementsToAnimate.forEach(function(element) {
    observer.observe(element);
});

// GALERIE PHOTO INTERACTIVE

const portfolioItems = document.querySelectorAll(".portfolio-item");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

portfolioItems.forEach(function(item) {

    item.addEventListener("click", function() {

        const image = item.querySelector("img");
        const title = item.querySelector("h3");

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightboxCaption.textContent = title.textContent;

        lightbox.classList.add("active");

    });

});

function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxImage.src = "";
}

lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

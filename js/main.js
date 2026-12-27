/* ----- MOBILE NAVIGATION MENU ----- */
function myMenuFunction() {
    const menuBtn = document.getElementById("myNavMenu");
    const menuIcon = document.getElementById("menuIcon");
    const toggleBtn = document.querySelector(".nav-menu-btn");

    const isOpen = menuBtn.classList.toggle("responsive");
    if (menuIcon) {
        menuIcon.className = isOpen ? "uil uil-times" : "uil uil-bars";
    }
    if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
    }
}

document.querySelectorAll(".nav-menu .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        const menuBtn = document.getElementById("myNavMenu");
        const menuIcon = document.getElementById("menuIcon");
        const toggleBtn = document.querySelector(".nav-menu-btn");
        if (menuBtn && menuBtn.classList.contains("responsive")) {
            menuBtn.classList.remove("responsive");
            if (menuIcon) menuIcon.className = "uil uil-bars";
            if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
        }
    });
});

/* ----- HEADER SHADOW ON SCROLL ----- */
window.addEventListener("scroll", headerShadow);

function headerShadow() {
    const navHeader = document.getElementById("header");
    if (!navHeader) return;

    if (window.scrollY > 40) {
        navHeader.style.boxShadow = "0 4px 18px rgba(20, 24, 48, 0.08)";
        navHeader.style.height = "70px";
    } else {
        navHeader.style.boxShadow = "none";
        navHeader.style.height = "82px";
    }
}

/* ----- TYPING EFFECT ----- */
if (typeof Typed !== "undefined") {
    new Typed(".typedText", {
        strings: [
            "Software Engineer",
            "Java & Spring Boot Developer",
            "Microservices Developer",
            "Full Stack Developer"
        ],
        loop: true,
        typeSpeed: 80,
        backSpeed: 50,
        backDelay: 1800
    });
}

/* ----- SCROLL REVEAL ANIMATION ----- */
if (typeof ScrollReveal !== "undefined") {
    const sr = ScrollReveal({
        origin: "top",
        distance: "40px",
        duration: 900,
        reset: false
    });

    sr.reveal(".featured-text-card", {});
    sr.reveal(".featured-greeting", { delay: 80 });
    sr.reveal(".featured-name", { delay: 140 });
    sr.reveal(".featured-text-info", { delay: 200 });
    sr.reveal(".featured-text-btn", { delay: 260 });
    sr.reveal(".social_icons", { delay: 300 });
    sr.reveal(".featured-image", { delay: 220 });
    sr.reveal(".top-header", {});
    sr.reveal(".experience-card", { delay: 100 });
    sr.reveal(".project-card", { interval: 140 });
    sr.reveal(".edu-card", { interval: 140 });

    const srLeft = ScrollReveal({
        origin: "left",
        distance: "40px",
        duration: 900,
        reset: false
    });
    srLeft.reveal(".about-info", { delay: 100 });
    srLeft.reveal(".contact-info", { delay: 100 });

    const srRight = ScrollReveal({
        origin: "right",
        distance: "40px",
        duration: 900,
        reset: false
    });
    srRight.reveal(".skills-grid", { delay: 100 });
    srRight.reveal(".form-control", { delay: 100 });
}

/* ----- ACTIVE NAV LINK ON SCROLL ----- */
const sections = document.querySelectorAll("section[id]");

function scrollActive() {
    const scrollY = window.scrollY;

    sections.forEach((current) => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 110;
        const sectionId = current.getAttribute("id");
        const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);
        if (!navLink) return;

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            navLink.classList.add("active-link");
        } else {
            navLink.classList.remove("active-link");
        }
    });
}

window.addEventListener("scroll", scrollActive);

/* ----- CONTACT FORM (MAILTO HANDLER) ----- */
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !message) {
            if (formStatus) formStatus.textContent = "Please fill in all fields.";
            return;
        }

        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:suhaswani001@gmail.com?subject=${subject}&body=${body}`;

        if (formStatus) {
            formStatus.textContent = "Opening your email client…";
        }
        contactForm.reset();
    });
}

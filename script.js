// ================================
// Mobile Navbar
// ================================

const menuBtn = document.querySelector(".menu-btn");
const menuLinks = document.querySelector(".menu-links");
const menuIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {

    menuLinks.classList.toggle("show");

    if (menuLinks.classList.contains("show")) {
        menuIcon.classList.remove("bx-menu");
        menuIcon.classList.add("bx-x");
    } else {
        menuIcon.classList.remove("bx-x");
        menuIcon.classList.add("bx-menu");
    }

});

// Close menu when a link is clicked

document.querySelectorAll(".menu-links a").forEach(link => {

    link.addEventListener("click", () => {

        menuLinks.classList.remove("show");

        menuIcon.classList.remove("bx-x");
        menuIcon.classList.add("bx-menu");

    });

});

// ================================
// Active Navbar
// ================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".menu-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});

// Highlight Home when page first loads
window.dispatchEvent(new Event("scroll"));


// ================================
// Contact Form + EmailJS
// ================================

document.addEventListener("DOMContentLoaded", function () {

    emailjs.init({
        publicKey: "BV8D1a04KaddGumIV"
    });

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) {
        console.error("Contact form not found!");
        return;
    }

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const phone = document.getElementById("contactPhone").value.trim();
        const message = document.getElementById("contactMessage").value.trim();


        // ================================
        // Required Field Validation
        // ================================

        if (!name || !email || !phone || !message) {
            alert("Please fill in all fields.");
            return;
        }


        // ================================
        // Email Validation
        // ================================

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }


        // ================================
        // Mobile Number Validation
        // ================================

        const phonePattern = /^[6-9][0-9]{9}$/;

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid 10-digit mobile number starting with 6, 7, 8, or 9.");
            return;
        }


        // ================================
        // EmailJS
        // ================================

        const templateParams = {
            from_name: name,
            from_email: email,
            phone: phone,
            message: message
        };

        emailjs.send(
            "service_4h14lk8",
            "template_nn49vya",
            templateParams
        )
        .then(function () {

            alert("Message sent successfully!");

            contactForm.reset();

        })
        .catch(function (error) {

            console.error("EmailJS Error:", error);

            alert("Failed to send message. Please try again.");

        });

    });

});
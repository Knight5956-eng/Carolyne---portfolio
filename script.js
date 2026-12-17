
// =====================================
// CAROLYNE'S ENGINEERING PORTFOLIO
// JavaScript Functionality
// =====================================

// 1. Welcome message in browser console
console.log("Welcome to Carolyne's Engineering Portfolio!");

// 2. Highlight navigation link when clicked
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => item.classList.remove("active"));
        link.classList.add("active");
    });
});

// 3. Reveal sections as they enter the screen
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.12
});

sections.forEach(section => {
    section.classList.add("reveal");
    observer.observe(section);
});

// 4. Automatically update footer year
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Carolyne Atieno Onyango. Built with curiosity and code.`;
}

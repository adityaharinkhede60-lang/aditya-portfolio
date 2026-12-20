
// Smooth reveal animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
});

// Current year in footer
document.querySelector("footer p").innerHTML =
    `© ${new Date().getFullYear()} Aditya Harinkhede | All Rights Reserved`;

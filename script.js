// Mobile Menu
const menuIcon = document.getElementById("menuIcon");
const mobileMenu = document.getElementById("mobileMenu");

menuIcon.addEventListener("click", () => {
    mobileMenu.style.display =
        mobileMenu.style.display === "flex" ? "none" : "flex";
});

// Dark Mode
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Save preference
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-mode") ? "dark" : "light"
    );
});

// Load preference on start
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

// === Floating Particles === //
const particleContainer = document.getElementById("particles");
const particleCount = 28;  // adjust density

function createParticle() {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    const size = Math.random() * 4 + 2; 
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    particle.style.left = Math.random() * 100 + "%";

    const duration = Math.random() * 6 + 6; 
    particle.style.animationDuration = `${duration}s`;

    particleContainer.appendChild(particle);

    // Remove when animation ends & create a new one
    setTimeout(() => {
        particle.remove();
        createParticle();
    }, duration * 1000);
}

// Spawn particles
for (let i = 0; i < particleCount; i++) {
    createParticle();
}

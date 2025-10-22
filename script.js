// Show current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Navbar toggle for mobile
const toggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
toggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Contact form (demo alert)
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Thanks! Your message has been sent (demo).");
});

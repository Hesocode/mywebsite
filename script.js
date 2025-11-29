// Toggle menu on mobile
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Fade-in effect
const faders = document.querySelectorAll('.fade');

window.addEventListener('scroll', () => {
  faders.forEach(fade => {
    const rect = fade.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      fade.classList.add('visible');
    }
  });
});

// Run fade once on load
window.dispatchEvent(new Event('scroll'));
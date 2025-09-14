// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Traffic light animation
let currentLight = 0;
const lights = document.querySelectorAll('.traffic-light');
function animateTrafficLights() {
  lights.forEach(light => light.classList.remove('active'));
  lights[currentLight].classList.add('active');
  currentLight = (currentLight + 1) % lights.length;
}
setInterval(animateTrafficLights, 2000);

// Form submission
document.querySelector('form').addEventListener('submit', e => {
  e.preventDefault();
  alert("Thank you for your interest! We'll get back to you soon.");
  e.target.reset();
});

// Mobile menu toggle
document.querySelector('.mobile-menu').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('show');
});

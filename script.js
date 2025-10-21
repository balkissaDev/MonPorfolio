// Effet dynamique sur le titre du hero
const heroTitle = document.querySelector('.hero h2');
let colors = ["#00e0ff", "#ff4081", "#ffeb3b", "#4caf50"];
let i = 0;

setInterval(() => {
  heroTitle.style.color = colors[i % colors.length];
  i++;// MENU BURGER RESPONSIVE
  const burger = document.querySelector('.burger');
  const navLinks = document.querySelector('nav ul.nav-links');
  
  burger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    burger.classList.toggle('toggle');
  });
  
}, 1500);
function clickEffect(element) {
    element.classList.add("clicked");
    setTimeout(() => {
      element.classList.remove("clicked");
    }, 200);
  }
  // Rendre le burger cliquable
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  nav.classList.toggle('active');
});
// Animation d'apparition des projets
const projectCards = document.querySelectorAll('.project-card');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

projectCards.forEach((card) => observer.observe(card));

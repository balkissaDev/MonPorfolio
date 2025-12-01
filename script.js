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
  
  // Animation Header Scroll
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (window.scrollY > 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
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
// Pourcentages des compétences
const skills = [
  { id: "htmlPercent", value: 95 },
  { id: "cssPercent", value: 90 },
  { id: "jsPercent", value: 70 },
  { id: "reactPercent", value: 55 }
];

let animated = false;

// Fonction d'animation
function animateCircles() {
  if (animated) return;
  animated = true;

  skills.forEach(skill => {
    let start = 0;
    const end = skill.value;
    const element = document.getElementById(skill.id);
    const circle = element.parentElement.parentElement;

    const animate = setInterval(() => {
      if (start >= end) {
        clearInterval(animate);
      } else {
        start++;
        element.textContent = start + "%";
        circle.style.background = `conic-gradient(#FF6B6B ${start * 3.6}deg, #eee 0deg)`;
      }
    }, 20);
  });
}
skills.push(
  { id: "pythonPercent", value: 65 },
  { id: "djangoPercent", value: 50 },
  { id: "phpPercent", value: 30 },
  { id: "apiPercent", value: 75 },
  { id: "dbPercent", value: 70 },
  { id: "flutterPercent", value: 45 },
  { id: "figmaPercent", value: 88 },
  { id: "designPercent", value: 82 },
  { id: "maintenancePercent", value: 50 },
  { id: "networkPercent", value: 47 }
);

// Déclenche l'animation quand on atteint la section
window.addEventListener("scroll", () => {
  const section = document.getElementById("skill");
  const position = section.getBoundingClientRect().top;

  if (position < window.innerHeight - 100) {
    animateCircles();
  }
});

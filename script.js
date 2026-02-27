document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');

  const bannu = document.getElementById("bannu");
  if (bannu) {
    const text = "Venkata Sasidhar Guturi";
    let index = 0;
    function type() {
      if (index < text.length) {
        bannu.textContent += text.charAt(index);
        index++;
        setTimeout(type, 150);
      }
    }
    type();
  }
  const fadeElems = document.querySelectorAll('.section, .btn');

  function checkFade() {
    const triggerBottom = window.innerHeight * 0.85;
    fadeElems.forEach(elem => {
      const top = elem.getBoundingClientRect().top;
      if (top < triggerBottom) {
        elem.classList.add('visible');
      }
    });
  }
  window.addEventListener('scroll', checkFade);
  checkFade();


  const hamburger = document.querySelector('.hamburger');
  const navbar = document.querySelector('.navbar');

  hamburger.addEventListener('click', () => {
    navbar.classList.toggle('nav-open');
  });

  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navbar.classList.contains('nav-open')) {
        navbar.classList.remove('nav-open');
      }
    });
  });
});

/*===== MOBILE MENU TOGGLE =====*/
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav__link');

// Toggle menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
    });
}

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
    });
});

/*===== ACTIVE LINK ON SCROLL =====*/
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active-link');
        }
    });
});

/*===== SCROLL REVEAL ANIMATION =====*/
if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        origin: 'bottom',
        distance: '60px',
        duration: 2000,
        delay: 200,
        reset: false
    });

    // Reveal elements
    sr.reveal('.hero__text', { origin: 'left', delay: 100 });
    sr.reveal('.hero__image', { origin: 'right', delay: 100 });
    sr.reveal('.section__header', {});
    sr.reveal('.about__content', { interval: 200 });
    sr.reveal('.expertise__container .skill-card', { interval: 100 });
    sr.reveal('.work__grid .work__card', { interval: 100 });
    sr.reveal('.contact__content', { interval: 200 });
}
 

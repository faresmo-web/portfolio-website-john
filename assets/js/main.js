/*==================== MENU SHOW & HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu'),
    navClose = document.getElementById('nav-close'),
    navToggle = document.getElementById('nav-toggle');

/*===== MENU SHOW =====*/
if(navToggle){
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}
/*===== MENU HIDE =====*/
if(navClose){
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLinks = document.querySelectorAll('.nav-link');
function linkAction(){
    navMenu.classList.remove('show-menu');
}
navLinks.forEach(n => n.addEventListener('click', linkAction));

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]');

function scrollActive(){
    const scrollY = window.scrollY;
    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop    = current.offsetTop - 120;
        const sectionId     = current.getAttribute('id');
        const link = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);
        if(link){
            if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
                link.classList.add('active-link');
            } else {
                link.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

/*==================== ACCORDION ====================*/
const accordionItems = document.querySelectorAll('.accordion-item');

accordionItems.forEach((item) => {
    const header  = item.querySelector('.accordion-header');
    const content = item.querySelector('.accordion-content');

    header.addEventListener('click', () => {
        const isOpen = item.classList.toggle('accordion-open');
        content.style.height = isOpen ? content.scrollHeight + 'px' : '0';

        accordionItems.forEach((other) => {
            if(other !== item && other.classList.contains('accordion-open')){
                other.querySelector('.accordion-content').style.height = '0';
                other.classList.remove('accordion-open');
            }
        });
    });
});

/*==================== TESTIMONIALS ====================*/
const swiper = new Swiper('.testimonials-swiper', {
    loop: true,
    speed: 1000,
    navigation: {
        nextEl: '.next-btn',
        prevEl: '.prev-btn',
    },
    breakpoints: {
        0:   { slidesPerView: 1, spaceBetween: 16 },
        640: { slidesPerView: 2, spaceBetween: 24 },
        900: { slidesPerView: 2, spaceBetween: 32 },
    },
});

/*==================== DARK LIGHT THEME ====================*/
const themeToggle  = document.getElementById('theme-toggle');
const themeIcon    = themeToggle ? themeToggle.querySelector('i') : null;
const bodyEl       = document.body;
const savedTheme   = localStorage.getItem('selected-theme')  || 'dark';
const savedIcon    = localStorage.getItem('selected-icon')   || 'ri-sun-fill';

function applyTheme(theme, icon){
    if(theme === 'light'){
        bodyEl.classList.add('light-theme');
    } else {
        bodyEl.classList.remove('light-theme');
    }
    if(themeIcon) themeIcon.className = icon;
}

applyTheme(savedTheme, savedIcon);

if(themeToggle){
    themeToggle.addEventListener('click', () => {
        const isLight = bodyEl.classList.toggle('light-theme');
        const icon    = isLight ? 'ri-moon-fill' : 'ri-sun-fill';
        const theme   = isLight ? 'light' : 'dark';
        if(themeIcon) themeIcon.className = icon;
        localStorage.setItem('selected-theme', theme);
        localStorage.setItem('selected-icon', icon);
    });
}

/*==================== PRICING MODAL ====================*/
const pricingModal  = document.getElementById('pricing-modal');
const modalClose    = document.getElementById('modal-close');
const modalPlanName = document.getElementById('modal-plan-name');
const pricingBtns   = document.querySelectorAll('.pricing-btn');

pricingBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const plan = btn.getAttribute('data-plan') || '';
        if(modalPlanName) modalPlanName.textContent = plan;
        if(pricingModal)  pricingModal.classList.add('show-modal');
    });
});

if(modalClose && pricingModal){
    modalClose.addEventListener('click', () => {
        pricingModal.classList.remove('show-modal');
    });
    pricingModal.addEventListener('click', (e) => {
        if(e.target === pricingModal) pricingModal.classList.remove('show-modal');
    });
}

/*==================== CONTACT FORM ====================*/
const contactForm    = document.getElementById('contact-form');
const contactMessage = document.getElementById('contact-message');

if(contactForm){
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if(contactMessage){
            contactMessage.textContent = "✅ Your message has been sent! I'll get back to you soon.";
            setTimeout(() => { contactMessage.textContent = ''; }, 5000);
        }
        contactForm.reset();
    });
}

/*==================== SCROLL REVEAL ANIMATION ====================*/
if(typeof ScrollReveal !== 'undefined'){
    const sr = ScrollReveal({
        origin:   'top',
        distance: '40px',
        duration: 800,
        delay:    100,
        viewFactor: 0.05,
    });

    sr.reveal('.services-card',    { interval: 150 });
    sr.reveal('.about-wrapper',    { origin: 'left' });
    sr.reveal('.about-content',    { origin: 'right' });
    sr.reveal('.about-box',        { interval: 150 });
    sr.reveal('.portfolio-item',   { interval: 150 });
    sr.reveal('.testimonial-card', { interval: 150 });
    sr.reveal('.pricing-card',     { interval: 150 });
    sr.reveal('.contact-item',     { interval: 100 });
    sr.reveal('.contact-form',     { origin: 'right' });
}

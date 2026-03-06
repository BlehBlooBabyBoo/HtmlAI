// Easter Egg Logic
const eggTrigger = document.getElementById('egg-trigger');
const eggOverlay = document.getElementById('easter-egg-container');
const eggSound = document.getElementById('egg-sound');

eggTrigger.addEventListener('click', () => {
    eggSound.currentTime = 0; 
    eggSound.play();
    eggOverlay.classList.add('egg-active');
    setTimeout(() => {
        eggOverlay.classList.remove('egg-active');
    }, 1500);
});

// Reveal Images on Scroll
const revealImages = () => {
    const containers = document.querySelectorAll('.hover-container');
    containers.forEach(container => {
        const windowHeight = window.innerHeight;
        const revealTop = container.getBoundingClientRect().top;
        if (revealTop < windowHeight - 100) {
            container.classList.add('reveal');
        }
    });
};

window.addEventListener('scroll', revealImages);
window.addEventListener('load', revealImages);

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(0, 0, 0, 0.9)';
        nav.style.padding = '20px 8%';
    } else {
        nav.style.background = 'rgba(0, 0, 0, 0.7)';
        nav.style.padding = '30px 8%';
    }
});
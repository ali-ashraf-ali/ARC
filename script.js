// Dynamic Navbar on Scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger Menu Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
});

// Background Image Slider with Zoom Effect
const backgroundImages = document.querySelectorAll('.hero-map-bg');
let currentIndex = 0;

function cycleBackgrounds() {
    const nextIndex = (currentIndex + 1) % backgroundImages.length;

    // Remove active class from all images
    backgroundImages.forEach(img => img.classList.remove('active'));

    // Add active class to the next image after a small delay
    setTimeout(() => {
        backgroundImages[nextIndex].classList.add('active');
        currentIndex = nextIndex;
    }, 100); // Small delay to ensure smooth transition
}

// Start the automatic cycling every 8 seconds
setInterval(cycleBackgrounds, 8000);

// Fix for initial zoom effect:
// Remove the initial 'active' class from the first image
// and add it back after a tiny delay
document.addEventListener('DOMContentLoaded', () => {
    // Make sure all images start without the active class
    backgroundImages.forEach(img => img.classList.remove('active'));

    // Add the active class to the first image after a slight delay
    setTimeout(() => {
        backgroundImages[0].classList.add('active');
    }, 50); // 50ms delay is enough
});
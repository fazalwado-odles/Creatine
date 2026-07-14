/* ==========================================================================
   MOMENTOUS CREATINE LANDING PAGE JAVASCRIPT (UPDATED)
   Interactivity: Hero Full-Screen Background Slider & Scroll Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // Hero Slider Engine
    // ==========================================================================
    const heroSection = document.getElementById('hero');
    const bgSlides = document.querySelectorAll('.hero-bg-slide');
    
    let currentSlide = 0;
    const totalSlides = bgSlides.length;
    const slideDuration = 2500; // Rotate every 2.5 seconds

    // Slide theme definitions: 0 & 1 are dark (gym/jogger), 2 is light (creatine tub)
    const slideThemes = ['dark', 'dark', 'light'];

    function changeSlide() {
        if (totalSlides === 0) return;

        // Remove active class from current slide
        bgSlides[currentSlide].classList.remove('active');
        
        // Calculate next slide index
        currentSlide = (currentSlide + 1) % totalSlides;
        
        // Add active class to next slide
        bgSlides[currentSlide].classList.add('active');

        // Apply active slide index state on section class list (for color transitions)
        heroSection.className = `hero-section slide-theme-${slideThemes[currentSlide]} active-slide-${currentSlide}`;
    }

    // Initialize auto rotation if slides exist
    if (totalSlides > 0) {
        setInterval(changeSlide, slideDuration);
    }


    // ==========================================================================
    // Intersection Observer for Scroll Animations
    // ==========================================================================
    const animatedElements = document.querySelectorAll('.fade-in-section');

    const observerOptions = {
        root: null, // Viewport
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Unobserve after animating to keep page lightweight
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach(element => {
        scrollObserver.observe(element);
    });

});

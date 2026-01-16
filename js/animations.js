// ============================================
// Scroll Animations using Intersection Observer
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve after animation to improve performance
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Add fade-in class to elements that should animate
    const animateElements = document.querySelectorAll(`
        .benefit-card,
        .step,
        .use-case-card,
        .pricing-card,
        .testimonial-card,
        .feature-item,
        .problem-item
    `);
    
    animateElements.forEach((el, index) => {
        el.classList.add('fade-in');
        // Stagger animation delay
        el.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(el);
    });
    
    // Hero text animation
    const heroText = document.querySelector('.hero-text');
    if (heroText) {
        heroText.classList.add('fade-in');
        observer.observe(heroText);
    }
    
    // Hero visual animation
    const heroVisual = document.querySelector('.hero-visual');
    if (heroVisual) {
        heroVisual.classList.add('slide-in-right');
        observer.observe(heroVisual);
    }
    
    // Section headlines animation
    const sectionHeadlines = document.querySelectorAll('.section-headline');
    sectionHeadlines.forEach(headline => {
        headline.classList.add('fade-in');
        observer.observe(headline);
    });
});

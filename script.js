document.addEventListener('DOMContentLoaded', () => {
    // Set current year in footer
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // --- SCROLL REVEAL ANIMATIONS ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // --- STICKY NAV HIGHLIGHTING ON SCROLL ---
    const sections = document.querySelectorAll('.menu-section');
    const navLinks = document.querySelectorAll('.nav-list a');
    const navContainer = document.querySelector('.nav-list');
    
    // Offset accounts for sticky header + sticky nav heights
    const scrollOffset = 180; 

    function onScroll() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // Add a little buffer so it highlights right before it hits the padding
            if (window.scrollY >= (sectionTop - scrollOffset)) {
                if (section.getAttribute('id')) {
                    current = section.getAttribute('id');
                }
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
                
                // Horizontally scroll the nav container to keep active tab in view perfectly
                const linkLeft = link.offsetLeft;
                const containerWidth = navContainer.clientWidth;
                const linkWidth = link.clientWidth;
                
                navContainer.scrollTo({
                    left: linkLeft - (containerWidth / 2) + (linkWidth / 2),
                    behavior: 'smooth'
                });
            }
        });
    }

    // Use passive listener for better scroll performance on mobile
    window.addEventListener('scroll', onScroll, { passive: true });

    // Note: We deliberately removed the Javascript 'click' override for navigation.
    // CSS 'scroll-behavior: smooth' and 'scroll-padding-top' handle this natively 
    // and much more reliably on mobile browsers like Safari/iOS!
});

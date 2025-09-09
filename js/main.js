// Main JS for Portfolio Website
document.addEventListener('DOMContentLoaded', function() {
    // Animate navbar on load
    const nav = document.querySelector('.main-nav');
    if (nav) {
        setTimeout(() => nav.classList.add('nav-loaded'), 100);
    }

    // Animate experience/project sections on load and scroll

    function revealSections() {
        document.querySelectorAll('.experience-block, .about-flex').forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight - 80) {
                section.classList.add('section-visible');
            }
        });
    }
    window.addEventListener('scroll', revealSections);
    revealSections(); // Initial call on load

    // Example: Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.length > 1 && document.querySelector(href)) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

export default function () {
    const header = document.querySelector('.header');
    const footer = document.querySelector('.footer');
    if (!header || !footer) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                header.classList.add('footer-in');
            } else {
                header.classList.remove('footer-in');
            }
        });
    }, {
        rootMargin: '0px 0px -30% 0px'
    });

    observer.observe(footer);
}
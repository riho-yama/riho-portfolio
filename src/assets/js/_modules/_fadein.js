export default function () {
    const fadeins = document.querySelectorAll('.fadein');
    if (!fadeins.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if(!entry.isIntersecting) return;
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
        })
    },{
        rootMargin: '0px 0px -30% 0px'
    })
    fadeins.forEach((fadein) => observer.observe(fadein));
}
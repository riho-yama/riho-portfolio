export default function () {
    const actives = document.querySelectorAll('.js-active');
    if(!actives.length) return;
    
    const activeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(!entry.isIntersecting) return;
            entry.target.classList.add('move');
            activeObserver.unobserve(entry.target)
        })
    },{
        rootMargin: '0px 0px -30% 0px'
    })
    actives.forEach((active) => activeObserver.observe(active));
}
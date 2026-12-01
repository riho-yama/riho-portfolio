export default function () {
    const nav = document.querySelector('[data-menu]');
    if (!nav) return;

    const links = nav.querySelectorAll('a[href^="#"]');
    if (!links.length) return;

    const list = nav.querySelector('ul');

    const sections = [...links].map((link) => document.querySelector(link.hash));
    
    const setCurrent = (index) => {
        links.forEach((link, i) => {
            if(i === index) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
        const item = links[index].closest('li');
        list.style.setProperty('--dot-y', `${item.offsetTop}px`);
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if(!entry.isIntersecting) return;
            setCurrent(sections.indexOf(entry.target));
        });
    },{
        rootMargin: '-50% 0px -50% 0px'
    })

    sections.forEach((section) =>{
        if (section) observer.observe(section);
    }) 
}
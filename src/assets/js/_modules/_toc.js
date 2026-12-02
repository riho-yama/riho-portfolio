export default function () {
    const nav = document.querySelector('[data-toc]');
    if (!nav) return;

    const links = nav.querySelectorAll('a[href^="#"]');
    if (!links.length) return;

    const list = nav.querySelector('ol');

    const sections = [...links].map((link) => document.querySelector(link.hash));
    
    const setCurrent = (index) => {
        links.forEach((link, i) => {
            if(i === index) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
            link.closest('li').classList.toggle('active', i === index);
        });
        const item = links[index].closest('li');
        list.style.setProperty('--bar-y', `${item.offsetTop}px`);
        list.style.setProperty('--bar-h', `${item.offsetHeight}px`);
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
    setCurrent(0);
}
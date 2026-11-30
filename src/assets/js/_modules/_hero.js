export default function () {
    const hero = document.querySelector('.hero');
    if(!hero) return;
    
    window.addEventListener('load', () => {
        document.fonts.ready.then(() => {
            hero.classList.add('start');
        });
    });
}
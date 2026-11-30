
export default function () {
    const header = document.querySelector('[data-header]');
    if (!header) return;
    // 視差効果を減らす設定の人対象
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lastY = window.scrollY;
    window.addEventListener('scroll',() => {
        const currentY = window.scrollY;
        if(currentY <= header.offsetHeight){
            header.classList.remove('hidden');
        }else if(currentY > lastY){
            header.classList.add('hidden');
        } else {
            header.classList.remove('hidden');
        }

        lastY = currentY;
    },{ passive: true });
    
}

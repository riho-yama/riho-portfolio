/**
 * Worksのサムネイル動画
 * - PC（ホバーできる端末）：[data-hover-video] にマウスが乗ったら再生、離れたら停止
 * - SP：画面に入ったら再生、出たら停止（IntersectionObserver）
 * - 再生中は [data-hover-video] に .active を付ける（CSSで動画が表示される）
 * - prefers-reduced-motion: reduce のときは自動再生しない
 */
export default function () {
   const items = document.querySelectorAll('[data-hover-video]');
   if(!items.length) return;

    // 動きを減らす設定なら、自動再生しない（静止画のまま）
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
   
    items.forEach((item) => {
        const video = item.querySelector('video');
        if(!video) return;

        video.addEventListener('playing',() => item.classList.add('active'));
        video.addEventListener('pause',() => item.classList.remove('active'));
    });
        
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if(canHover) {
        items.forEach((item) => {
            const video = item.querySelector('video');
            if(!video) return;

            item.addEventListener('mouseleave', () => {
                video.play().catch(() => {});
            });
            item.addEventListener('mouseenter', () => {
                video.pause();
            });
        });
    } else {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if(!video) return;
                if(entry.isIntersecting) {
                    video.play().catch(() => {});
                } else {
                    video.pause();
                }
            });
        },{
          threshold: 0.5  
        });
        items.forEach((item) => observer.observe(item));
    }
    
}
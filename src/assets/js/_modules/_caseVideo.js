
export default function () {
    const videos = document.querySelectorAll('[data-case-video]');
    if (!videos.length) return;
    
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            const video = entry.target;

            if(entry.isIntersecting){
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });
    },{
        threshold: 0.3
    })
    
    videos.forEach((video) => {
        observer.observe(video);

        if (!video.loop) {
            video.addEventListener('ended', () => {
                observer.unobserve(video);
            }, { once: true });
        }
    });

}

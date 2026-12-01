export default function () {
    
    const hero = document.querySelector('.hero');
    if (!hero) return;

    window.addEventListener('load', () => {
        document.fonts.ready.then(() => {
            hero.classList.add('start');
            document.querySelector('.header').classList.add('start');
        });
    });

    const label = document.querySelector('.hero_label');
    if(!label) return ;

    const text = label.textContent.trim();
    const chars = [...text];
    label.textContent = '';
    // 読み上げソフト用
    const hidden = document.createElement('span');
    hidden.className = 'visually_hidden';
    hidden.textContent = text;
    label.append(hidden);

    const wrap = document.createElement('span');
    wrap.className = 'hero_label-type';
    wrap.setAttribute('aria-hidden', 'true');

    chars.forEach((char, i) => {
        const span = document.createElement('span');
        span.textContent = char;
        span.style.setProperty('--i', i);
        wrap.append(span);
    })
    wrap.style.setProperty('--total', chars.length);
    label.append(wrap);   
}

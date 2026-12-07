export default function () {
    
    const header = document.querySelector('.header');
    const hero = document.querySelector('.hero');
    const caseEl = document.querySelector('.case');

    document.addEventListener('op:end', () => {
        document.fonts.ready.then(() => {
            header.classList.add('start');
            if (hero) hero.classList.add('start');
            if (caseEl) caseEl.classList.add('start');
        });
    });

    if(!hero) return;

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

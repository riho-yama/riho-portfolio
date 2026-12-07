import { gsap } from "gsap";

const notifyEnd = () => document.dispatchEvent(new CustomEvent('op:end'));

export default function () {
    const op = document.querySelector('#op');
    if (!op) {
        window.addEventListener('load', notifyEnd);
        return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        op.remove();
        window.addEventListener('load', notifyEnd);
        return;
    }
    
    let seen = false;
    try {
        seen = sessionStorage.getItem('opSeen') === '1';
    } catch (e) {}

    if(seen) {
        op.remove();
        window.addEventListener('load', notifyEnd);
        return;
    }

    try{
        sessionStorage.setItem('opSeen', '1');
    } catch (e) {}

    document.documentElement.classList.add('is-op');

    window.addEventListener('load', () => {
        play(op);
    });
}

function play(root) {
    const q = (s) => root.querySelector(s);
    const qa = (s) => [...root.querySelectorAll(s)];

    const main = q('#opMain');
    const subs = qa('.op_mount');
    const ground = q('#opGround');
    const ball = q('#opBall');
    const ballIn = q('#opBallIn');
    const aura = q('#opAura');
    const [ringOuter, ringMid, wave1, wave2, ringCore] = qa('#opAura > *');

    const PEAK = '760 384';
    const R = 16;
    const JUMP = 80;
    const CLIMB = 1.5;

    gsap.set([main, ...subs], { y: 700 });
    gsap.set(ground, { scaleX: 0, svgOrigin: '720 900' });
    gsap.set(ball, { autoAlpha: 0, x: 248.3, y: 889.1 });
    gsap.set(ballIn, { transformOrigin: '50% 100%' });
    gsap.set([ringOuter, ringMid, wave1, wave2, ringCore], { autoAlpha: 1, scale: 0, svgOrigin: PEAK });
    gsap.set(aura, { svgOrigin: PEAK, });
    gsap.set(q('.op_svg'), { visibility: 'visible' });

    const tl = gsap.timeline({ onComplete: () => finish(root) });



    tl.to(ground, { scaleX: 1, duration: 0.6, ease: 'power3.inOut' }, 0);

    tl.to(main, { y: 0, duration: 1, ease: 'power3.out' }, 0.2);

    tl.to(subs, { y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.14 }, 0.4);

    tl.to(ball, { autoAlpha: 1, duration: 0.2 }, 1.25);
    tl.fromTo(ballIn, { scale: 0 }, { scale: 1, duration: 0.35, ease: 'back.out(2.5)' }, 1.25);

    tl.to(ball, {
        motionPath: { path: '#opBallPath' },
        duration: CLIMB,
        ease: 'power3.inOut',
    }, 1.5);

    let t = 1.5 + CLIMB;

    tl.to(ballIn, { scaleX: 1.35, scaleY: 0.7, duration: 0.08, ease: 'power2.out' }, t);
    tl.to(ballIn, { scaleX: 0.82, scaleY: 1.12, duration: 0.1, ease: 'power2.inOut' }, t + 0.08);
    tl.to(ball, { y: `-=${JUMP}`, duration: 0.28, ease: 'power2.out' }, t + 0.08);
    tl.to(ballIn, { scaleX: 1, scaleY: 1, duration: 0.2, ease: 'power2.inOut' }, t + 0.18);
    tl.to(ball, { y: `+=${JUMP}`, duration: 0.28, ease: 'power2.in' }, t + 0.38);
    tl.to(ballIn, { scaleX: 0.86, scaleY: 1.16, duration: 0.2, ease: 'power2.in' }, t + 0.46);
    t += 0.66;
    tl.to(ballIn, { scaleX: 1.5, scaleY: 0.55, duration: 0.07, ease: 'power2.out' }, t);
    tl.to(ballIn, { scaleX: 1, scaleY: 1, duration: 0.6, ease: 'elastic.out(1, 0.35)' }, t + 0.07);

    const A = t + 0.2;
    tl.set(ringCore, { scale: R / 250 }, A);
    tl.set(ball, { autoAlpha: 0 }, A);
    tl.to(ringCore, { scale: 1, duration: 0.75, ease: 'expo.inOut' }, A);
    tl.to(ringMid, { scale: 1, duration: 0.9, ease: 'expo.out' }, A + 0.3);
    tl.to(ringOuter, { scale: 1, duration: 0.9, ease: 'expo.out' }, A + 0.38);
    [wave1, wave2].forEach((w, i) => {
        tl.fromTo(w,
            { scale: 0.85, autoAlpha: 0.9 },
            { scale: 1.2, autoAlpha: 0, duration: 1.1, ease: 'power2.out', immediateRender: false },
            A + 0.48 + i * 0.22);
    });

    const S = A + 0.65;
    const hole = { r: 0 };
    tl.call(() => {
        const b = ringCore.getBoundingClientRect();
        root.style.setProperty('--hx', `${b.left + b.width / 2}px`);
        root.style.setProperty('--hy', `${b.top + b.height / 2}px`);
        root.classList.add('is-revealing');

    }, null, S);


    tl.to(hole, {
        r: () => Math.hypot(window.innerWidth, window.innerHeight) + 40,
        duration: 0.9,
        ease: 'power3.inOut',
        onUpdate: () => root.style.setProperty('--hole', `${hole.r}px`),
    }, S);
    tl.to(aura, { scale: 1.8, duration: 0.9, ease: 'power3.inOut' }, S);
    tl.call(notifyEnd, null, S + 0.3);
}

function finish(root) {
    document.documentElement.classList.remove('is-op');
    root.remove();
}



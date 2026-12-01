
export default function () {
    const button = document.querySelector('[data-menu-button]');
    const menu = document.querySelector('[data-menu]');
    const content = document.querySelector('.content');

    if(!button || !menu) return;

    const links = menu.querySelectorAll('a');

    const open = () => {
        button.setAttribute('aria-expanded', 'true');
        menu.setAttribute('aria-hidden', 'メニューを閉じる');
        menu.classList.add('show');
        content.classList.add('hidden');
        document.body.classList.add('noscroll');
    }

    const close = () => {
        button.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'メニューを開く');
        menu.classList.remove('show');
        content.classList.remove('hidden');
        document.body.classList.remove('noscroll');
    }

    button.addEventListener('click', () => {
        const isOpen = button.getAttribute('aria-expanded') === 'true';

        if(isOpen) {
            close();
        } else {
            open();
        }
    });

    links.forEach((link) => {
        link.addEventListener('click', close);
    });


}

function initNav() {
    const hamburger = document.querySelector('.nav__hamburger');
    const menu = document.querySelector('.nav__menu');
    const navLinks = document.querySelectorAll('.nav__link');

    function openMenu() {
        menu.classList.add('nav__menu--open');
        hamburger.classList.add('nav__hamburger--open');
        hamburger.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
        menu.classList.remove('nav__menu--open');
        hamburger.classList.remove('nav__hamburger--open');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', () => {
        const isOpen = menu.classList.contains('nav__menu--open');
        isOpen ? closeMenu() : openMenu();
    });

    // Fecha o menu ao clicar em um link
    navLinks.forEach(link => link.addEventListener('click', closeMenu));
}

document.addEventListener('DOMContentLoaded', initNav);
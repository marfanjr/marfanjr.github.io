// Builds the e-mail link at runtime so simple scrapers don't harvest the address.
function initContact() {
    document.querySelectorAll('.js-email').forEach(link => {
        const address = `${link.dataset.user}@${link.dataset.domain}`;
        link.href = `mailto:${address}`;
        link.textContent = address;
    });
    document.querySelectorAll('.js-year').forEach(el => {
        el.textContent = new Date().getFullYear();
    });
}

document.addEventListener('DOMContentLoaded', initContact);

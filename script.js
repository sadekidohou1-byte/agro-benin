document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    // Ouvrir/Fermer le menu mobile
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animation du bouton burger (optionnel)
        menuToggle.classList.toggle('is-active');
    });

    // Fermer le menu quand on clique sur un lien
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
});
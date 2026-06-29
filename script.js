document.addEventListener('DOMContentLoaded', () => {
    
    // --- HEADER SCROLL (Gris transparent) ---
    const mainHeader = document.getElementById('mainHeader');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });

    // --- MENU MOBILE ---
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            // Change l'icône burger en croix
            const icon = menuToggle.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.className = 'fas fa-times';
                // Pour que le menu mobile ait un fond si on n'a pas scrollé
                mainHeader.classList.add('scrolled');
            } else {
                icon.className = 'fas fa-bars';
                if (window.scrollY <= 50) {
                    mainHeader.classList.remove('scrolled');
                }
            }
        });
    }

    // --- BANNIÈRE DE COOKIES ---
    const cookieBanner = document.getElementById('cookieBanner');
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieReject = document.getElementById('cookieReject');

    // Vérifie si l'utilisateur a déjà fait un choix
    if (cookieBanner && !localStorage.getItem('cookieConsent')) {
        // Affiche la bannière après un court délai
        setTimeout(() => {
            cookieBanner.style.display = 'block';
        }, 1000);
    }

    if (cookieAccept) {
        cookieAccept.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'accepted');
            cookieBanner.style.display = 'none';
        });
    }

    if (cookieReject) {
        cookieReject.addEventListener('click', () => {
            localStorage.setItem('cookieConsent', 'rejected');
            cookieBanner.style.display = 'none';
        });
    }
});
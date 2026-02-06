// İkonları çalıştır
lucide.createIcons();

// Animasyonları başlat
AOS.init({
    duration: 800,
    easing: 'ease-out',
    once: true
});

// Navbar için ufak bir scroll efekti
const nav = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.4)';
    } else {
        nav.style.boxShadow = 'none';
    }
});
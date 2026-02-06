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

/* --- HAMBURGER MENÜ MANTIĞI --- */

const hamburger = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = hamburger.querySelector('i'); // İkonu seç

hamburger.addEventListener('click', () => {
    // Menüyü aç/kapat
    mobileMenu.classList.toggle('active');
    hamburger.classList.toggle('active');

    // İkonu değiştir (Menu <-> X)
    // Lucide ikonlarını kullandığımız için veri niteliğini değiştirip yeniden oluşturuyoruz
    if (mobileMenu.classList.contains('active')) {
        menuIcon.setAttribute('data-lucide', 'x'); // Çarpı yap
    } else {
        menuIcon.setAttribute('data-lucide', 'menu'); // Menü yap
    }
    lucide.createIcons(); // İkonları güncelle
});

// Menüdeki bir linke tıklanınca menüyü kapat (Kullanıcı deneyimi için)
document.querySelectorAll('.mobile-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
        menuIcon.setAttribute('data-lucide', 'menu');
        lucide.createIcons();
    });
});
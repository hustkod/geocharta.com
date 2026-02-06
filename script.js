// İkonları Yükle
lucide.createIcons();

// AOS Animasyon Başlatma
AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 100
});

// Arka Plan Grid Animasyonu (Daha teknik, harita ızgarası gibi)
const canvas = document.getElementById('grid-canvas');
const ctx = canvas.getContext('2d');

let width, height;
let points = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initPoints();
}

function initPoints() {
    points = [];
    // Izgara aralığı
    const gap = 50; 
    for (let x = 0; x < width; x += gap) {
        for (let y = 0; y < height; y += gap) {
            // Sadece bazı noktaları rastgele seçerek oluştur (Yıldız haritası gibi)
            if (Math.random() > 0.8) {
                points.push({
                    x: x,
                    y: y,
                    originX: x,
                    originY: y,
                    alpha: Math.random() * 0.5,
                    size: Math.random() * 1.5
                });
            }
        }
    }
}

function draw() {
    // Hafif iz bırakma efekti yerine temizleme (Mat görünüm için)
    ctx.clearRect(0, 0, width, height);

    points.forEach(p => {
        // Hafif hareket (Nefes alma gibi)
        p.alpha += (Math.random() - 0.5) * 0.02;
        if (p.alpha < 0.1) p.alpha = 0.1;
        if (p.alpha > 0.6) p.alpha = 0.6;

        ctx.fillStyle = `rgba(20, 184, 166, ${p.alpha})`; // Teal rengi
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    requestAnimationFrame(draw);
}

window.addEventListener('resize', resize);
resize();
draw();

// Navbar Scroll Efekti (Bulanıklık artışı)
const nav = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.background = 'rgba(11, 17, 32, 0.95)';
        nav.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
    } else {
        nav.style.background = 'rgba(11, 17, 32, 0.8)';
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
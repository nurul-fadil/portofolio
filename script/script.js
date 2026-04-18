document.addEventListener('DOMContentLoaded', function() {
    console.log("Semua Fitur Dimuat!");

    // === 1. LOGIKA SLIDESHOW HERO ===
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    if (slides.length > 0) {
        function nextSlide() {
            // Hapus class active dari slide yang sekarang tampil
            slides[currentSlide].classList.remove('active');
            
            // Hitung angka slide berikutnya (kembali ke 0 jika sudah di akhir)
            currentSlide = (currentSlide + 1) % slides.length;
            
            // Tambahkan class active ke slide baru agar muncul (opacity berubah di CSS)
            slides[currentSlide].classList.add('active');
            
            console.log("Gambar berganti ke slide: " + currentSlide);
        }

        // Jalankan fungsi ganti gambar setiap 5 detik (5000ms)
        setInterval(nextSlide, 5000);
    } else {
        console.log("Peringatan: Elemen '.slide' tidak ditemukan di HTML.");
    }

    // === 2. SISTEM FILTER PORTFOLIO ===
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    setTimeout(() => item.style.opacity = '1', 50);
                } else {
                    item.style.opacity = '0';
                    setTimeout(() => item.style.display = 'none', 300);
                }
            });
        });
    });

    // === 3. NAVBAR STICKY & BLUR SAAT SCROLL ===
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.padding = '1rem 5%';
                navbar.style.borderBottom = '1px solid #e0e0e0';
                navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.05)';
            } else {
                navbar.style.padding = '1.5rem 5%';
                navbar.style.borderBottom = '1px solid transparent';
                navbar.style.boxShadow = 'none';
            }
        });
    }

    // === 4. FORM SUBMISSION (KONTAK) ===
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault(); 
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        });
    }

    // === 5. SKILLS CAROUSEL LOGIC ===
    const skillsContainer = document.querySelector('.skills-container');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (skillsContainer && prevBtn && nextBtn) {
        nextBtn.addEventListener('click', () => {
            skillsContainer.scrollBy({ left: 260, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            skillsContainer.scrollBy({ left: -260, behavior: 'smooth' });
        });
    }
});
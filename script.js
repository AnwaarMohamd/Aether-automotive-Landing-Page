// 1. Hero Background Slider
const heroSlides = document.querySelectorAll('.hero-slider .slide');
let currentHeroSlide = 0;

function nextHeroSlide() {
    heroSlides[currentHeroSlide].classList.remove('active');
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    heroSlides[currentHeroSlide].classList.add('active');
}

setInterval(nextHeroSlide, 5000);

// 2. Testimonial Carousel
const reviewSlides = document.querySelectorAll('.testimonial-slide');
let currentReview = 0;

function nextReview() {
    reviewSlides[currentReview].classList.remove('active');
    currentReview = (currentReview + 1) % reviewSlides.length;
    reviewSlides[currentReview].classList.add('active');
}

setInterval(nextReview, 4000);

// 3. Lightweight Parallax & Scroll Effects
window.addEventListener('scroll', () => {
    const scrollPos = window.pageYOffset;
    
    // Parallax background movement
    const parallax = document.querySelector('.parallax-bg');
    if (parallax) {
        parallax.style.transform = `translateY(${scrollPos * 0.15}px)`;
    }

    // Navbar Scroll Effect
    const nav = document.querySelector('.navbar');
    if (scrollPos > 50) {
        nav.style.padding = '1rem 5%';
        nav.style.background = 'rgba(0, 0, 0, 0.8)';
    } else {
        nav.style.padding = '1.5rem 5%';
        nav.style.background = 'rgba(0, 0, 0, 0.2)';
    }
});

// 4. Subtle Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 1. Counter Animation for Stats
const stats = document.querySelectorAll('.stat-number');
const speed = 200;

const startCounters = () => {
    stats.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / speed;

            if (count < target) {
                counter.innerText = (count + inc).toFixed(1);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// تشغيل العداد لما نوصل للسكشن
let observer = new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting) startCounters();
}, { threshold: 0.5 });

observer.observe(document.querySelector('.stats-section'));

// 2. Auth Modal Logic
const authModal = document.getElementById('authModal');
const inquireBtn = document.querySelector('.cta-nav');
const closeBtn = document.querySelector('.close-auth');

inquireBtn.onclick = () => authModal.style.display = 'flex';
closeBtn.onclick = () => authModal.style.display = 'none';

window.onclick = (event) => {
    if (event.target == authModal) authModal.style.display = 'none';
}

// 1. Custom Cursor Logic
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        follower.style.left = e.clientX - 11 + 'px';
        follower.style.top = e.clientY - 11 + 'px';
    }, 50);
});

// 2. Color Configurator Logic
const colorBtns = document.querySelectorAll('.color-btn');
const carImg = document.getElementById('car-display');
const colorName = document.getElementById('color-name');

colorBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // تغيير الـ active class
        document.querySelector('.color-btn.active').classList.remove('active');
        btn.classList.add('active');
        
        // تأثير تغيير الصورة بـ Fade
        carImg.style.opacity = '0';
        setTimeout(() => {
            carImg.src = btn.getAttribute('data-img');
            colorName.innerText = btn.getAttribute('data-color');
            carImg.style.opacity = '1';
        }, 500);
    });
});

// 3. Scroll Progress Bar
window.onscroll = () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";
};

// 4. جعل الروابط في الـ Navbar تفتح صفحات وهمية (للشكل فقط حالياً)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        // إذا كنتِ تريدين التنقل لصفحة أخرى حقيقية، احذفي هذا الجزء
        console.log("Navigating to: " + link.innerText);
    });
});
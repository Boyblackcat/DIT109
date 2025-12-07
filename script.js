// ===========================
// Smooth Scroll for Navigation Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===========================
// Enhanced Navbar Scroll Effects with Debouncing
// ===========================
let scrollTimeout;
let lastScrollY = 0;

window.addEventListener('scroll', () => {
    // Debounce for better performance
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = window.requestAnimationFrame(() => {
        const navbar = document.querySelector('.navbar');
        const currentScrollY = window.scrollY;

        // Add scrolled class
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active navigation link detection
        let current = '';
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Adjust offset for better accuracy
            if (currentScrollY >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        lastScrollY = currentScrollY;
    });
});

// ===========================
// Intersection Observer for Fade-in Animations
// ===========================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all elements with fade-in class
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// ===========================
// Log on Load
// ===========================
console.log('Portfolio website loaded successfully! 🚀');

// ===========================
// Name Toggle Functionality (Auto)
// ===========================
const nameToggle = document.getElementById('nameToggle');
const nameText = nameToggle.querySelector('.name-text');
let isEnglish = false;

const names = {
    th: 'พจน์กฤษฎิ์ วรรณภาส',
    en: 'Photkrit Wanapas'
};

function toggleName() {
    // Add fade out animation
    nameText.style.opacity = '0';
    nameText.style.transform = 'translateY(-10px)';

    setTimeout(() => {
        // Toggle language
        isEnglish = !isEnglish;
        nameText.textContent = isEnglish ? names.en : names.th;

        // Fade in with new name
        nameText.style.opacity = '1';
        nameText.style.transform = 'translateY(0)';
    }, 300);
}

// Auto toggle every 3 seconds
setInterval(toggleName, 3000);

// ===========================
// About Me Tab Navigation
// ===========================
const tabButtons = document.querySelectorAll('.about-tab-btn');
const tabSections = document.querySelectorAll('.tab-section');

tabButtons.forEach(button => {
    button.addEventListener('click', function () {
        const targetTab = this.getAttribute('data-tab');

        // Remove active class from all buttons
        tabButtons.forEach(btn => btn.classList.remove('active'));

        // Remove active class from all sections
        tabSections.forEach(section => section.classList.remove('active'));

        // Add active class to clicked button
        this.classList.add('active');

        // Show target section
        const targetSection = document.getElementById(targetTab);
        if (targetSection) {
            targetSection.classList.add('active');

            // Smooth scroll to the content
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest'
            });
        }
    });
});

// ===========================
// Modal Functionality
// ===========================

// Get modal elements
const aboutModal = document.getElementById('aboutModal');
const portfolioModal = document.getElementById('portfolioModal');
const aboutReadMoreBtn = document.getElementById('aboutReadMore');
const portfolioCards = document.querySelectorAll('.portfolio-card');

// Get all close buttons
const closeButtons = document.querySelectorAll('.modal-close');

// Portfolio data
const portfolioData = {
    1: {
        title: 'เข้าร่วมงาน Line Developer',
        image: 'portfolio1.jpg',
        content: `
            <h3>รายละเอียดกิจกรรม</h3>
            <p>เข้าร่วมงาน Line Developer Day เพื่อเรียนรู้เกี่ยวกับการพัฒนา LINE Bot 
            และ Messaging API พร้อมทั้งร่วมฟังเทคนิคและแนวทางการพัฒนาแอปพลิเคชันบน 
            LINE Platform จากผู้เชี่ยวชาญ</p>
            
            <h3>สิ่งที่เรียนรู้</h3>
            <ul>
                <li>การพัฒนา LINE Bot และ Messaging API</li>
                <li>เทคนิคการใช้งาน LINE Platform</li>
                <li>แนวทางการออกแบบ Chatbot ที่มีประสิทธิภาพ</li>
                <li>การนำเทคโนโลยีไปประยุกต์ใช้งานจริง</li>
            </ul>
        `
    },
    2: {
        title: 'กิจกรรม Open house',
        image: 'portfolio2.jpg',
        content: `
            <h3>รายละเอียดกิจกรรม</h3>
            <p>เป็น Staff ฐานโดรนในกิจกรรม Open House
            ทำหน้าที่เขียนโค้ดสำหรับควบคุมโดรน และสาธิตการใช้งานโดรนให้กับผู้ที่สนใจ</p>
            
            <h3>สิ่งที่เรียนรู้</h3>
            <ul>
                <li>การเขียนโค้ดควบคุมโดรนและการโปรแกรมเส้นทางการบิน</li>
                <li>การทำงานเป็นทีมและการจัดการฐานกิจกรรม</li>
                <li>ทักษะการนำเสนอและอธิบายเทคโนโลยีให้ผู้อื่นเข้าใจ</li>
                <li>การแก้ปัญหาเฉพาะหน้าและการดีบักโปรแกรม</li>
            </ul>
        `
    },
    3: {
        title: 'เข้าร่วมการแข่ง AIS 5G eSports OPEN Thailand 2022 : Pokémon UNITE',
        image: 'portfolio3.jpg',
        content: `
            <h3>รายละเอียดกิจกรรม</h3>
            <p>เข้าร่วมการแข่งขัน AIS 5G eSports OPEN Thailand 2022 ในเกม Pokémon UNITE 
            พร้อมทีม ได้ลงสนามแข่งขันระดับประเทศ และได้เรียนรู้กลยุทธ์การแข่งขัน 
            eSports ระดับมืออาชีพ</p>
            
            <h3>สิ่งที่เรียนรู้</h3>
            <ul>
                <li>การวางกลยุทธ์และการทำงานเป็นทีม</li>
                <li>การจัดการกับแรงกดดันในการแข่งขัน</li>
                <li>ทักษะการสื่อสารและการประสานงานในทีม</li>
                <li>ประสบการณ์การแข่งขัน eSports ระดับมืออาชีพ</li>
            </ul>
        `
    }
};

// Open About Modal
if (aboutReadMoreBtn) {
    aboutReadMoreBtn.addEventListener('click', function () {
        aboutModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
}

// Open Portfolio Modal
portfolioCards.forEach(card => {
    card.addEventListener('click', function () {
        const portfolioId = this.getAttribute('data-portfolio');
        const data = portfolioData[portfolioId];

        if (data) {
            document.getElementById('portfolioModalTitle').textContent = data.title;
            document.getElementById('portfolioModalContent').innerHTML = data.content;
            document.getElementById('portfolioModalImage').src = data.image;
            portfolioModal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

// Close modal when clicking close button
closeButtons.forEach(button => {
    button.addEventListener('click', function () {
        const modal = this.closest('.modal');
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
    });
});

// Close modal when clicking outside
window.addEventListener('click', function (event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        const openModal = document.querySelector('.modal.show');
        if (openModal) {
            openModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }
    }
});

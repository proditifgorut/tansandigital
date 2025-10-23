// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                }
            }
        });
    });

    // Contact form handling
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const service = this.querySelector('select').value;
            const message = this.querySelector('textarea').value;
            
            // Create WhatsApp message
            const whatsappMessage = `Halo Tansan Digital!%0A%0A` +
                `Nama: ${encodeURIComponent(name)}%0A` +
                `Email: ${encodeURIComponent(email)}%0A` +
                `Layanan: ${encodeURIComponent(service)}%0A` +
                `Pesan: ${encodeURIComponent(message)}%0A%0A` +
                `Saya tertarik dengan layanan Anda. Mohon informasi lebih lanjut.`;
            
            // Open WhatsApp
            const whatsappURL = `https://wa.me/6283119226089?text=${whatsappMessage}`;
            window.open(whatsappURL, '_blank');
            
            // Reset form
            this.reset();
            alert('Terima kasih! Anda akan diarahkan ke WhatsApp untuk melanjutkan konsultasi.');
        });
    }

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe service cards and pricing cards
    const animatedElements = document.querySelectorAll('.service-card, .pricing-card, .feature-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Header scroll effect
    let lastScrollTop = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Add transition to header
    header.style.transition = 'transform 0.3s ease';
});

// Service card hover effects
document.addEventListener('DOMContentLoaded', function() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Pricing calculator (optional enhancement)
function calculatePrice(service, complexity = 'basic') {
    const priceRanges = {
        'edutansan': {
            'proposal': [2500000, 5000000],
            'jurnal-sinta': [1500000, 3000000],
            'jurnal-nonsinta': [800000, 1500000]
        },
        'appstansan': {
            'landing': [800000, 1500000],
            'functional': [2000000, 4000000],
            'interactive': [3000000, 6000000]
        },
        'tansanekspor': {
            'basic': [1000000, 2000000],
            'complete': [3000000, 5000000]
        },
        'vpstansan': {
            'ocean': [500000, 800000],
            'aapanel': [300000, 600000],
            'complete': [700000, 1200000]
        },
        'deploytansan': {
            'simple': [1500000, 3000000],
            'complex': [3500000, 7000000]
        }
    };
    
    return priceRanges[service] ? priceRanges[service][complexity] : null;
}

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Order Service Function
function orderService(serviceName) {
    const whatsappMessage = `Halo Tansan Digital!%0A%0A` +
        `Saya tertarik untuk memesan layanan ${serviceName}.%0A%0A` +
        `Mohon informasi lebih lanjut mengenai:%0A` +
        `- Detail paket yang tersedia%0A` +
        `- Timeline pengerjaan%0A` +
        `- Proses pembayaran%0A` +
        `- Bonus konsultasi 5 kali%0A%0A` +
        `Terima kasih!`;
    
    const whatsappURL = `https://wa.me/6283119226089?text=${whatsappMessage}`;
    window.open(whatsappURL, '_blank');
}

// Consult Price Function
function consultPrice(serviceName) {
    const whatsappMessage = `Halo Tansan Digital!%0A%0A` +
        `Saya ingin berkonsultasi mengenai harga layanan ${serviceName}.%0A%0A` +
        `Mohon informasi mengenai:%0A` +
        `- Estimasi harga sesuai kebutuhan saya%0A` +
        `- Paket yang paling cocok%0A` +
        `- Fitur yang termasuk dalam paket%0A` +
        `- Konsultasi gratis 5 kali%0A%0A` +
        `Saya siap untuk diskusi lebih lanjut. Terima kasih!`;
    
    const whatsappURL = `https://wa.me/6283119226089?text=${whatsappMessage}`;
    window.open(whatsappURL, '_blank');
}

// Add CSS for loading animation
const loadingCSS = `
    body:not(.loaded) {
        overflow: hidden;
    }
    
    body:not(.loaded)::before {
        content: '';
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #ff6900, #ff4757);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    body:not(.loaded)::after {
        content: 'Tansan Digital';
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        color: white;
        font-size: 2rem;
        font-weight: bold;
        z-index: 10000;
        animation: pulse 1.5s infinite;
    }
    
    @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
    }
`;

// Inject loading CSS
const style = document.createElement('style');
style.textContent = loadingCSS;
document.head.appendChild(style);
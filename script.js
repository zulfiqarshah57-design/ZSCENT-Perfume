/**
 * ZScent Luxury Perfume Website
 * Interactivity and Scroll Animations
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Reveal Animations on Scroll
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                element.add('active');
            }
        });
    };
    
    // Add active class for reveal elements
    // Note: Re-implementing with Intersection Observer for better performance
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    revealElements.forEach(el => observer.observe(el));

    // 2. Navigation Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.background = 'rgba(10, 17, 40, 0.95)';
        } else {
            header.style.padding = '0';
            header.style.background = 'rgba(10, 17, 40, 0.8)';
        }
    });

    // 3. Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Product Card Hover Interactions (Optional but premium)
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Subtle sound effect or additional visual cues could go here
        });
    });

    // 5. Add to Cart Logic (Simulation)
    const cartButtons = document.querySelectorAll('.product-card .btn');
    cartButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productName = btn.parentElement.querySelector('h3').innerText;
            showNotification(`${productName} added to your bag.`);
        });
    });

    // Premium Notification System
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'cart-notification';
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-check-circle"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Style the notification dynamically or in CSS
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '30px',
            right: '30px',
            background: 'var(--accent-color)',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '4px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            zIndex: '10001',
            transition: 'all 0.4s ease',
            opacity: '0',
            transform: 'translateY(20px)'
        });

        document.body.appendChild(notification);

        // Animate In
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 10);

        // Animate Out
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(20px)';
            setTimeout(() => notification.remove(), 400);
        }, 3000);
    }
});

// ExpenseFlow Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function () {
    // Theme Toggle Functionality
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    // Check for saved theme preference or default to system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        html.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        html.setAttribute('data-theme', 'dark');
    }

    // Theme toggle click handler
    themeToggle.addEventListener('click', function () {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Remove theme attribute entirely if light (default)
        if (newTheme === 'light') {
            html.removeAttribute('data-theme');
            localStorage.removeItem('theme');
        }
    });

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function (e) {
        if (!localStorage.getItem('theme')) {
            if (e.matches) {
                html.setAttribute('data-theme', 'dark');
            } else {
                html.removeAttribute('data-theme');
            }
        }
    });

    // Smooth scroll for navigation links
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        lastScrollY = window.scrollY;
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        observer.observe(card);
    });

    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            animation: fadeInUp 0.6s ease forwards;
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        .feature-card:nth-child(2) {
            animation-delay: 0.1s;
        }
        
        .feature-card:nth-child(3) {
            animation-delay: 0.2s;
        }
    `;
    document.head.appendChild(style);

    // Button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
        });

        btn.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });

    // Counter animation for stats
    const stats = document.querySelectorAll('.stat-value');
    let hasAnimated = false;

    function animateStats() {
        if (hasAnimated) return;

        stats.forEach(stat => {
            const text = stat.textContent;
            // Check if it's a number stat
            if (text.includes('K') || text.includes('M')) {
                const numMatch = text.match(/[\d.]+/);
                if (numMatch) {
                    const targetNum = parseFloat(numMatch[0]);
                    const suffix = text.replace(/[\d.]+/, '');
                    let current = 0;
                    const increment = targetNum / 50;

                    const counter = setInterval(() => {
                        current += increment;
                        if (current >= targetNum) {
                            current = targetNum;
                            clearInterval(counter);
                        }
                        stat.innerHTML = Math.floor(current) + suffix;
                    }, 30);
                }
            }
        });

        hasAnimated = true;
    }

    // Trigger stats animation when hero section is in view
    const heroSection = document.querySelector('.hero');
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
            }
        });
    }, { threshold: 0.5 });

    if (heroSection) {
        statsObserver.observe(heroSection);
    }

    // Parallax effect for floating cards
    const floatingCards = document.querySelectorAll('.floating-card');

    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        floatingCards.forEach((card, index) => {
            const factor = (index + 1) * 10;
            const translateX = mouseX * factor;
            const translateY = mouseY * factor;

            card.style.transform = `translate(${translateX}px, ${translateY}px)`;
        });
    });

    // Reset floating card position on mouse leave
    document.addEventListener('mouseleave', () => {
        floatingCards.forEach(card => {
            card.style.transform = 'translate(0, 0)';
        });
    });

    console.log('ExpenseFlow Landing Page Loaded Successfully');
});

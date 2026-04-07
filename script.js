document.addEventListener('DOMContentLoaded', () => {

    // --- Theme Toggling ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggle.querySelector('i');

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // --- Smooth Scrolling for Navigation Links ---
    const links = document.querySelectorAll('nav a, .btn, .scroll-indicator');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // --- Scroll Reveal Animation ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                // Optional: Stop observing after reveal
                // observer.unobserve(entry.target);
            } else {
                // Optional: Remove class when not in view for repeat animations
                entry.target.classList.remove('reveal-visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Subtle Bubble Trail Logic ---
    let lastX = 0;
    let lastY = 0;

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        // Create bubbles only if mouse moved enough (subtle intensity)
        const dist = Math.hypot(x - lastX, y - lastY);
        if (dist > 30) {
            createBubble(x, y);
            lastX = x;
            lastY = y;
        }
    });

    function createBubble(x, y) {
        const bubble = document.createElement('div');
        bubble.className = 'cursor-bubble';
        
        // Random small size for subtlety
        const size = Math.random() * 8 + 4;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        
        bubble.style.left = `${x}px`;
        bubble.style.top = `${y}px`;
        
        document.body.appendChild(bubble);
        
        // Clean up
        setTimeout(() => {
            bubble.remove();
        }, 1500);
    }

    // --- Blob & Hero Interaction (Mouse Movement) ---
    const blobs = document.querySelectorAll('.blob');
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 0.05;
            const x = (window.innerWidth - mouseX) * speed / 100;
            const y = (window.innerHeight - mouseY) * speed / 100;
            blob.style.transform = `translate(${x}px, ${y}px) rotate(${x + y}deg)`;
        });
    });

    // --- Soft Tilt Effect for Project Cards ---
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            const inner = card.querySelector('.inner-content');
            if (inner) {
                inner.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            const inner = card.querySelector('.inner-content');
            if (inner) {
                inner.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
            }
        });
    });

    // --- Navigation Background Transition on Scroll ---
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.style.padding = '15px 10%';
            nav.style.boxShadow = 'var(--shadow)';
        } else {
            nav.style.padding = '25px 10%';
            nav.style.boxShadow = 'none';
        }
    });

});

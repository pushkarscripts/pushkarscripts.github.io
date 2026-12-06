document.addEventListener('DOMContentLoaded', () => {
    // --- Typewriter Effect ---
    const typewriterElement = document.getElementById('typewriter-text');
    const fullText = "I am a developer based in India. I enjoy programming, exploring technology, and building innovative solutions.";
    const typingSpeed = 40;
    
    let charIndex = 0;
    
    function type() {
        if (charIndex < fullText.length) {
            typewriterElement.textContent += fullText.charAt(charIndex);
            charIndex++;
            setTimeout(type, typingSpeed);
        } else {
            document.querySelector('.cursor').style.display = 'none'; // Stop blinking cursor optionally
        }
    }
    
    // Start typing after a small delay
    setTimeout(type, 1000);

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu ---
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
    });

    window.closeMenu = () => {
        mobileMenu.classList.remove('active');
    };

    // --- Scroll Reveal ---
    const reveals = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        
        reveals.forEach(reveal => {
            const revealTop = reveal.getBoundingClientRect().top;
            if (revealTop < triggerBottom) {
                reveal.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Trigger once

    // --- Tech Stack ---
    const techData = [
        { name: "React", category: "frontend", color: "#61DAFB", icon: "devicon-react-original" },
        { name: "Next.js", category: "frontend", color: "#FFFFFF", icon: "devicon-nextjs-plain" },
        { name: "TypeScript", category: "frontend", color: "#3178C6", icon: "devicon-typescript-plain" },
        { name: "TailwindCSS", category: "frontend", color: "#06B6D4", icon: "devicon-tailwindcss-original" },
        { name: "JavaScript", category: "frontend", color: "#F7DF1E", icon: "devicon-javascript-plain" },
        
        { name: "Node.js", category: "backend", color: "#83CD29", icon: "devicon-nodejs-plain" },
        { name: "Express", category: "backend", color: "#FFFFFF", icon: "devicon-express-original" },
        { name: "Flask", category: "backend", color: "#FFFFFF", icon: "devicon-flask-original" },
        
        { name: "Python", category: "aiml", color: "#FFD43B", icon: "devicon-python-plain" },
        { name: "Scikit Learn", category: "aiml", color: "#F7931E", icon: "devicon-scikitlearn-plain" },
        { name: "Numpy", category: "aiml", color: "#00465d", icon: "devicon-numpy-plain" },
        { name: "Pandas", category: "aiml", color: "#1c047f", icon: "devicon-pandas-plain" },
        { name: "Seaborn", category: "aiml", color: "#4C72B0", icon: "devicon-python-plain" }, // Fallback to python
        
        { name: "Docker", category: "devops", color: "#0DB7ED", icon: "devicon-docker-plain" },
        { name: "Nginx", category: "devops", color: "#009639", icon: "devicon-nginx-original" },
        { name: "Git", category: "devops", color: "#F05033", icon: "devicon-git-plain" },
        
        { name: "Postgres", category: "databases", color: "#336791", icon: "devicon-postgresql-plain" },
        { name: "MongoDB", category: "databases", color: "#47A248", icon: "devicon-mongodb-plain" },
        { name: "Redis", category: "databases", color: "#DC382D", icon: "devicon-redis-plain" },
    ];

    const techGrid = document.getElementById('tech-grid');
    const tabs = document.querySelectorAll('.tech-tab');

    function renderTech(category) {
        techGrid.innerHTML = '';
        
        const filtered = category === 'all' 
            ? techData 
            : techData.filter(item => item.category === category || (category === 'tools' && ['devops'].includes(item.category)));
        
        filtered.forEach(tech => {
            const card = document.createElement('div');
            card.className = 'tech-card';
            card.innerHTML = `
                <div class="tech-icon-box" style="background: ${tech.color}20">
                    <i class="${tech.icon}" style="font-size: 2rem; color: ${tech.color};"></i>
                </div>
                <div class="tech-name">${tech.name}</div>
            `;
            techGrid.appendChild(card);
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class
            tabs.forEach(t => t.classList.remove('active'));
            // Add active class
            tab.classList.add('active');
            
            // Render
            renderTech(tab.dataset.category);
        });
    });

    // Initial Render
    renderTech('all');

    // --- Background Floating Icons ---
    const backgroundLayer = document.getElementById('background-layer');
    const icons = [
        '<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>', 
        '<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>',
        '<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3H6a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3 3 3 0 0 0-3 3 3 3 0 0 0 3 3h12a3 3 0 0 0 3-3 3 3 0 0 0-3-3z"></path></svg>'
    ];

    for (let i = 0; i < 15; i++) {
        const iconDiv = document.createElement('div');
        iconDiv.classList.add('floating-icon');
        iconDiv.innerHTML = icons[Math.floor(Math.random() * icons.length)];
        
        iconDiv.style.left = `${Math.random() * 100}%`;
        iconDiv.style.top = `${Math.random() * 100}%`;
        iconDiv.style.animationDuration = `${8 + Math.random() * 10}s`;
        iconDiv.style.animationDelay = `-${Math.random() * 5}s`;
        
        backgroundLayer.appendChild(iconDiv);
    }

    // --- Certificate Modal (desktop only) ---
    const certModal = document.getElementById('cert-modal');
    const certModalImg = document.getElementById('cert-modal-img');
    const certModalTitle = document.getElementById('cert-modal-title');
    const certCards = document.querySelectorAll('.cert-card, .achievement-link[data-src]');
    let lastActiveEl = null;

    function openCertModal(card) {
        if (window.innerWidth < 768) return; // modal only on desktop/laptop
        lastActiveEl = document.activeElement;
        certModalImg.src = card.dataset.src;
        certModalImg.alt = card.dataset.title || 'certificate preview';
        certModalTitle.textContent = card.dataset.title || '';
        certModal.hidden = false;
        document.body.style.overflow = 'hidden';
        certModal.focus();
    }

    function closeCertModal() {
        certModal.hidden = true;
        certModalImg.src = '';
        document.body.style.overflow = '';
        if (lastActiveEl) lastActiveEl.focus();
    }

    certCards.forEach(card => {
        card.addEventListener('click', () => openCertModal(card));
    });

    certModal.querySelectorAll('[data-close]').forEach(el => {
        el.addEventListener('click', closeCertModal);
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !certModal.hidden) {
            closeCertModal();
        }
    });

    // --- Navbar Scrollspy ---
    const navLinks = document.querySelectorAll('.nav-link');
    const spySections = ['home', 'experience', 'achievements', 'projects', 'certifications']
        .map(id => document.getElementById(id))
        .filter(Boolean);

    const setActiveNav = (id) => {
        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === id);
        });
    };

    const scrollSpy = () => {
        const offset = window.innerHeight * 0.35;
        let current = spySections[0] ? spySections[0].id : null;
        spySections.forEach(section => {
            if (section.getBoundingClientRect().top <= offset) {
                current = section.id;
            }
        });
        if (current) setActiveNav(current);
    };

    window.addEventListener('scroll', scrollSpy);
    scrollSpy();
});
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
        { name: "React", category: "frontend", color: "#61DAFB" },
        { name: "Next.js", category: "frontend", color: "#FFFFFF" },
        { name: "TypeScript", category: "frontend", color: "#3178C6" },
        { name: "TailwindCSS", category: "frontend", color: "#06B6D4" },
        { name: "JavaScript", category: "frontend", color: "#F7DF1E" },
        
        { name: "Node.js", category: "backend", color: "#83CD29" },
        { name: "Express", category: "backend", color: "#FFFFFF" },
        { name: "Flask", category: "backend", color: "#FFFFFF" },
        
        { name: "Python", category: "aiml", color: "#FFD43B" },
        { name: "Scikit Learn", category: "aiml", color: "#F7931E" },
        { name: "Numpy", category: "aiml", color: "#013243" },
        { name: "Pandas", category: "aiml", color: "#150458" },
        { name: "Seaborn", category: "aiml", color: "#4C72B0" },
        
        { name: "Docker", category: "devops", color: "#0DB7ED" },
        { name: "Nginx", category: "devops", color: "#009639" },
        { name: "Git", category: "devops", color: "#F05033" },
        
        { name: "Postgres", category: "databases", color: "#336791" },
        { name: "MongoDB", category: "databases", color: "#47A248" },
        { name: "Redis", category: "databases", color: "#DC382D" },
    ];

    // Simple icons map (using generic code icon for simplicity if specific SVG is missing)
    // In a real app, I'd include the full SVG paths for each.
    // Here I'll use a generic colored square or simple path for demo, 
    // but better: generate a simple SVG based on the name's first letter or generic code icon.
    
    const getIcon = (name, color) => {
        // Just returning a simple SVG with the initial letter for this vanilla demo
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="24" height="24"><rect x="3" y="3" width="18" height="18" rx="4"></rect><text x="12" y="16" text-anchor="middle" font-size="10" stroke="none" fill="${color}" font-family="monospace" font-weight="bold">${name[0]}</text></svg>`;
    };

    const techGrid = document.getElementById('tech-grid');
    const tabs = document.querySelectorAll('.tech-tab');

    function renderTech(category) {
        techGrid.innerHTML = '';
        
        const filtered = category === 'all' 
            ? techData 
            : techData.filter(item => item.category === category || (category === 'tools' && ['devops'].includes(item.category))); // mapping tools roughly
        
        filtered.forEach(tech => {
            const card = document.createElement('div');
            card.className = 'tech-card';
            card.innerHTML = `
                <div class="tech-icon-box" style="background: ${tech.color}20">
                    ${getIcon(tech.name, tech.color)}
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
});
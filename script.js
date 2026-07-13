// ============================================
// PORTFOLIO JAVASCRIPT
// ============================================

// Projects Data
const projectsData = [
    {
        id: 1,
        title: "E-Commerce Platform",
        category: "web",
        description: "A full-stack e-commerce platform with payment integration and admin dashboard.",
        tags: ["React", "Node.js", "MongoDB", "Stripe"],
        icon: "🛒",
        github: "#",
        demo: "#"
    },
    {
        id: 2,
        title: "Task Management App",
        category: "web",
        description: "Collaborative task management application with real-time updates and notifications.",
        tags: ["Vue.js", "Firebase", "Tailwind CSS"],
        icon: "✅",
        github: "#",
        demo: "#"
    },
    {
        id: 3,
        title: "Weather Dashboard",
        category: "web",
        description: "Beautiful weather dashboard with real-time data and 7-day forecast.",
        tags: ["JavaScript", "API", "Chart.js"],
        icon: "⛅",
        github: "#",
        demo: "#"
    },
    {
        id: 4,
        title: "Mobile Chat App",
        category: "mobile",
        description: "Cross-platform messaging app with encryption and file sharing.",
        tags: ["React Native", "Firebase", "Redux"],
        icon: "💬",
        github: "#",
        demo: "#"
    },
    {
        id: 5,
        title: "Code Editor",
        category: "tool",
        description: "Online code editor with syntax highlighting and real-time collaboration.",
        tags: ["Monaco Editor", "WebSocket", "Node.js"],
        icon: "💻",
        github: "#",
        demo: "#"
    },
    {
        id: 6,
        title: "Analytics Dashboard",
        category: "web",
        description: "Data analytics dashboard with interactive charts and real-time metrics.",
        tags: ["React", "D3.js", "Express"],
        icon: "📊",
        github: "#",
        demo: "#"
    }
];

// DOM Elements
const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const navLinks = document.querySelectorAll('.nav-link');
const hamburger = document.querySelector('.hamburger');
const navBar = document.querySelector('.navbar');
const contactForm = document.getElementById('contactForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProjects('all');
    setupEventListeners();
});

// ============================================
// PROJECT RENDERING
// ============================================

function renderProjects(filter) {
    projectsGrid.innerHTML = '';
    
    const filteredProjects = filter === 'all' 
        ? projectsData 
        : projectsData.filter(project => project.category === filter);

    filteredProjects.forEach((project, index) => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
        
        // Stagger animation
        setTimeout(() => {
            projectCard.style.animation = `fadeIn 0.6s ease forwards`;
        }, index * 100);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    const tagsHTML = project.tags
        .map(tag => `<span class="project-tag">${tag}</span>`)
        .join('');
    
    card.innerHTML = `
        <div class="project-image">${project.icon}</div>
        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <span class="project-category">${project.category.toUpperCase()}</span>
            <p class="project-description">${project.description}</p>
            <div class="project-tags">${tagsHTML}</div>
            <div class="project-links">
                <a href="${project.github}" target="_blank">GitHub</a>
                <a href="${project.demo}" target="_blank">Live Demo</a>
            </div>
        </div>
    `;
    
    return card;
}

// ============================================
// FILTER FUNCTIONALITY
// ============================================

filterButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        e.target.classList.add('active');
        
        // Render projects with selected filter
        const filter = e.target.getAttribute('data-filter');
        renderProjects(filter);
    });
});

// ============================================
// NAVIGATION
// ============================================

function setupEventListeners() {
    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Update active link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger) {
                hamburger.classList.remove('active');
            }
        });
    });

    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // Create mailto link (you can replace with actual form submission)
            const mailtoLink = `mailto:your.email@example.com?subject=New Message from ${name}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
            
            // For demo purposes, show alert
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }
}

// ============================================
// SCROLL ANIMATIONS
// ============================================

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });

    // Sticky navbar background on scroll
    if (window.scrollY > 50) {
        navBar.style.background = 'rgba(15, 15, 30, 0.98)';
    } else {
        navBar.style.background = 'rgba(15, 15, 30, 0.95)';
    }
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeIn 0.6s ease forwards';
        }
    });
}, observerOptions);

// Observe all skill tags and stat boxes
document.querySelectorAll('.stat, .skill-category').forEach(el => {
    observer.observe(el);
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll fallback for older browsers
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add to window for external use
window.smoothScroll = smoothScroll;

console.log('Portfolio loaded successfully! 🚀');

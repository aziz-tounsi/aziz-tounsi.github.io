/* ========================================
   MODERN PORTFOLIO - SCRIPT.JS
   Animations and Interactions
======================================== */

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all features
  initPortfolioProjectOrder();
  initTypingEffect();
  initTabNavigation();
  initScrollAnimations();
  initSkillBars();
  initParticleBackground();
  initMobileNavSlideHint();
});

/* ========================================
   PORTFOLIO PROJECT ORDER
======================================== */
function initPortfolioProjectOrder() {
  const grid = document.querySelector('#portfolio .portfolio-grid');
  if (!grid) return;

  const projectOrder = [
    'Student Portal',
    'Doctip',
    'Pythagore',
    'Fajr AlBayan',
    'Educap',
    'Plomb Expert',
    'SAGE & STONE',
    'Rytto'
  ];

  const cards = Array.from(grid.querySelectorAll('.portfolio-card'));
  const orderedCards = projectOrder
    .map(title => cards.find(card => {
      const heading = card.querySelector('h4');
      return heading && heading.textContent.toLowerCase().includes(title.toLowerCase());
    }))
    .filter(Boolean);

  cards.forEach(card => {
    if (!orderedCards.includes(card)) orderedCards.push(card);
  });

  orderedCards.forEach(card => grid.appendChild(card));
}

/* ========================================
   TYPING EFFECT
======================================== */
function initTypingEffect() {
  const typingElement = document.querySelector('.typing-text');
  if (!typingElement) return;

  const texts = [
    'Software & AI Engineer',
    'Product Engineer',
    'AI Developer',
    'Web Developer'
  ];

  let textIndex = 0;
  const initialText = typingElement.textContent.trim();
  const startsWithInitial = initialText === texts[0];
  let charIndex = startsWithInitial ? texts[0].length : 0;
  let isDeleting = startsWithInitial;
  let typingSpeed = 100;

  function type() {
    const currentText = texts[textIndex];

    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, startsWithInitial ? 2000 : 100);
}

/* ========================================
   TAB NAVIGATION
======================================== */
function initTabNavigation() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');
  const baseTitle = document.title;

  function activateTab(tabId, { updateHash = false, track = false } = {}) {
    const targetContent = document.getElementById(tabId);
    if (!targetContent) return false;

    tabBtns.forEach(b => {
      const isMatch = b.dataset.tab === tabId;
      b.classList.toggle('active', isMatch);
      b.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    tabContents.forEach(c => c.classList.toggle('active', c.id === tabId));

    const sectionName = tabId.charAt(0).toUpperCase() + tabId.slice(1);
    document.title = tabId === 'portfolio' ? baseTitle : `${sectionName} | Aziz Tounsi`;

    if (updateHash) {
      const nextHash = tabId === 'portfolio' ? location.pathname : `#${tabId}`;
      history.replaceState(null, '', nextHash);
    }

    if (track) {
      trackSectionView(tabId);
    }

    setTimeout(() => {
      triggerFadeInAnimations(targetContent);
      if (tabId === 'skills') {
        animateSkillBars();
      }
    }, 100);

    return true;
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      activateTab(btn.dataset.tab, { updateHash: true, track: true });
    });
  });

  window.addEventListener('hashchange', () => {
    const hashId = location.hash.replace(/^#/, '');
    if (hashId) activateTab(hashId, { track: true });
  });

  const initialHash = location.hash.replace(/^#/, '');
  if (!initialHash || !activateTab(initialHash)) {
    const activeTab = document.querySelector('.tab-content.active');
    if (activeTab) {
      triggerFadeInAnimations(activeTab);
    }
  }
}

// A tab is a meaningful portfolio section even though this is a single HTML page.
// Record it as a virtual page view so GA4 reveals what visitors actually inspect.
function trackSectionView(tabId) {
  try {
    if (typeof gtag !== 'function') return;
    const sectionName = tabId.charAt(0).toUpperCase() + tabId.slice(1);
    gtag('event', 'page_view', {
      page_title: `${document.title} | ${sectionName}`,
      page_location: `${location.origin}${location.pathname}#${tabId}`,
      page_path: `${location.pathname}#${tabId}`
    });
  } catch (e) {}
}

/* ========================================
   SCROLL ANIMATIONS (Fade-in on scroll)
======================================== */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeElements.forEach(element => {
    observer.observe(element);
  });
}

function triggerFadeInAnimations(container) {
  const fadeElements = container.querySelectorAll('.fade-in');
  fadeElements.forEach((element, index) => {
    setTimeout(() => {
      element.classList.add('visible');
    }, index * 100);
  });
}

/* ========================================
   SKILL BARS ANIMATION
======================================== */
function initSkillBars() {
  // Initial animation for visible skill bars
  const skillsTab = document.getElementById('skills');
  if (skillsTab && skillsTab.classList.contains('active')) {
    setTimeout(animateSkillBars, 500);
  }
}

function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-progress');
  
  skillBars.forEach((bar, index) => {
    const progress = bar.dataset.progress;
    // Reset first
    bar.style.width = '0%';
    
    // Animate after a staggered delay
    setTimeout(() => {
      bar.style.width = progress + '%';
    }, 200 + (index * 100));
  });
}

/* ========================================
   PARTICLE BACKGROUND
======================================== */
function initParticleBackground() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;
  
  // Configuration - reduced for better performance
  const config = {
    particleCount: 50, // Reduced from 80 for better performance
    particleSize: { min: 1, max: 3 },
    speed: { min: 0.2, max: 0.8 },
    connectionDistance: 120, // Reduced for fewer connection calculations
    colors: ['#667eea', '#64ffda', '#f093fb', '#4facfe']
  };

  // Resize canvas
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  // Particle class
  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * (config.particleSize.max - config.particleSize.min) + config.particleSize.min;
      this.speedX = (Math.random() - 0.5) * (config.speed.max - config.speed.min) + config.speed.min;
      this.speedY = (Math.random() - 0.5) * (config.speed.max - config.speed.min) + config.speed.min;
      this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
      this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around edges
      if (this.x < 0) this.x = canvas.width;
      if (this.x > canvas.width) this.x = 0;
      if (this.y < 0) this.y = canvas.height;
      if (this.y > canvas.height) this.y = 0;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.opacity;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  // Initialize particles
  function initParticles() {
    particles = [];
    for (let i = 0; i < config.particleCount; i++) {
      particles.push(new Particle());
    }
  }

  // Draw connections between nearby particles
  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < config.connectionDistance) {
          const opacity = (1 - distance / config.connectionDistance) * 0.3;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = particles[i].color;
          ctx.globalAlpha = opacity;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  // Animation loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
      particle.update();
      particle.draw();
    });
    
    drawConnections();
    animationId = requestAnimationFrame(animate);
  }

  // Initialize
  resizeCanvas();
  initParticles();
  animate();

  // Handle resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      resizeCanvas();
      initParticles();
    }, 200);
  });

  // Pause animation when tab is not visible
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationId);
    } else {
      animate();
    }
  });
}

/* ========================================
   SMOOTH SCROLL FOR ANCHOR LINKS
======================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

/* ========================================
   FORM HANDLING
======================================== */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
    submitBtn.disabled = true;
    
    // Re-enable after submission (form will handle redirect)
    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }, 3000);
  });
}

/* ========================================
   HOVER EFFECTS ENHANCEMENT
======================================== */
// Add subtle mouse follow effect to cards
const cards = document.querySelectorAll('.service-card, .portfolio-card, .skill-item');

cards.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const angleX = (y - centerY) / 20;
    const angleY = (centerX - x) / 20;
    
    card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg) translateY(-5px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
  });
});

/* ========================================
   PRELOADER (Optional)
======================================== */
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  
  // Trigger initial animations
  setTimeout(() => {
    const activeTab = document.querySelector('.tab-content.active');
    if (activeTab) {
      triggerFadeInAnimations(activeTab);
    }
  }, 300);
});

/* ========================================
   MOBILE NAVIGATION SLIDE HINT
======================================== */
function initMobileNavSlideHint() {
  const navTabs = document.querySelector('.nav-tabs');
  
  // Check if mobile
  if (window.innerWidth <= 768 && navTabs) {
    // Calculate dynamic scroll distance based on container width
    const scrollDistance = Math.min(navTabs.scrollWidth - navTabs.clientWidth, navTabs.clientWidth * 0.3);
    
    // Add slide hint class after a short delay
    setTimeout(() => {
      navTabs.classList.add('slide-hint');
      
      // Also physically scroll to show there's more content
      navTabs.scrollTo({ left: scrollDistance, behavior: 'smooth' });
      
      setTimeout(() => {
        navTabs.scrollTo({ left: 0, behavior: 'smooth' });
        navTabs.classList.remove('slide-hint');
      }, 800);
    }, 500);
  }
}

/**
 * Rajesh Alonea Portfolio - Premium Animation Engine
 * World-class smooth animations, parallax effects, and interactions
 */

// ==========================================
// 1. PREMIUM PARALLAX CONTROLLER
// ==========================================
class PremiumParallax {
  constructor() {
    this.orbs = document.querySelectorAll('.parallax-orb');
    this.starsLayer = document.querySelector('.parallax-stars');
    this.gradientLayer = document.querySelector('.parallax-gradient');
    this.scrollY = 0;
    this.targetScrollY = 0;
    this.mouse = { x: 0.5, y: 0.5 };
    this.targetMouse = { x: 0.5, y: 0.5 };
    
    this.init();
  }

  init() {
    // Smooth scroll tracking
    window.addEventListener('scroll', () => {
      this.targetScrollY = window.scrollY;
    }, { passive: true });
    
    // Mouse tracking for orbs
    document.addEventListener('mousemove', (e) => {
      this.targetMouse.x = e.clientX / window.innerWidth;
      this.targetMouse.y = e.clientY / window.innerHeight;
    }, { passive: true });
    
    this.animate();
  }

  lerp(start, end, factor) {
    return start + (end - start) * factor;
  }

  animate() {
    // Smooth interpolation
    this.scrollY = this.lerp(this.scrollY, this.targetScrollY, 0.1);
    this.mouse.x = this.lerp(this.mouse.x, this.targetMouse.x, 0.05);
    this.mouse.y = this.lerp(this.mouse.y, this.targetMouse.y, 0.05);
    
    // Parallax stars
    if (this.starsLayer) {
      this.starsLayer.style.transform = `translateY(${this.scrollY * 0.3}px) translateX(${(this.mouse.x - 0.5) * 20}px)`;
    }
    
    // Parallax gradient
    if (this.gradientLayer) {
      this.gradientLayer.style.transform = `translateY(${this.scrollY * 0.2}px)`;
    }
    
    // Orbs with mouse interaction
    this.orbs.forEach((orb, i) => {
      const speed = 0.05 + i * 0.03;
      const mouseInfluence = 30 + i * 20;
      
      const x = (this.mouse.x - 0.5) * mouseInfluence;
      const y = (this.mouse.y - 0.5) * mouseInfluence + this.scrollY * speed;
      
      orb.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    requestAnimationFrame(() => this.animate());
  }
}

// ==========================================
// 2. PREMIUM TYPEWRITER WITH MORPHING
// ==========================================
class PremiumTypewriter {
  constructor(element, words, options = {}) {
    this.element = element;
    this.words = words;
    this.wait = options.wait || 2500;
    this.typeSpeed = options.typeSpeed || 80;
    this.deleteSpeed = options.deleteSpeed || 40;
    
    this.wordIndex = 0;
    this.charIndex = 0;
    this.isDeleting = false;
    this.isPaused = false;
    
    this.init();
  }

  init() {
    // Create wrapper elements
    this.element.innerHTML = `
      <span class="typewriter-text"></span>
      <span class="typewriter-cursor"></span>
    `;
    
    this.textEl = this.element.querySelector('.typewriter-text');
    this.cursorEl = this.element.querySelector('.typewriter-cursor');
    
    // Add premium cursor animation
    this.cursorEl.style.cssText = `
      display: inline-block;
      width: 3px;
      height: 1.1em;
      background: linear-gradient(180deg, #6366f1, #06b6d4);
      margin-left: 4px;
      animation: cursorBlink 1s ease-in-out infinite, cursorGlow 2s ease-in-out infinite;
      vertical-align: text-bottom;
      border-radius: 2px;
    `;
    
    this.type();
  }

  type() {
    const currentWord = this.words[this.wordIndex % this.words.length];
    
    if (this.isDeleting) {
      this.charIndex--;
    } else {
      this.charIndex++;
    }
    
    // Display text with gradient effect
    const displayText = currentWord.substring(0, this.charIndex);
    this.textEl.textContent = displayText;
    
    // Calculate next timeout
    let timeout = this.isDeleting ? this.deleteSpeed : this.typeSpeed;
    
    // Add randomness for natural feel
    timeout += Math.random() * 50;
    
    // Handle word completion
    if (!this.isDeleting && this.charIndex === currentWord.length) {
      timeout = this.wait;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.wordIndex++;
      timeout = 500;
    }
    
    setTimeout(() => this.type(), timeout);
  }
}

// ==========================================
// 3. PREMIUM SCROLL REVEAL
// ==========================================
class PremiumScrollReveal {
  constructor() {
    this.elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    this.revealed = new Set();
    
    this.init();
  }

  init() {
    // Use Intersection Observer with better thresholds
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && !this.revealed.has(entry.target)) {
            this.reveal(entry.target);
            this.revealed.add(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -80px 0px'
      }
    );

    this.elements.forEach(el => this.observer.observe(el));
  }

  reveal(element) {
    // Get stagger delay
    const staggerClass = Array.from(element.classList).find(c => c.startsWith('stagger-'));
    const delay = staggerClass ? parseInt(staggerClass.replace('stagger-', '')) * 100 : 0;
    
    setTimeout(() => {
      element.classList.add('active');
      
      // Trigger counter animation if present
      const counter = element.querySelector('[data-counter]');
      if (counter) {
        this.animateCounter(counter);
      }
    }, delay);
  }

  animateCounter(element) {
    const target = parseInt(element.dataset.counter);
    const suffix = element.dataset.suffix || '';
    const duration = 2000;
    const startTime = performance.now();
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function - ease out quart
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = Math.floor(eased * target);
      
      element.innerHTML = `<span>${current}</span>${suffix}`;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }
}

// ==========================================
// 4. PREMIUM NAVBAR
// ==========================================
class PremiumNavbar {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.toggle = document.querySelector('.navbar-toggle');
    this.mobileMenu = document.querySelector('.navbar-mobile');
    this.links = document.querySelectorAll('.navbar-link, .navbar-mobile-link');
    this.lastScrollY = 0;
    this.isHidden = false;
    
    this.init();
  }

  init() {
    // Scroll handler with hide/show
    window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    
    // Mobile menu
    if (this.toggle && this.mobileMenu) {
      this.toggle.addEventListener('click', () => this.toggleMenu());
      
      this.links.forEach(link => {
        link.addEventListener('click', () => this.closeMenu());
      });
      
      // Close on outside click
      document.addEventListener('click', (e) => {
        if (!this.mobileMenu.contains(e.target) && !this.toggle.contains(e.target)) {
          this.closeMenu();
        }
      });
    }

    // Active link highlighting
    this.highlightActiveSection();
    window.addEventListener('scroll', () => this.highlightActiveSection(), { passive: true });
  }

  onScroll() {
    const scrollY = window.scrollY;
    
    // Add scrolled class
    if (scrollY > 50) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }
    
    // Hide/show on scroll direction (optional - can be commented out)
    /*
    if (scrollY > this.lastScrollY && scrollY > 300 && !this.isHidden) {
      this.navbar.style.transform = 'translateY(-100%)';
      this.isHidden = true;
    } else if (scrollY < this.lastScrollY && this.isHidden) {
      this.navbar.style.transform = 'translateY(0)';
      this.isHidden = false;
    }
    */
    
    this.lastScrollY = scrollY;
  }

  toggleMenu() {
    this.toggle.classList.toggle('active');
    this.mobileMenu.classList.toggle('active');
    document.body.style.overflow = this.mobileMenu.classList.contains('active') ? 'hidden' : '';
  }

  closeMenu() {
    this.toggle.classList.remove('active');
    this.mobileMenu.classList.remove('active');
    document.body.style.overflow = '';
  }

  highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 150;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        this.links.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }
}

// ==========================================
// 5. PREMIUM SMOOTH SCROLL
// ==========================================
class PremiumSmoothScroll {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;
        
        // Calculate offset
        const navbarHeight = 80;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
        
        // Smooth scroll with easing
        this.smoothScrollTo(targetPosition, 1000);
      });
    });
  }

  smoothScrollTo(target, duration) {
    const start = window.scrollY;
    const distance = target - start;
    const startTime = performance.now();
    
    const easeInOutCubic = (t) => {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };
    
    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);
      
      window.scrollTo(0, start + distance * eased);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }
}

// ==========================================
// 6. PREMIUM CARD HOVER EFFECTS
// ==========================================
class PremiumCardEffects {
  constructor() {
    this.cards = document.querySelectorAll('.skill-category, .glass-card, .timeline-content');
    this.init();
  }

  init() {
    this.cards.forEach(card => {
      card.addEventListener('mousemove', (e) => this.onMouseMove(e, card));
      card.addEventListener('mouseleave', (e) => this.onMouseLeave(e, card));
    });
  }

  onMouseMove(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    
    // Add gradient spotlight
    const gradientX = (x / rect.width) * 100;
    const gradientY = (y / rect.height) * 100;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    card.style.background = `
      radial-gradient(
        circle at ${gradientX}% ${gradientY}%,
        rgba(99, 102, 241, 0.15) 0%,
        rgba(30, 41, 59, 0.5) 50%
      )
    `;
  }

  onMouseLeave(e, card) {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    card.style.background = '';
  }
}

// ==========================================
// 7. MAGNETIC BUTTONS
// ==========================================
class MagneticButtons {
  constructor() {
    this.buttons = document.querySelectorAll('.btn-primary, .btn-accent, .social-link');
    this.init();
  }

  init() {
    this.buttons.forEach(button => {
      button.addEventListener('mousemove', (e) => this.onMouseMove(e, button));
      button.addEventListener('mouseleave', (e) => this.onMouseLeave(e, button));
    });
  }

  onMouseMove(e, button) {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    button.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px) scale(1.05)`;
  }

  onMouseLeave(e, button) {
    button.style.transform = 'translate(0, 0) scale(1)';
  }
}

// ==========================================
// 8. TEXT SCRAMBLE EFFECT
// ==========================================
class TextScramble {
  constructor(element) {
    this.element = element;
    this.chars = '!<>-_\\/[]{}—=+*^?#________';
    this.update = this.update.bind(this);
  }

  setText(newText) {
    const oldText = this.element.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise(resolve => this.resolve = resolve);
    this.queue = [];
    
    for (let i = 0; i < length; i++) {
      const from = oldText[i] || '';
      const to = newText[i] || '';
      const start = Math.floor(Math.random() * 40);
      const end = start + Math.floor(Math.random() * 40);
      this.queue.push({ from, to, start, end });
    }
    
    cancelAnimationFrame(this.frameRequest);
    this.frame = 0;
    this.update();
    return promise;
  }

  update() {
    let output = '';
    let complete = 0;
    
    for (let i = 0, n = this.queue.length; i < n; i++) {
      let { from, to, start, end, char } = this.queue[i];
      
      if (this.frame >= end) {
        complete++;
        output += to;
      } else if (this.frame >= start) {
        if (!char || Math.random() < 0.28) {
          char = this.randomChar();
          this.queue[i].char = char;
        }
        output += `<span class="scramble-char">${char}</span>`;
      } else {
        output += from;
      }
    }
    
    this.element.innerHTML = output;
    
    if (complete === this.queue.length) {
      this.resolve();
    } else {
      this.frameRequest = requestAnimationFrame(this.update);
      this.frame++;
    }
  }

  randomChar() {
    return this.chars[Math.floor(Math.random() * this.chars.length)];
  }
}

// ==========================================
// 9. LOADING ANIMATION
// ==========================================
class LoadingAnimation {
  constructor() {
    this.init();
  }

  init() {
    // Add loading class
    document.body.classList.add('loading');
    
    window.addEventListener('load', () => {
      // Remove loading with animation
      setTimeout(() => {
        document.body.classList.remove('loading');
        document.body.classList.add('loaded');
        
        // Trigger hero animations
        this.animateHero();
      }, 100);
    });
  }

  animateHero() {
    const heroElements = document.querySelectorAll('.hero .reveal');
    heroElements.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('active');
      }, i * 150);
    });
  }
}

// ==========================================
// 10. CONTACT FORM HANDLER
// ==========================================
class ContactForm {
  constructor() {
    this.form = document.querySelector('.contact-form form');
    if (this.form) {
      this.init();
    }
  }

  init() {
    this.form.addEventListener('submit', (e) => this.onSubmit(e));
    
    // Add floating label effect
    const inputs = this.form.querySelectorAll('.form-input, .form-textarea');
    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
      });
      
      input.addEventListener('blur', () => {
        if (!input.value) {
          input.parentElement.classList.remove('focused');
        }
      });
    });
  }

  onSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(this.form);
    const data = Object.fromEntries(formData);
    
    // Validation
    if (!data.name || !data.email || !data.message) {
      this.showNotification('Please fill in all required fields', 'error');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      this.showNotification('Please enter a valid email address', 'error');
      return;
    }
    
    // Success
    this.showNotification('Thank you! Your message has been sent.', 'success');
    this.form.reset();
  }

  showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <span>${message}</span>
      <button onclick="this.parentElement.remove()">×</button>
    `;
    notification.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      padding: 16px 24px;
      background: ${type === 'success' ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' : 'linear-gradient(135deg, #ef4444, #f97316)'};
      color: white;
      border-radius: 12px;
      font-weight: 500;
      display: flex;
      align-items: center;
      gap: 12px;
      z-index: 1000;
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
      animation: slideInRight 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.3s ease forwards';
      setTimeout(() => notification.remove(), 300);
    }, 4000);
  }
}

// ==========================================
// 11. INITIALIZE EVERYTHING
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize core modules
  const parallax = new PremiumParallax();
  const navbar = new PremiumNavbar();
  const smoothScroll = new PremiumSmoothScroll();
  const scrollReveal = new PremiumScrollReveal();
  const cardEffects = new PremiumCardEffects();
  const magneticButtons = new MagneticButtons();
  const contactForm = new ContactForm();
  const loading = new LoadingAnimation();
  
  // Initialize typewriter
  const typewriterElement = document.querySelector('.typewriter');
  if (typewriterElement) {
    const words = JSON.parse(typewriterElement.dataset.words || '["Full Stack Developer"]');
    new PremiumTypewriter(typewriterElement, words, {
      wait: 2500,
      typeSpeed: 80,
      deleteSpeed: 50
    });
  }
  
  // Console branding
  console.log(
    '%c 🚀 Rajesh Alonea Portfolio ',
    'background: linear-gradient(135deg, #6366f1, #8b5cf6); color: white; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 8px;'
  );
  console.log(
    '%c Built with ❤️ using HTML, CSS, JavaScript & D3.js ',
    'color: #8b5cf6; font-size: 14px;'
  );
});

// ==========================================
// 12. CSS KEYFRAMES (Appended via JS)
// ==========================================
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
  @keyframes cursorBlink {
    0%, 100% { opacity: 1; }
    50% { opacity: 0; }
  }
  
  @keyframes cursorGlow {
    0%, 100% { box-shadow: 0 0 5px rgba(99, 102, 241, 0.5); }
    50% { box-shadow: 0 0 20px rgba(99, 102, 241, 0.8), 0 0 40px rgba(6, 182, 212, 0.4); }
  }
  
  @keyframes slideInRight {
    from {
      opacity: 0;
      transform: translateX(100px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @keyframes slideOutRight {
    to {
      opacity: 0;
      transform: translateX(100px);
    }
  }
  
  .scramble-char {
    color: #06b6d4;
  }
  
  body.loading * {
    animation-play-state: paused !important;
  }
  
  body.loaded .hero-content {
    animation: fadeInUp 1s ease forwards;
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
  
  .notification button {
    background: none;
    border: none;
    color: white;
    font-size: 20px;
    cursor: pointer;
    padding: 0;
    margin-left: 8px;
  }
`;
document.head.appendChild(additionalStyles);

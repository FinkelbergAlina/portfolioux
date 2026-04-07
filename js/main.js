// ============================================
// FINKELBERG Portfolio - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  
  // ============================================
  // Create Scroll to Top Button
  // ============================================
  const scrollToTopBtn = document.createElement('button');
  scrollToTopBtn.className = 'scroll-to-top';
  scrollToTopBtn.setAttribute('aria-label', 'Наверх');
  scrollToTopBtn.innerHTML = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 19V5M12 5L5 12M12 5L19 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
  document.body.appendChild(scrollToTopBtn);
  
  // Show/hide scroll to top button
  window.addEventListener('scroll', function() {
    if (window.scrollY > 400) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  });
  
  // Scroll to top on click
  scrollToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
  
  // ============================================
  // Scroll Reveal Animations
  // ============================================
  const revealElements = document.querySelectorAll('.project-section, .project-card, .stat-item, .about-left, .about-right, .about-photo, .contact-item, .related-card, .double-image-grid, .project-info, .project-main-image');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal', 'active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  });
  
  revealElements.forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
  
  // ============================================
  // Burger Menu Toggle
  // ============================================
  const burgerMenu = document.getElementById('burger-menu');
  const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
  
  if (burgerMenu && mobileMenuOverlay) {
    burgerMenu.addEventListener('click', function() {
      burgerMenu.classList.toggle('active');
      mobileMenuOverlay.classList.toggle('active');
      document.body.style.overflow = mobileMenuOverlay.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking a link
    mobileNavLinks.forEach(link => {
      link.addEventListener('click', function() {
        burgerMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
    
    // Close menu when clicking overlay background
    mobileMenuOverlay.addEventListener('click', function(e) {
      if (e.target === mobileMenuOverlay) {
        burgerMenu.classList.remove('active');
        mobileMenuOverlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
  
  // ============================================
  // About Section Expand/Collapse (Mobile)
  // ============================================
  const aboutExpandBtn = document.getElementById('about-expand-btn');
  const expandableContent = document.querySelectorAll('.about-expandable-content');
  
  if (aboutExpandBtn && expandableContent.length > 0) {
    aboutExpandBtn.addEventListener('click', function() {
      aboutExpandBtn.classList.toggle('active');
      
      expandableContent.forEach(content => {
        content.classList.toggle('active');
      });
    });
  }
  
  // ============================================
  // Copy Email to Clipboard
  // ============================================
  const copyEmailBtns = document.querySelectorAll('.copy-email');
  
  copyEmailBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const email = this.getAttribute('data-email');
      
      if (navigator.clipboard && email) {
        navigator.clipboard.writeText(email).then(() => {
          // Show feedback
          const originalText = this.textContent;
          this.textContent = 'скопировано!';
          this.style.background = '#00BFA5';
          
          setTimeout(() => {
            this.textContent = originalText;
            this.style.background = '';
          }, 2000);
        }).catch(err => {
          console.error('Failed to copy: ', err);
        });
      }
    });
  });
  
  // ============================================
  // Smooth Scroll for Anchor Links
  // ============================================
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  
  anchorLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      if (href !== '#') {
        const target = document.querySelector(href);
        
        if (target) {
          e.preventDefault();
          
          // Close mobile menu if open
          if (burgerMenu && mobileMenuOverlay) {
            burgerMenu.classList.remove('active');
            mobileMenuOverlay.classList.remove('active');
            document.body.style.overflow = '';
          }
          
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
  
  // ============================================
  // Header Background on Scroll
  // ============================================
  const header = document.querySelector('.header');
  
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.style.background = 'rgba(0, 0, 0, 0.95)';
      } else {
        header.style.background = 'rgba(0, 0, 0, 0.85)';
      }
    });
  }
  
  // ============================================
  // Intersection Observer for Animations
  // ============================================
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-visible');
      }
    });
  }, observerOptions);
  
  // Observe elements that should animate on scroll
  const animateElements = document.querySelectorAll('.stat-item, .project-card, .about-left, .about-right');
  animateElements.forEach(el => observer.observe(el));
  
});

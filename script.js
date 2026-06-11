/**
 * LUXE BARBER STUDIO - APPLICATION ENGINE
 * 
 * Compiles the config.js configurations, toggles themes, renders sections, 
 * and handles all UI animations and form behavior.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Ensure config is loaded
  if (typeof salonConfig === 'undefined') {
    console.error('Config file config.js not found or failed to load. Using stylesheet defaults.');
    initBasicUI();
    return;
  }

  const config = salonConfig;

  // Initialize application
  applyTheme(config);
  initSectionsVisibility(config);
  compileBrandDetails(config);
  compileHero(config);
  compileServices(config);
  compileAbout(config);
  compileGallery(config);
  compileTestimonials(config);
  compileContact(config);
  
  // Initialize UI components and animations
  initHeaderScroll();
  initMobileNav();
  initBookingForm();
  initScrollReveal();
  initActiveNavHighlight();
  initLightbox();
});

// ==========================================
// 1. THEME COMPLIANCE & CSS INJECTION
// ==========================================
function applyTheme(config) {
  const activeThemeName = config.activeTheme || 'espresso';
  const theme = config.themes[activeThemeName] || config.themes['espresso'];
  
  const root = document.documentElement;
  
  // Programmatically inject color overrides into CSS variables
  root.style.setProperty('--bg-primary', theme.bgPrimary);
  root.style.setProperty('--bg-secondary', theme.bgSecondary);
  root.style.setProperty('--text-primary', theme.textPrimary);
  root.style.setProperty('--text-muted', theme.textMuted);
  root.style.setProperty('--accent', theme.accent);
  root.style.setProperty('--accent-hover', theme.accentHover);
  root.style.setProperty('--border-color', theme.borderColor);
  root.style.setProperty('--font-heading', theme.fontHeading);
  root.style.setProperty('--font-body', theme.fontBody);
}

// ==========================================
// 2. SECTION VISIBILITY CONTROLLER
// ==========================================
function initSectionsVisibility(config) {
  const visibility = config.visibility || {};
  
  const sections = {
    hero: document.getElementById('hero'),
    services: document.getElementById('services-section'),
    about: document.getElementById('about-section'),
    gallery: document.getElementById('gallery-section'),
    testimonials: document.getElementById('testimonials-section'),
    contact: document.getElementById('booking-section')
  };

  const navIds = {
    services: ['nav-services', 'nav-services-mobile'],
    about: ['nav-about', 'nav-about-mobile'],
    gallery: ['nav-gallery', 'nav-gallery-mobile'],
    testimonials: ['nav-testimonials', 'nav-testimonials-mobile'],
    contact: ['nav-contact', 'nav-contact-mobile', 'nav-cta-btn', 'nav-cta-mobile-btn']
  };

  // Hide sections and remove nav links if marked hidden in config
  for (const [key, element] of Object.entries(sections)) {
    const isVisible = visibility[key] !== false;
    
    if (element) {
      if (!isVisible) {
        element.style.display = 'none';
        
        // Remove navigation links associated with this section
        if (navIds[key]) {
          navIds[key].forEach(id => {
            const navLink = document.getElementById(id);
            if (navLink) {
              const li = navLink.closest('li');
              if (li) {
                li.remove();
              } else {
                navLink.remove();
              }
            }
          });
        }
      }
    }
  }
}

// ==========================================
// 3. BRAND DETAILS POPULATION & SOCIAL LINKS
// ==========================================
function compileBrandDetails(config) {
  const brand = config.general || {};
  const logoText = document.getElementById('logo-text');
  const footerLogo = document.getElementById('footer-logo');
  const footerBusinessName = document.getElementById('footer-business-name');
  const footerYear = document.getElementById('footer-year');

  if (logoText) logoText.textContent = brand.logoText || 'LUXE';
  if (footerLogo) footerLogo.textContent = brand.logoText || 'LUXE';
  if (footerBusinessName) footerBusinessName.textContent = brand.businessName || 'LUXE BARBER STUDIO';
  if (footerYear) footerYear.textContent = new Date().getFullYear();
  
  compileSocialLinks(brand.socialLinks || {});
}

function compileSocialLinks(socials) {
  const container = document.getElementById('footer-socials');
  if (container) {
    container.innerHTML = '';
    for (const [platform, url] of Object.entries(socials)) {
      if (url) {
        const a = document.createElement('a');
        a.href = url;
        a.className = 'footer-social-link';
        a.setAttribute('aria-label', platform);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
        
        let iconClass = 'fab fa-instagram';
        if (platform === 'facebook') iconClass = 'fab fa-facebook';
        if (platform === 'twitter' || platform === 'x') iconClass = 'fab fa-x-twitter';
        
        a.innerHTML = `<i class="${iconClass}"></i>`;
        container.appendChild(a);
      }
    }
  }
}

// ==========================================
// 4. HERO SECTION COMPILER
// ==========================================
function compileHero(config) {
  const hero = config.hero || {};
  const heroSec = document.getElementById('hero');
  const heroSubtitle = document.getElementById('hero-subtitle');
  const heroTitle = document.getElementById('hero-title');
  const heroText = document.getElementById('hero-text');
  const heroCta = document.getElementById('hero-cta');

  if (heroSec && hero.bgImage) {
    heroSec.style.backgroundImage = `url('${hero.bgImage}')`;
  }
  if (heroSubtitle) heroSubtitle.textContent = hero.subtitlePrefix || 'Premium Grooming';
  if (heroTitle) heroTitle.textContent = hero.title || 'Grooming For The Modern Gentleman';
  if (heroText) heroText.textContent = hero.subtitle || '';
  
  if (heroCta) {
    heroCta.textContent = hero.ctaText || 'Book Appointment';
    heroCta.setAttribute('href', config.general.ctaLink || '#booking-section');
  }
}

// ==========================================
// 5. SERVICES SECTION COMPILER
// ==========================================
function compileServices(config) {
  const services = config.services || {};
  const servicesSubtitle = document.getElementById('services-subtitle');
  const servicesTitle = document.getElementById('services-title');
  const tabsContainer = document.getElementById('services-tabs');
  const gridContainer = document.getElementById('services-grid');

  if (servicesSubtitle) servicesSubtitle.textContent = services.subtitle || 'Pricing List';
  if (servicesTitle) servicesTitle.textContent = services.title || 'Services & Prices';

  const categories = services.categories || ['All'];
  const items = services.items || [];

  // Render Tabs
  if (tabsContainer) {
    tabsContainer.innerHTML = '';
    categories.forEach((cat, index) => {
      const btn = document.createElement('button');
      btn.className = `tab-btn ${index === 0 ? 'active' : ''}`;
      btn.dataset.category = cat;
      btn.textContent = cat;
      btn.addEventListener('click', (e) => {
        // Switch Active Class
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        // Filter Items
        renderServiceItems(items, cat, gridContainer);
      });
      tabsContainer.appendChild(btn);
    });
  }

  // Initial render of all services
  renderServiceItems(items, 'All', gridContainer);
}function renderServiceItems(items, filterCategory, container) {
  if (!container) return;
  container.innerHTML = '';

  const filtered = filterCategory === 'All' 
    ? items 
    : items.filter(item => item.category === filterCategory);

  if (filtered.length === 0) {
    container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No services available in this category.</p>`;
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'service-item';
    card.innerHTML = `
      <div class="service-header">
        <h3 class="service-name">${item.name}</h3>
        <span class="service-price">${item.price}</span>
      </div>
      <p class="service-desc">${item.description}</p>
      <a href="#booking-section" class="service-book-btn" data-service="${item.name}">Book Service &rarr;</a>
    `;
    container.appendChild(card);
  });
}
// ==========================================
// 6. ABOUT SECTION COMPILER
// ==========================================
function compileAbout(config) {
  const about = config.about || {};
  const title = document.getElementById('about-title');
  const t1 = document.getElementById('about-text-1');
  const t2 = document.getElementById('about-text-2');
  const img = document.getElementById('about-img');

  if (title) title.textContent = about.title || '';
  if (t1) t1.textContent = about.text1 || '';
  if (t2) t2.textContent = about.text2 || '';
  if (img && about.image) {
    img.setAttribute('src', about.image);
    img.setAttribute('alt', about.title || 'About Us');
  }
}

// ==========================================
// 7. GALLERY SECTION COMPILER
// ==========================================
function compileGallery(config) {
  const gallery = config.gallery || {};
  const subtitle = document.getElementById('gallery-subtitle');
  const title = document.getElementById('gallery-title');
  const grid = document.getElementById('gallery-grid');

  if (subtitle) subtitle.textContent = gallery.subtitle || 'Portfolio';
  if (title) title.textContent = gallery.title || 'In The Shop';

  const images = gallery.images || [];

  if (grid) {
    grid.innerHTML = '';
    images.forEach(imgUrl => {
      const item = document.createElement('div');
      item.className = 'gallery-item';
      item.innerHTML = `
        <img src="${imgUrl}" alt="Gallery Image" class="gallery-img">
        <div class="gallery-overlay">
          <span class="gallery-icon">View Cut</span>
        </div>
      `;
      grid.appendChild(item);
    });
  }
}

// ==========================================
// 8. TESTIMONIALS SLIDER COMPILER
// ==========================================
function compileTestimonials(config) {
  const testimonials = config.testimonials || {};
  const subtitle = document.getElementById('testimonials-subtitle');
  const title = document.getElementById('testimonials-title');
  const track = document.getElementById('testimonials-track');
  const nav = document.getElementById('slider-nav');

  if (subtitle) subtitle.textContent = testimonials.subtitle || 'Reviews';
  if (title) title.textContent = testimonials.title || 'What Clients Say';

  const reviews = testimonials.reviews || [];

  if (track) {
    track.innerHTML = '';
    reviews.forEach(rev => {
      const card = document.createElement('div');
      card.className = 'testimonial-card';
      card.innerHTML = `
        <div class="quote-icon">“</div>
        <p class="testimonial-quote">${rev.quote}</p>
        <div class="author-info">
          <img src="${rev.avatar}" alt="${rev.name}" class="author-avatar">
          <h4 class="author-name">${rev.name}</h4>
          <span class="author-role">${rev.role}</span>
        </div>
      `;
      track.appendChild(card);
    });
  }

  // Setup dots slider nav
  if (nav && reviews.length > 0) {
    nav.innerHTML = '';
    reviews.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
      dot.dataset.index = index;
      dot.setAttribute('aria-label', `Go to testimonial slide ${index + 1}`);
      
      dot.addEventListener('click', () => {
        slideTo(index);
      });
      nav.appendChild(dot);
    });

    let currentSlide = 0;
    
    function slideTo(index) {
      currentSlide = index;
      // Scroll track
      track.style.transform = `translateX(-${index * 100}%)`;
      // Update Dots
      document.querySelectorAll('.slider-dot').forEach((d, i) => {
        d.classList.toggle('active', i === index);
      });
    }

    // Auto rotate every 7 seconds
    let interval = setInterval(() => {
      currentSlide = (currentSlide + 1) % reviews.length;
      slideTo(currentSlide);
    }, 7000);

    // Reset interval when user clicks dots to avoid jumping
    nav.addEventListener('click', () => {
      clearInterval(interval);
      interval = setInterval(() => {
        currentSlide = (currentSlide + 1) % reviews.length;
        slideTo(currentSlide);
      }, 7000);
    });
  }
}

// ==========================================
// 9. CONTACT & HOURS COMPILER
// ==========================================
function compileContact(config) {
  const contact = config.contact || {};
  const subtitle = document.getElementById('contact-subtitle');
  const title = document.getElementById('contact-title');
  const address = document.getElementById('contact-address');
  const phone = document.getElementById('contact-phone');
  const email = document.getElementById('contact-email');
  const hoursList = document.getElementById('hours-list');

  if (subtitle) subtitle.textContent = contact.subtitle || 'Get In Touch';
  if (title) title.textContent = contact.title || 'Visit The Studio';
  if (address) address.textContent = contact.address || '';
  
  if (phone) {
    phone.textContent = contact.phone || '';
    phone.setAttribute('href', `tel:${(contact.phone || '').replace(/\D/g, '')}`);
  }
  if (email) {
    email.textContent = contact.email || '';
    email.setAttribute('href', `mailto:${contact.email || ''}`);
  }

  // Hours
  const hours = contact.hours || [];
  if (hoursList) {
    hoursList.innerHTML = '';
    hours.forEach(h => {
      const row = document.createElement('div');
      row.className = 'hours-row';
      row.innerHTML = `
        <span class="hours-days">${h.days}</span>
        <span class="hours-time">${h.hours}</span>
      `;
      hoursList.appendChild(row);
    });
  }
}

// ==========================================
// 10. INTERACTIVE FORM HANDLER
// ==========================================
function initBookingForm() {
  const form = document.getElementById('booking-form');
  const feedback = document.getElementById('form-message-feedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const service = document.getElementById('form-service').value.trim();
      const date = document.getElementById('form-date').value.trim();
      const message = document.getElementById('form-message').value.trim();
      const submitBtn = form.querySelector('button[type="submit"]');
      
      // Visual feedback loading
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting Request...';
      
      const formActionUrl = (typeof salonConfig !== 'undefined' && salonConfig.contact) 
        ? (salonConfig.contact.formActionUrl || '') 
        : '';
      
      function showSuccess(clientName) {
        if (feedback) {
          feedback.textContent = `Thank you, ${clientName}! Your booking request was received. We will contact you soon.`;
          feedback.className = 'form-message success';
          feedback.style.display = 'block';
          form.reset();
          setTimeout(() => {
            feedback.style.display = 'none';
          }, 6000);
        }
      }

      function showError(errText) {
        if (feedback) {
          feedback.textContent = errText || 'Something went wrong. Please check your network and try again.';
          feedback.className = 'form-message error';
          feedback.style.display = 'block';
          setTimeout(() => {
            feedback.style.display = 'none';
          }, 6000);
        }
      }

      if (formActionUrl) {
        // Industry Standard AJAX Form Submission
        fetch(formActionUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: name,
            email: email,
            service: service,
            date: date,
            message: message
          })
        })
        .then(response => {
          if (response.ok) {
            showSuccess(name);
          } else {
            showError('Submission failed. Please check your form handler URL in config.js.');
          }
        })
        .catch(() => {
          showError('Network error. Form submissions are disabled offline.');
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Appointment';
        });
      } else {
        // Fallback Local Simulation (Offline Preview Mode)
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Submit Appointment';
          showSuccess(name);
        }, 1200);
      }
    });

    // Pre-fill Desired Treatment input when a service booking CTA is clicked
    document.addEventListener('click', (e) => {
      const bookBtn = e.target.closest('.service-book-btn');
      if (bookBtn) {
        const serviceName = bookBtn.getAttribute('data-service');
        const serviceInput = document.getElementById('form-service');
        const nameInput = document.getElementById('form-name');
        
        if (serviceInput && serviceName) {
          serviceInput.value = serviceName;
          
          // Auto-focus on name field for premium UX flow
          if (nameInput) {
            nameInput.focus();
          }
        }
      }
    });
  }
}

// ==========================================
// 11. NAVIGATION & LAYOUT ANIMATIONS
// ==========================================
function initHeaderScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  });
}

function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const overlay = document.getElementById('nav-mobile-overlay');
  const links = document.querySelectorAll('#nav-mobile-overlay .nav-link, #nav-mobile-overlay .btn');

  if (toggle && overlay) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      overlay.classList.toggle('active');
      document.body.style.overflow = overlay.classList.contains('active') ? 'hidden' : 'auto';
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
      });
    });
  }
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element is visible
  });

  revealElements.forEach(el => observer.observe(el));
}

function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(sec => {
      const top = sec.offsetTop - 120; // accounting for sticky header
      const height = sec.offsetHeight;
      if (window.pageYOffset >= top && window.pageYOffset < top + height) {
        current = sec.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      
      // Check if it's the home link
      if (current === 'hero' && href === '#hero') {
        link.classList.add('active');
      } else if (href === `#${current}-section` || href === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');

  if (!modal || !modalImg) return;

  const galleryGrid = document.getElementById('gallery-grid');
  if (galleryGrid) {
    galleryGrid.addEventListener('click', (e) => {
      const galleryItem = e.target.closest('.gallery-item');
      if (galleryItem) {
        const img = galleryItem.querySelector('.gallery-img');
        if (img) {
          modalImg.src = img.src;
          modalImg.alt = img.alt || 'Gallery View';
          modal.style.display = 'flex';
          modal.offsetHeight; // force reflow
          modal.classList.add('active');
          document.body.style.overflow = 'hidden';
        }
      }
    });
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    setTimeout(() => {
      if (!modal.classList.contains('active')) {
        modal.style.display = 'none';
        modalImg.src = '';
      }
    }, 300);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

// Fallback logic in case config.js is missing
function initBasicUI() {
  initHeaderScroll();
  initMobileNav();
  initBookingForm();
  initScrollReveal();
}

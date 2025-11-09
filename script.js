// Mobile menu toggle, contact dropdown, and lightbox for gallery images
document.addEventListener('DOMContentLoaded', function () {
    // Mobile menu elements
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileMenuClose = document.getElementById('mobileMenuClose');
  
    function openMobileMenu() {
      if (!mobileMenu) return;
      mobileMenu.setAttribute('aria-hidden', 'false');
      hamburger.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
    function closeMobileMenu() {
      if (!mobileMenu) return;
      mobileMenu.setAttribute('aria-hidden', 'true');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  
    hamburger?.addEventListener('click', () => {
      const isOpen = mobileMenu && mobileMenu.getAttribute('aria-hidden') === 'false';
      isOpen ? closeMobileMenu() : openMobileMenu();
    });
    mobileMenuClose?.addEventListener('click', closeMobileMenu);
  
    // Contact dropdown (desktop)
    const contactBtn = document.getElementById('contactBtn');
    const contactMenu = document.getElementById('contactMenu');
  
    function openContactMenu() {
      if (!contactMenu || !contactBtn) return;
      contactMenu.setAttribute('aria-hidden', 'false');
      contactBtn.setAttribute('aria-expanded', 'true');
    }
    function closeContactMenu() {
      if (!contactMenu || !contactBtn) return;
      contactMenu.setAttribute('aria-hidden', 'true');
      contactBtn.setAttribute('aria-expanded', 'false');
    }
    function toggleContactMenu() {
      const isOpen = contactMenu && contactMenu.getAttribute('aria-hidden') === 'false';
      isOpen ? closeContactMenu() : openContactMenu();
    }
  
    contactBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleContactMenu();
    });
  
    // Close contact dropdown when clicking outside or pressing Escape
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!contactMenu || !contactBtn) return;
      if (contactMenu.getAttribute('aria-hidden') === 'false') {
        if (!contactMenu.contains(target) && target !== contactBtn) {
          closeContactMenu();
        }
      }
    });
  
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (contactMenu && contactMenu.getAttribute('aria-hidden') === 'false') closeContactMenu();
        if (mobileMenu && mobileMenu.getAttribute('aria-hidden') === 'false') closeMobileMenu();
        const modal = document.getElementById('imageModal');
        if (modal && modal.style.display === 'flex') {
          const modalClose = document.getElementById('modalClose');
          modalClose?.click();
        }
      }
    });
  
    // Clicking a contact item closes the dropdown (you can add linking behavior here)
    document.querySelectorAll('.contact-item').forEach(item => {
      item.addEventListener('click', () => {
        closeContactMenu();
      });
    });
  
    // Lightbox / modal for images
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    const modalClose = document.getElementById('modalClose');
  
    function openModal(src, alt, caption) {
      if (!modal || !modalImg) return;
      modalImg.src = src;
      modalImg.alt = alt || '';
      modalCaption.textContent = caption || '';
      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  
    function closeModal() {
      if (!modal || !modalImg) return;
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
      modalImg.src = '';
      modalCaption.textContent = '';
      document.body.style.overflow = '';
    }
  
    // Attach click to all images inside the top gallery and calendar
    document.querySelectorAll('.gallery-top .gallery-item img, .calendar-item img').forEach(img => {
      img.addEventListener('click', (e) => {
        const src = e.currentTarget.src;
        const alt = e.currentTarget.alt || '';
        const caption = e.currentTarget.closest('figure')?.querySelector('figcaption')?.textContent || '';
        openModal(src, alt, caption);
      });
    });
  
    modalClose?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  
    // Close mobile menu / modal on Escape (handled above)
  });
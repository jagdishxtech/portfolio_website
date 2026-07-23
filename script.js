// Interactive JavaScript for Jagdish Portfolio

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });
  }

  // Modal Handler
  const contactModal = document.getElementById('contactModal');
  const openModalBtns = document.querySelectorAll('.trigger-contact-modal');
  const closeModalBtn = document.getElementById('closeModalBtn');

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (contactModal) {
        contactModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeModalBtn && contactModal) {
    closeModalBtn.addEventListener('click', () => {
      contactModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    });

    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        contactModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.innerHTML = 'Sending...';
        submitBtn.disabled = true;
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.innerHTML = 'Message Sent!';
          submitBtn.classList.remove('bg-white', 'text-black');
          submitBtn.classList.add('bg-emerald-500', 'text-white');
        }

        if (toast) {
          toast.classList.remove('translate-y-20', 'opacity-0');
          toast.classList.add('translate-y-0', 'opacity-100');

          setTimeout(() => {
            toast.classList.remove('translate-y-0', 'opacity-100');
            toast.classList.add('translate-y-20', 'opacity-0');
          }, 4000);
        }

        setTimeout(() => {
          if (contactModal) {
            contactModal.classList.remove('active');
            document.body.style.overflow = 'auto';
          }
          contactForm.reset();
          if (submitBtn) {
            submitBtn.innerHTML = 'SEND MESSAGE';
            submitBtn.disabled = false;
            submitBtn.classList.remove('bg-emerald-500', 'text-white');
            submitBtn.classList.add('bg-white', 'text-black');
          }
        }, 1500);

      }, 1000);
    });
  }
});

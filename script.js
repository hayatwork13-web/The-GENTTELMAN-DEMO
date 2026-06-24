/**
 * The Gentleman Hair Salon - Vanilla JavaScript Interaction
 * Premium Barber Lounge & Grooming Experience
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons if loaded
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- Sticky Header Scroll Effect ---
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('bg-opacity-95', 'backdrop-blur-md', 'border-b', 'border-salon-border', 'py-3');
      header.classList.remove('py-5');
    } else {
      header.classList.remove('bg-opacity-95', 'backdrop-blur-md', 'border-b', 'border-salon-border', 'py-3');
      header.classList.add('py-5');
    }
  });

  // --- Mobile Menu Toggle ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuLinks = mobileMenu?.querySelectorAll('a');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      const icon = mobileMenuBtn.querySelector('i');
      if (icon) {
        if (mobileMenu.classList.contains('hidden')) {
          icon.setAttribute('data-lucide', 'menu');
        } else {
          icon.setAttribute('data-lucide', 'x');
        }
        lucide.createIcons();
      }
    });

    // Close mobile menu on clicking any navigation link
    mobileMenuLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) {
          icon.setAttribute('data-lucide', 'menu');
          lucide.createIcons();
        }
      });
    });
  }

  // --- Service Tab Filtering ---
  const serviceTabs = document.querySelectorAll('.service-tab');
  const serviceCards = document.querySelectorAll('.service-card-item');

  serviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      serviceTabs.forEach(t => {
        t.classList.remove('bg-salon-gold', 'text-salon-black', 'border-salon-gold');
        t.classList.add('bg-salon-card', 'text-white', 'border-salon-border');
      });

      // Add active class to clicked tab
      tab.classList.remove('bg-salon-card', 'text-white', 'border-salon-border');
      tab.classList.add('bg-salon-gold', 'text-salon-black', 'border-salon-gold');

      const category = tab.getAttribute('data-category');

      // Filter cards
      serviceCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
          card.classList.remove('hidden');
          // Smooth fade in effect
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // --- Quick Booking Action (Signature Cards Button) ---
  const selectServiceButtons = document.querySelectorAll('.select-signature-btn');
  const appointmentServiceSelect = document.getElementById('booking-service');

  selectServiceButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-service-name');
      if (appointmentServiceSelect && serviceName) {
        appointmentServiceSelect.value = serviceName;
        // Scroll smoothly to contact/booking section
        const bookingSection = document.getElementById('booking');
        if (bookingSection) {
          bookingSection.scrollIntoView({ behavior: 'smooth' });
          
          // Highlight select input slightly to show it changed
          appointmentServiceSelect.classList.add('border-salon-gold');
          setTimeout(() => {
            appointmentServiceSelect.classList.remove('border-salon-gold');
          }, 1500);
        }
      }
    });
  });

  // --- Active Testimonial Slider ---
  let currentTestimonialIndex = 0;
  const testimonialItems = document.querySelectorAll('.testimonial-slide');
  const prevTestimonialBtn = document.getElementById('prev-testimonial');
  const nextTestimonialBtn = document.getElementById('next-testimonial');

  function showTestimonial(index) {
    if (testimonialItems.length === 0) return;
    
    testimonialItems.forEach((slide, i) => {
      slide.classList.add('hidden');
      slide.style.opacity = '0';
    });
    
    // Cycle wrapping
    if (index >= testimonialItems.length) currentTestimonialIndex = 0;
    else if (index < 0) currentTestimonialIndex = testimonialItems.length - 1;
    else currentTestimonialIndex = index;

    const currentSlide = testimonialItems[currentTestimonialIndex];
    currentSlide.classList.remove('hidden');
    setTimeout(() => {
      currentSlide.style.transition = 'opacity 0.6s ease';
      currentSlide.style.opacity = '1';
    }, 50);
  }

  if (prevTestimonialBtn && nextTestimonialBtn) {
    prevTestimonialBtn.addEventListener('click', () => {
      showTestimonial(currentTestimonialIndex - 1);
    });

    nextTestimonialBtn.addEventListener('click', () => {
      showTestimonial(currentTestimonialIndex + 1);
    });

    // Auto-advance testimonials every 8 seconds
    setInterval(() => {
      showTestimonial(currentTestimonialIndex + 1);
    }, 8000);
    
    // Show first testimonial
    showTestimonial(0);
  }

  // --- Premium Booking Form Submission & Custom Success Modal ---
  const bookingForm = document.getElementById('salon-booking-form');
  const successModal = document.getElementById('success-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const whatsappSubmitBtn = document.getElementById('modal-whatsapp-btn');
  
  let formattedWhatsAppMessage = '';

  if (bookingForm && successModal) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form fields
      const name = document.getElementById('booking-name').value;
      const phone = document.getElementById('booking-phone').value;
      const service = document.getElementById('booking-service').value;
      const date = document.getElementById('booking-date').value;
      const time = document.getElementById('booking-time').value;
      const notes = document.getElementById('booking-notes').value || 'No special requirements';

      // Simple local validation
      if (!name || !phone || !service || !date || !time) {
        alert('Please fill out all required fields.');
        return;
      }

      // Populate Success Summary in Modal
      document.getElementById('summary-name').textContent = name;
      document.getElementById('summary-phone').textContent = phone;
      document.getElementById('summary-service').textContent = service;
      document.getElementById('summary-date').textContent = date;
      document.getElementById('summary-time').textContent = time;

      // Construct a highly structured, beautiful WhatsApp message
      const intro = `*APPOINTMENT BOOKING - THE GENTLEMAN HAIR SALON*`;
      const separator = `-----------------------------------------`;
      const body = `👤 *Name:* ${name}\n📞 *Phone:* ${phone}\n✂️ *Service:* ${service}\n📅 *Date:* ${date}\n⏰ *Time:* ${time}\n📝 *Notes:* ${notes}`;
      const outro = `Please confirm my booking slot. Thank you!`;
      
      const fullMessage = `${intro}\n${separator}\n${body}\n${separator}\n${outro}`;
      formattedWhatsAppMessage = encodeURIComponent(fullMessage);

      // Save request in local storage for customer's historical view
      const bookingData = { name, phone, service, date, time, notes, timestamp: new Date().toISOString() };
      localStorage.setItem('last_salon_booking', JSON.stringify(bookingData));

      // Show Custom Success Modal
      successModal.classList.remove('hidden');
      successModal.classList.add('flex');
      
      // Prevent body scrolling while modal is open
      document.body.style.overflow = 'hidden';
    });
  }

  // Close Success Modal
  if (closeModalBtn && successModal) {
    closeModalBtn.addEventListener('click', () => {
      successModal.classList.add('hidden');
      successModal.classList.remove('flex');
      document.body.style.overflow = 'auto';
      bookingForm.reset();
    });
  }

  // Modal WhatsApp Trigger
  if (whatsappSubmitBtn) {
    whatsappSubmitBtn.addEventListener('click', () => {
      const waURL = `https://wa.me/923130478544?text=${formattedWhatsAppMessage}`;
      window.open(waURL, '_blank');
      
      // Close modal and reset form
      if (successModal) {
        successModal.classList.add('hidden');
        successModal.classList.remove('flex');
        document.body.style.overflow = 'auto';
      }
      if (bookingForm) {
        bookingForm.reset();
      }
    });
  }

  // --- Real-Time Business Status ---
  const statusIndicatorText = document.getElementById('salon-status-indicator');
  const statusIndicatorDot = document.getElementById('salon-status-dot');

  if (statusIndicatorText && statusIndicatorDot) {
    const checkSalonStatus = () => {
      // Salon hours: 11:00 AM to 10:00 PM (Pakistan local time is UTC+5)
      // Since local user might run in different timezones, we'll check based on UTC + 5 hours (Pakistan Standard Time)
      const now = new Date();
      const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
      const pkTime = new Date(utcTime + (3600000 * 5)); // PST is UTC + 5
      
      const hour = pkTime.getHours();
      
      // Let's check opening state (11 AM to 10 PM -> 11 to 22)
      if (hour >= 11 && hour < 22) {
        statusIndicatorText.textContent = "Open Now (Until 10:00 PM)";
        statusIndicatorDot.classList.remove('bg-red-500');
        statusIndicatorDot.classList.add('bg-emerald-500');
      } else {
        statusIndicatorText.textContent = "Closed Now (Opens at 11:00 AM)";
        statusIndicatorDot.classList.remove('bg-emerald-500');
        statusIndicatorDot.classList.add('bg-red-500');
      }
    };
    
    checkSalonStatus();
    setInterval(checkSalonStatus, 60000); // Check status every minute
  }
});

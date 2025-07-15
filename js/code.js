// code.js OPTIMIZADO - Mantiene toda tu funcionalidad existente pero mejor organizada

document.addEventListener("DOMContentLoaded", function() {
  
  // 1. WHATSAPP (CORREGIDO - Mensajes en español)
  const setupWhatsApp = () => {
    const isMobile = /iPhone|Android|iPad|iPod|Windows Phone|webOS|BlackBerry|Opera Mini|IEMobile|Mobile/i.test(navigator.userAgent);
    const currentUrl = window.location.href;
    const whatsappLinks = document.querySelectorAll("a#lead_whatsapp");
    
    whatsappLinks.forEach(function(link) {
      // MENSAJE EN ESPAÑOL
      const message = "¡Hola! Necesito más información sobre: " + encodeURIComponent(currentUrl);
      const mobileUrl = "https://wa.me/573214173420?text=" + message;
      const webUrl = "https://web.whatsapp.com/send?phone=573214173420&text=" + message;
      link.setAttribute("href", isMobile ? mobileUrl : webUrl);
    });
  };

  // 2. SCROLL TO TOP (optimizado)
  const setupScrollToTop = () => {
    const scrollButton = document.getElementById('scroll-to-top');
    if (!scrollButton) return;

    let isVisible = false;
    
    const toggleVisibility = () => {
      const shouldShow = window.pageYOffset > 300;
      if (shouldShow !== isVisible) {
        isVisible = shouldShow;
        scrollButton.classList.toggle('visible', shouldShow);
      }
    };

    // Throttled scroll
    let scrollTimer;
    window.addEventListener('scroll', () => {
      if (!scrollTimer) {
        scrollTimer = requestAnimationFrame(() => {
          toggleVisibility();
          scrollTimer = null;
        });
      }
    }, { passive: true });

    scrollButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  };

  // 3. ANIMACIONES (optimizado con mejor performance)
  const setupAnimations = () => {
    const animatedElements = document.querySelectorAll('.animate-element');
    if (animatedElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const element = entry.target;
        if (entry.isIntersecting) {
          element.classList.remove('is-hidden');
          // Usar requestAnimationFrame para mejor performance
          requestAnimationFrame(() => {
            element.classList.add('is-visible');
          });
        } else {
          element.classList.remove('is-visible');
          element.classList.add('is-hidden');
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '50px',
    });

    animatedElements.forEach(element => {
      element.classList.add('is-hidden');
      observer.observe(element);
    });
  };

  // 4. MENSAJE FLOTANTE (mantiene tu lógica)
  const setupFloatingMessage = () => {
    const message = document.querySelector('.floating-message');
    if (!message) return;

    // Mostrar mensaje con delay
    setTimeout(() => {
      message.style.transition = 'transform 0.5s ease-out';
      message.style.transform = 'translateX(0)';
    }, 1000);
  };

  // 5. SLIDER BLOG (optimizado pero mantiene funcionalidad)
  const setupSliders = () => {
    const sliders = document.querySelectorAll('.tarjeta-blog');

    sliders.forEach((slider) => {
      const items = slider.querySelectorAll('.digital-item');
      if (items.length <= 1) return;

      let scrollAmount = 0;
      const scrollSpeed = 1.5;
      let isScrolling = true;
      let animationId;

      const animateScroll = () => {
        if (!isScrolling) return;

        scrollAmount += scrollSpeed;
        slider.scrollLeft = scrollAmount;

        if (scrollAmount >= (slider.scrollWidth - slider.offsetWidth)) {
          scrollAmount = 0;
          slider.scrollLeft = 0;
        }

        animationId = requestAnimationFrame(animateScroll);
      };

      const startAnimation = () => {
        if (animationId) cancelAnimationFrame(animationId);
        animationId = requestAnimationFrame(animateScroll);
      };

      const stopAnimation = () => {
        if (animationId) {
          cancelAnimationFrame(animationId);
          animationId = null;
        }
        isScrolling = false;
      };

      const resumeAnimation = () => {
        isScrolling = true;
        startAnimation();
      };

      // Event listeners
      slider.addEventListener('mouseenter', stopAnimation);
      slider.addEventListener('mouseleave', resumeAnimation);
      slider.addEventListener('touchstart', stopAnimation, { passive: true });
      slider.addEventListener('touchend', resumeAnimation);

      // Drag functionality (optimizado)
      let isDragging = false;
      let startPosition = 0;
      let startScrollLeft = 0;

      slider.addEventListener('mousedown', (e) => {
        isDragging = true;
        slider.style.cursor = 'grabbing';
        startPosition = e.pageX - slider.offsetLeft;
        startScrollLeft = slider.scrollLeft;
        stopAnimation();
      });

      slider.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const scroll = (x - startPosition) * 2;
        slider.scrollLeft = startScrollLeft - scroll;
      });

      const stopDrag = () => {
        isDragging = false;
        slider.style.cursor = 'grab';
        resumeAnimation();
      };

      slider.addEventListener('mouseup', stopDrag);
      slider.addEventListener('mouseleave', stopDrag);

      // Iniciar animación
      startAnimation();
    });
  };

  // INICIALIZAR TODO
  setupWhatsApp();
  setupScrollToTop();
  setupAnimations();
  setupFloatingMessage();
  setupSliders();
});

// FUNCIÓN GLOBAL para mensaje flotante (mantiene tu implementación)
window.closeFloatingMessage = function() {
  const message = document.querySelector('.floating-message');
  if (message) {
    message.style.transition = 'transform 0.5s ease-in-out';
    message.style.transform = 'translateX(150%)';
    setTimeout(() => message.remove(), 500);
  }
};
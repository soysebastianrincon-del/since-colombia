// WhatsApp functionality
document.addEventListener("DOMContentLoaded",function(){var e=/iPhone|Android|iPad|iPod|Windows Phone|webOS|BlackBerry|Opera Mini|IEMobile|Mobile/i.test(navigator.userAgent),t=window.location.href,o=document.querySelectorAll("a#lead_whatsapp");o.forEach(function(o){var n="Hi! I need more info about this: "+encodeURIComponent(t),a="https://wa.me/573214173420?text="+n,r="https://web.whatsapp.com/send?phone=573214173420&text="+n;e?o.setAttribute("href",a):o.setAttribute("href",r)})});

/*funcionalidad de el scroll*/
document.addEventListener('DOMContentLoaded', function() {
  const scrollButton = document.getElementById('scroll-to-top');

  // Mostrar/ocultar el botón basado en el scroll
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) { // Mostrar después de 300px de scroll
      scrollButton.classList.add('visible');
    } else {
      scrollButton.classList.remove('visible');
    }
  });

  // Función para scroll hacia arriba
  scrollButton.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});



/*animaciones */

document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('.animate-element');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('is-hidden');
        requestAnimationFrame(() => {
          entry.target.classList.add('is-visible');
        });
      } else {
        entry.target.classList.remove('is-visible');
        entry.target.classList.add('is-hidden');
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
});

/*mensaje flotante blog*/

function closeFloatingMessage() {
  const message = document.querySelector('.floating-message');
  message.style.transition = 'transform 0.5s ease-in-out';
  message.style.transform = 'translateX(150%)';
  setTimeout(() => message.remove(), 500);
}

window.addEventListener('DOMContentLoaded', () => {
  const message = document.querySelector('.floating-message');
  setTimeout(() => {
    message.style.transition = 'transform 0.5s ease-out';
    message.style.transform = 'translateX(0)';
  }, 1000);
});


/*slider*/
document.addEventListener('DOMContentLoaded', function () {
  const sliders = document.querySelectorAll('.tarjeta-blog');

  sliders.forEach((slider) => {
    const items = slider.querySelectorAll('.digital-item');
    if (items.length <= 1) return;

    let scrollAmount = 0;
    const scrollSpeed = 1.5;
    let isScrolling = true;

    function animateScroll() {
      if (!isScrolling) return;

      scrollAmount += scrollSpeed;
      slider.scrollLeft = scrollAmount;

      if (scrollAmount >= (slider.scrollWidth - slider.offsetWidth)) {
        scrollAmount = 0;
        slider.scrollLeft = 0;
      }

      requestAnimationFrame(animateScroll);
    }

    requestAnimationFrame(animateScroll);

    slider.addEventListener('mouseenter', () => {
      isScrolling = false;
    });

    slider.addEventListener('mouseleave', () => {
      isScrolling = true;
      requestAnimationFrame(animateScroll);
    });

    let isDragging = false;
    let startPosition;
    let startScrollLeft;

    slider.addEventListener('mousedown', (e) => {
      isDragging = true;
      slider.style.cursor = 'grabbing';
      startPosition = e.pageX - slider.offsetLeft;
      startScrollLeft = slider.scrollLeft;
      isScrolling = false;
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const scroll = (x - startPosition) * 2;
      slider.scrollLeft = startScrollLeft - scroll;
    });

    slider.addEventListener('mouseup', () => {
      isDragging = false;
      slider.style.cursor = 'grab';
      isScrolling = true;
      requestAnimationFrame(animateScroll);
    });

    slider.addEventListener('mouseleave', () => {
      isDragging = false;
      isScrolling = true;
      requestAnimationFrame(animateScroll);
    });

    slider.addEventListener('touchstart', () => {
      isScrolling = false;
    });

    slider.addEventListener('touchend', () => {
      isScrolling = true;
      requestAnimationFrame(animateScroll);
    });
  });
});

// astronauts.js OPTIMIZADO - Mantiene toda tu funcionalidad pero más eficiente

document.addEventListener('DOMContentLoaded', function() {
  const servicesSection = document.querySelector('.space-services-individual');
  if (!servicesSection) return;
  
  const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
  const astronauts = document.querySelectorAll('.astronaut-floating');
  const serviceSections = document.querySelectorAll('.service-individual-section[data-service="1"], .service-individual-section[data-service="2"], .service-individual-section[data-service="3"], .service-individual-section[data-service="4"]');
  
  // Solo activar si hay astronautas y secciones válidas
  if (!isDesktop || astronauts.length === 0 || serviceSections.length === 0) {
    return;
  }

  // Precargar imágenes (optimizado)
  const preloadImages = () => {
    const imageUrls = [
      'img/astronaut-1.avif',
      'img/astronaut-2.avif', 
      'img/astronaut-3.avif',
      'img/astronaut-4.avif'
    ];
    
    const fragment = document.createDocumentFragment();
    imageUrls.forEach(url => {
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = url;
      fragment.appendChild(link);
    });
    document.head.appendChild(fragment);
  };

  // Limpiar astronautas (optimizado)
  const clearAllAstronauts = () => {
    astronauts.forEach(astronaut => {
      astronaut.classList.remove('active');
    });
  };

  // Estado para evitar trabajo innecesario
  let currentActiveService = null;

  // Observer optimizado
  const observer = new IntersectionObserver((entries) => {
    let newActiveService = null;
    
    // Encontrar la sección más visible
    let maxRatio = 0;
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > maxRatio) {
        maxRatio = entry.intersectionRatio;
        newActiveService = entry.target.dataset.service;
      }
    });
    
    // Solo actualizar si hay cambio
    if (newActiveService !== currentActiveService) {
      clearAllAstronauts();
      
      if (newActiveService) {
        const astronaut = document.querySelector(`[data-service="${newActiveService}"].astronaut-floating`);
        if (astronaut) {
          astronaut.classList.add('active');
        }
      }
      
      currentActiveService = newActiveService;
    }
  }, {
    threshold: [0.3, 0.5, 0.7], // Múltiples thresholds para mejor detección
    rootMargin: '-10% 0px -10% 0px'
  });

  // Verificación manual optimizada (backup)
  const manualCheck = () => {
    let newActiveService = null;
    let maxVisibility = 0;
    
    serviceSections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      
      // Calcular visibilidad porcentual
      const visibilityTop = Math.max(0, Math.min(viewHeight, rect.bottom) - Math.max(0, rect.top));
      const visibilityPercentage = visibilityTop / viewHeight;
      
      if (visibilityPercentage > maxVisibility && visibilityPercentage > 0.3) {
        maxVisibility = visibilityPercentage;
        newActiveService = section.dataset.service;
      }
    });
    
    // Solo actualizar si hay cambio
    if (newActiveService !== currentActiveService) {
      clearAllAstronauts();
      
      if (newActiveService) {
        const astronaut = document.querySelector(`[data-service="${newActiveService}"].astronaut-floating`);
        if (astronaut) {
          astronaut.classList.add('active');
        }
      }
      
      currentActiveService = newActiveService;
    }
  };

  // Event listeners optimizados con throttling
  let scrollTimer = null;
  const handleScroll = () => {
    if (scrollTimer) return;
    
    scrollTimer = requestAnimationFrame(() => {
      manualCheck();
      scrollTimer = null;
    });
  };

  let resizeTimer = null;
  const handleResize = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const newIsDesktop = window.matchMedia('(min-width: 1024px)').matches;
      if (!newIsDesktop) {
        clearAllAstronauts();
        currentActiveService = null;
      } else {
        manualCheck();
      }
    }, 250);
  };

  // Agregar listeners con opciones optimizadas
  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });

  // Observar secciones
  serviceSections.forEach(section => {
    observer.observe(section);
  });

  // Inicialización
  preloadImages();
  
  // Verificación inicial con delay mínimo
  requestAnimationFrame(() => {
    setTimeout(manualCheck, 50);
  });

  // Cleanup mejorado
  const cleanup = () => {
    window.removeEventListener('scroll', handleScroll);
    window.removeEventListener('resize', handleResize);
    observer.disconnect();
    
    if (scrollTimer) {
      cancelAnimationFrame(scrollTimer);
      scrollTimer = null;
    }
    
    if (resizeTimer) {
      clearTimeout(resizeTimer);
      resizeTimer = null;
    }
  };

  // Guardar cleanup global
  window.astronautCleanup = cleanup;

  // Auto-cleanup en visibilitychange
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      clearAllAstronauts();
      currentActiveService = null;
    } else {
      // Re-verificar cuando vuelve a ser visible
      setTimeout(manualCheck, 100);
    }
  });
});
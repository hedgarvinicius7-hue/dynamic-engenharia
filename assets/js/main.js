document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  // Pre-select service in the smart quote form when user clicks any service card button
  const serviceButtons = document.querySelectorAll('[data-select-service]');
  const serviceSelect = document.getElementById('tipoServico');
  const contactSection = document.getElementById('contato');

  serviceButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetService = btn.getAttribute('data-select-service');
      if (serviceSelect && targetService) {
        serviceSelect.value = targetService;
      }
      if (contactSection) {
        e.preventDefault();
        contactSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const nomeInput = document.getElementById('nomeCliente');
          if (nomeInput) nomeInput.focus();
        }, 600);
      }
    });
  });

  // Smart WhatsApp Form Submission
  const quoteForm = document.getElementById('whatsappQuoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('nomeCliente').value.trim();
      const empresa = document.getElementById('empresaCliente').value.trim();
      const estado = document.getElementById('estadoCliente').value;
      const servico = document.getElementById('tipoServico').value;
      const urgencia = document.getElementById('urgenciaDemanda').value;
      const detalhes = document.getElementById('detalhesDemanda').value.trim();

      const msgLines = [
        `Olá, Eng. Vismael! Vim pelo site da *Dynamic Engenharia* e gostaria de solicitar uma análise técnica / orçamento.`,
        ``,
        `*Nome:* ${nome}`,
        empresa ? `*Empresa / Órgão / Escritório:* ${empresa}` : null,
        `*Localização / UF:* ${estado}`,
        `*Serviço Solicitado:* ${servico}`,
        `*Prioridade:* ${urgencia}`,
        detalhes ? `*Resumo da Demanda:* ${detalhes}` : null
      ].filter(Boolean).join('\n');

      const whatsappUrl = `https://wa.me/558441414883?text=${encodeURIComponent(msgLines)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // Lightbox for Real Instagram Portfolio Images
  const lightbox = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('[data-lightbox-src]').forEach(card => {
    card.addEventListener('click', () => {
      const src = card.getAttribute('data-lightbox-src');
      if (lightbox && lightboxImg && src) {
        lightboxImg.src = src;
        lightbox.classList.add('active');
      }
    });
  });

  if (lightboxClose && lightbox) {
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('active');
    });
  }

  // Hero Dynamic Specialty Rotator
  const dynamicWordEl = document.getElementById('heroDynamicWord');
  if (dynamicWordEl) {
    const specialties = [
      'Perícias Judiciais Federais',
      'Projetos Estruturais & Metálicos',
      'Laudos Técnicos com ART',
      'Inspeções & Cálculos Mecânicos'
    ];
    let currentIdx = 0;
    setInterval(() => {
      dynamicWordEl.classList.add('switching');
      setTimeout(() => {
        currentIdx = (currentIdx + 1) % specialties.length;
        dynamicWordEl.textContent = specialties[currentIdx];
        dynamicWordEl.classList.remove('switching');
      }, 340);
    }, 3200);
  }

  // Smooth Scroll Reveal for Stats, Service Cards, Methodology & Portfolio
  const revealTargets = document.querySelectorAll(
    '.stat-item, .service-card, .method-card, .authority-visual, .authority-content, .featured-project-card, .ig-card'
  );
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal-on-scroll');
      el.style.transitionDelay = `${(idx % 4) * 0.08}s`;
      observer.observe(el);
    });
  }
});

/* ============================================
   MEDARG - Assessoria Estudantil de Medicina
   JavaScript Principal
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* =====================
     HEADER SCROLL
     ===================== */
  const header = document.getElementById('header');
  const scrollTop = document.querySelector('.scroll-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      scrollTop?.classList.add('visible');
    } else {
      scrollTop?.classList.remove('visible');
    }
  });

  scrollTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* =====================
     HERO BG ANIMATION
     ===================== */
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    setTimeout(() => heroBg.classList.add('loaded'), 100);
  }

  /* =====================
     MOBILE MENU
     ===================== */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu?.classList.toggle('open');
  });

  // Close menu on link click
  document.querySelectorAll('.mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      mobileMenu?.classList.remove('open');
    });
  });

  /* =====================
     SMOOTH SCROLL
     ===================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerH = header?.offsetHeight || 80;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* =====================
     REVEAL ON SCROLL
     ===================== */
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));

  /* =====================
     COUNTER ANIMATION
     ===================== */
  const counters = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count);
    const duration = 1800;
    const start = performance.now();

    function update(time) {
      const elapsed = time - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + (el.dataset.suffix || '+');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  /* =====================
     BLOG POSTS DATA
     ===================== */
  const posts = [
    {
      id: 1,
      category: 'Processo Seletivo',
      date: 'Fevereiro 2025',
      title: 'Como funciona o ingresso nas universidades de medicina na Argentina',
      excerpt: 'Entenda o processo completo de admissão, desde os documentos necessários até as provas de ingresso nas principais faculdades argentinas.',
      content: `
        <p>O processo de ingresso nas universidades de medicina da Argentina é rigoroso e bem-estruturado, mas com a preparação certa, os estudantes brasileiros têm excelentes chances de êxito. Diferente do Brasil, onde o SISU e o FIES são os principais meios de acesso, a Argentina possui um sistema próprio que vale a pena entender em detalhes.</p>
        <h3>O Ciclo de Ingresso Universitário (CBCiencias Básicas)</h3>
        <p>A maioria das universidades públicas argentinas exige a conclusão de um ciclo básico comum antes de ingressar no curso de medicina propriamente dito. Esse ciclo dura geralmente de 6 a 12 meses e abrange disciplinas como Biologia, Química, Física e Introdução às Ciências da Saúde.</p>
        <h3>Documentação Necessária</h3>
        <p>Para se matricular, você precisará apostilar e traduzir seus documentos brasileiros: diploma do ensino médio, histórico escolar, certidão de nascimento e CPF. A tradução juramentada é obrigatória para documentos em português.</p>
        <h3>Reconhecimento do Diploma</h3>
        <p>O diploma de medicina argentino é amplamente reconhecido internacionalmente. Para exercer no Brasil, é necessário revalidar pelo REVALIDA, processo que se tornou mais acessível nos últimos anos para graduados em países do Mercosul.</p>
        <h3>Nossas Dicas Práticas</h3>
        <p>Recomendamos começar o processo de documentação com pelo menos 6 meses de antecedência. Nossa equipe acompanha cada etapa, desde a apostilagem dos documentos até a matrícula efetiva, garantindo que nenhum detalhe seja negligenciado.</p>
      `,
      featured: true
    },
    {
      id: 2,
      category: 'Vida Acadêmica',
      date: 'Janeiro 2025',
      title: 'Custo de vida para estudantes brasileiros em Córdoba',
      excerpt: 'Um guia completo com valores atualizados de moradia, alimentação, transporte e lazer para planejar sua vida na Argentina.',
      content: `
        <p>Planejar financeiramente sua estadia na Argentina é fundamental para ter uma experiência tranquila e focada nos estudos. Córdoba, uma das principais cidades universitárias do país, oferece uma excelente relação entre qualidade de vida e custo acessível.</p>
        <h3>Moradia</h3>
        <p>Um quarto em pensão ou república estudantil custa em média entre R$ 800 e R$ 1.500 mensais, dependendo da localização e dos serviços inclusos. Apartamentos compartilhados são a opção mais popular entre os estudantes brasileiros.</p>
        <h3>Alimentação</h3>
        <p>A Argentina tem uma gastronomia rica e acessível. Com um orçamento de R$ 600 a R$ 900 mensais você consegue se alimentar bem, alternando refeições caseiras com restaurantes universitários que oferecem pratos a preços subsidiados.</p>
        <h3>Transporte e Extras</h3>
        <p>O transporte público em Córdoba é eficiente e econômico. Preveja também gastos com materiais de estudo, internet e lazer ocasional. No total, um estudante consegue viver bem com R$ 2.500 a R$ 3.500 mensais.</p>
      `,
      featured: false
    },
    {
      id: 3,
      category: 'Dicas Jurídicas',
      date: 'Dezembro 2024',
      title: 'Revalidação do diploma argentino no Brasil: tudo que você precisa saber',
      excerpt: 'Guia atualizado sobre o REVALIDA e o processo de revalidação automática pelo Mercosul para médicos formados na Argentina.',
      content: `
        <p>Um dos questionamentos mais frequentes entre estudantes brasileiros que consideram cursar medicina na Argentina é: como fica o reconhecimento do diploma? A boa notícia é que o processo foi simplificado nos últimos anos, especialmente para países membros do Mercosul.</p>
        <h3>O Exame REVALIDA</h3>
        <p>O REVALIDA é o principal caminho para revalidar o diploma estrangeiro no Brasil. O exame é dividido em duas fases: uma prova teórica e uma prova prática com estações clínicas. A aprovação habilita o médico a exercer a profissão em todo o território nacional.</p>
        <h3>Protocolo de Reconhecimento do Mercosul</h3>
        <p>Existe também a possibilidade de reconhecimento por acordo bilateral entre Brasil e Argentina no âmbito do Mercosul, que pode agilizar o processo em determinadas situações. Nossa equipe jurídica acompanha de perto as atualizações legislativas sobre o tema.</p>
        <h3>Taxa de Aprovação</h3>
        <p>Estudantes bem preparados e que cursaram universidades reconhecidas na Argentina têm excelentes índices de aprovação no REVALIDA. Nosso programa de preparação inclui simulados e orientação específica para esta etapa.</p>
      `,
      featured: false
    }
  ];

  /* =====================
     RENDER BLOG
     ===================== */
  const blogGrid = document.querySelector('.blog-grid');

  function renderBlog() {
    if (!blogGrid) return;
    blogGrid.innerHTML = '';
    posts.forEach((post, i) => {
      const card = document.createElement('div');
      card.className = `blog-card reveal reveal-delay-${i + 1}` + (post.featured ? ' featured' : '');
      card.innerHTML = `
        <div class="blog-img-wrap">
          <div class="blog-img-placeholder">✦</div>
        </div>
        <div class="blog-content">
          <div class="blog-meta">
            <span class="blog-category">${post.category}</span>
            <span class="blog-date">${post.date}</span>
          </div>
          <h3 class="blog-title">${post.title}</h3>
          <p class="blog-excerpt">${post.excerpt}</p>
          <span class="blog-read-more">Ler artigo →</span>
        </div>
      `;
      card.addEventListener('click', () => openBlogModal(post));
      blogGrid.appendChild(card);

      // Re-observe new reveals
      observer.observe(card);
    });
  }

  renderBlog();

  /* =====================
     BLOG MODAL
     ===================== */
  const modal = document.getElementById('blogModal');
  const modalClose = document.getElementById('blogModalClose');
  const modalImg = document.getElementById('blogModalImg');
  const modalCategory = document.getElementById('blogModalCategory');
  const modalDate = document.getElementById('blogModalDate');
  const modalTitle = document.getElementById('blogModalTitle');
  const modalContent = document.getElementById('blogModalContent');

  function openBlogModal(post) {
    if (!modal) return;
    modalCategory.textContent = post.category;
    modalDate.textContent = post.date;
    modalTitle.textContent = post.title;
    modalContent.innerHTML = post.content;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modal.scrollTop = 0;
  }

  function closeBlogModal() {
    modal?.classList.remove('open');
    document.body.style.overflow = '';
  }

  modalClose?.addEventListener('click', closeBlogModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeBlogModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBlogModal();
  });

  /* =====================
     CONTACT FORM
     ===================== */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    // Simulate send
    setTimeout(() => {
      form.style.display = 'none';
      formSuccess?.classList.add('visible');
    }, 1500);
  });

  /* =====================
     ACTIVE NAV LINK
     ===================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

});

/* =========================================
   OSTEO ORTO LIFE — JS Premium
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Navbar scroll behavior --- */
  const navbar = document.querySelector('.navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* --- Mobile hamburger menu --- */
  const hamburger = document.querySelector('.navbar__hamburger');
  const navList = document.querySelector('.navbar__nav');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navList.classList.toggle('open');
  });

  // Close nav on link click
  navList?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navList.classList.remove('open');
    });
  });

  /* --- Scroll Reveal --- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  /* --- Especialidades Tabs --- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const especialidadesGroups = document.querySelectorAll('.especialidades__group');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      especialidadesGroups.forEach(group => {
        if (group.dataset.group === target) {
          group.style.display = 'grid';
          group.style.animation = 'fadeIn 0.4s ease';
        } else {
          group.style.display = 'none';
        }
      });
    });
  });

  /* --- Smooth active nav link on scroll --- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar__nav a[href^="#"]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => sectionObserver.observe(s));

  /* --- Parallax subtle on hero --- */
  const heroBg = document.querySelector('.hero__bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `scale(1.02) translateY(${scrolled * 0.2}px)`;
      }
    }, { passive: true });
  }

  /* --- Counter animation for stats --- */
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        let current = 0;
        const duration = 1600;
        const steps = 60;
        const increment = target / steps;
        const interval = duration / steps;

        const timer = setInterval(() => {
          current = Math.min(current + increment, target);
          el.textContent = Math.floor(current) + suffix;
          if (current >= target) clearInterval(timer);
        }, interval);

        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

});

/* --- Fade In keyframe via JS (for tab animation) --- */
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .navbar__nav a.active { color: #48A099; }
`;
document.head.appendChild(style);

/* =========================================
   D.E.T Fx — UI JS
   Misc UI helpers
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Highlight active nav link based on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navLinks.length) {
    const activateLink = () => {
      let current = '';
      sections.forEach(section => {
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) current = section.id;
      });
      navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === `#${current}`
          ? 'var(--gold)'
          : '';
      });
    };
    window.addEventListener('scroll', activateLink, { passive: true });
  }
});

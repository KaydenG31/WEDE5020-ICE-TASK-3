document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-link');
  const pages = document.querySelectorAll('.page');
  const form = document.getElementById('contact-form');
  const thankYouMessage = document.getElementById('thank-you');

  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetPage = link.getAttribute('data-page');

      // Toggle active nav link
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Show the target page and hide others
      pages.forEach(page => {
        if (page.id === targetPage) {
          page.classList.add('active');
        } else {
          page.classList.remove('active');
        }
      });

      // Reset contact form and message when navigating
      if (targetPage === 'contact') {
        form.style.display = 'block';
        thankYouMessage.style.display = 'none';
        form.reset();
      }
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    form.style.display = 'none';
    thankYouMessage.style.display = 'block';
  });
});

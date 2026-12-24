/* script.js - Ajay's portfolio
   Vanilla JavaScript only. Each feature is a short numbered block you can read on its own. */

document.addEventListener('DOMContentLoaded', () => {

  // Respect the visitor's motion setting for typing and scrolling
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Mobile navigation menu
  const menuBtn = document.querySelector('.menu-toggle');
  const navLinks = document.getElementById('nav-links');

  const setMenu = (open) => {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMenu(false);  // Escape closes the menu
  });

  // 2. Smooth scrolling for in-page links (also closes the mobile menu)
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;  // Placeholder links like href="#" are left alone
      e.preventDefault();
      setMenu(false);
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      history.replaceState(null, '', '#' + id);
    });
  });

  // 3. Typing animation for the hero line (the full text is in the HTML if JavaScript is off)
  const typingEl = document.getElementById('typing-text');
  if (typingEl && !reduceMotion) {
    const fullText = typingEl.textContent;
    let count = 0;
    typingEl.textContent = '';
    const typeNextLetter = () => {
      count += 1;
      typingEl.textContent = fullText.slice(0, count);
      if (count < fullText.length) setTimeout(typeNextLetter, 70);
    };
    typeNextLetter();
  }

  // 4. Scroll reveal: adds the "visible" class once an element enters the screen
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);  // Animate only once
      }
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // 5. Active navigation highlighting: the link for the section in the middle of the screen is marked
  const navAnchors = document.querySelectorAll('.nav-links a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

  // 6. Back to top button: appears after scrolling down 400px
  const topBtn = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    topBtn.classList.toggle('show', window.scrollY > 400);
  }, { passive: true });
  topBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  // 7. Contact form validation. Valid input is handed to FormSubmit by the browser (see the form action in index.html).
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    const value = (name) => form.elements[name].value.trim();
    const problems = [];

    if (value('name').length < 2) problems.push('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) problems.push('Please enter a valid email address.');
    if (value('subject').length < 3) problems.push('Subject should be at least 3 characters.');
    if (value('message').length < 10) problems.push('Message should be at least 10 characters.');

    if (problems.length > 0) {
      e.preventDefault();  // Stop sending until the form is valid
      statusEl.className = 'form-status error';
      statusEl.textContent = problems.join(' ');
      return;
    }
    statusEl.className = 'form-status ok';
    statusEl.textContent = 'Sending your message...';
  });

  // 8. Missing images: show a styled placeholder instead of a broken icon
  document.querySelectorAll('img').forEach((img) => {
    const markMissing = () => img.classList.add('img-missing');
    img.addEventListener('error', markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing();
  });

  // 9. Current year in the footer
  document.getElementById('year').textContent = new Date().getFullYear();
});

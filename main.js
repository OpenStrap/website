// Reveal blocks once as they enter, and switch the nav to solid after the hero.
// No scroll listeners; content is fully visible without JS.
const reveal = document.querySelectorAll('.reveal');
const nav = document.querySelector('[data-nav]');
const hero = document.querySelector('.hero');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    let i = 0;
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.style.transitionDelay = `${Math.min(i++, 4) * 60}ms`;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -10% 0px' });
  reveal.forEach((el) => io.observe(el));

  // Solid once the hero's photo has mostly scrolled away.
  new IntersectionObserver(([e]) => nav.classList.toggle('is-solid', !e.isIntersecting),
    { rootMargin: '-80px 0px 0px 0px', threshold: 0 }).observe(hero.querySelector('.hero__body'));
} else {
  reveal.forEach((el) => el.classList.add('is-in'));
  nav.classList.add('is-solid');
}

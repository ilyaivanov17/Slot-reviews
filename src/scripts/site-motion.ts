import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const mobilePanel = document.querySelector<HTMLElement>('[data-mobile-panel]');
const header = document.querySelector<HTMLElement>('[data-header]');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mobilePanel?.classList.toggle('is-open', !isOpen);
});

if (mobilePanel) {
  mobilePanel.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuButton?.setAttribute('aria-expanded', 'false');
      menuButton?.setAttribute('aria-label', 'Open navigation');
      mobilePanel.classList.remove('is-open');
    });
  });
}

const updateHeader = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 24);
};
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

if (!reduceMotion) {
  const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
  intro.from('.hero-eyebrow', { y: 16, opacity: 0, duration: 0.65 })
    .from('.hero-copy h1', { y: 28, opacity: 0, duration: 0.9 }, '-=0.35')
    .from('.hero-lede, .hero-buttons, .hero-proof', { y: 18, opacity: 0, stagger: 0.1, duration: 0.6 }, '-=0.45')
    .from('.hero-stage', { scale: 0.92, opacity: 0, rotate: 2, duration: 1.1 }, '-=0.85')
    .from('.hero-bottom', { y: 12, opacity: 0, duration: 0.55 }, '-=0.5');

  gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
    gsap.fromTo(element,
      { y: 34, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  gsap.utils.toArray<HTMLElement>('.pillar-card').forEach((card, index) => {
    gsap.fromTo(card, { y: 24 }, {
      y: 0,
      duration: 0.75,
      delay: index * 0.08,
      ease: 'power2.out',
      scrollTrigger: { trigger: card, start: 'top 90%', once: true }
    });
  });

  const stage = document.querySelector<HTMLElement>('[data-hero-stage]');
  const core = stage?.querySelector<HTMLElement>('.stage-core');
  if (stage && core && window.matchMedia('(pointer: fine)').matches) {
    stage.addEventListener('pointermove', (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(core, { rotateY: x * 13, rotateX: -y * 13, x: x * 12, y: y * 12, duration: 0.7, ease: 'power2.out' });
    });
    stage.addEventListener('pointerleave', () => {
      gsap.to(core, { rotateY: 0, rotateX: 0, x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.55)' });
    });
  }
}

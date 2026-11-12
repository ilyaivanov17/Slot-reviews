const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
const menuButton = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
const mobilePanel = document.querySelector<HTMLElement>('[data-mobile-panel]');
const header = document.querySelector<HTMLElement>('[data-header]');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  const nextOpen = !isOpen;
  menuButton.setAttribute('aria-expanded', String(nextOpen));
  menuButton.setAttribute('aria-label', nextOpen
    ? (menuButton.dataset.closeLabel ?? 'Close navigation')
    : (menuButton.dataset.openLabel ?? 'Open navigation'));
  mobilePanel?.classList.toggle('is-open', nextOpen);
  mobilePanel?.toggleAttribute('inert', !nextOpen);
});

const closeMenu = () => {
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', menuButton?.dataset.openLabel ?? 'Open navigation');
  mobilePanel?.classList.remove('is-open');
  mobilePanel?.setAttribute('inert', '');
};

mobilePanel?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (event: KeyboardEvent) => {
  if (event.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 24);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

let progressFrame = 0;
const updateProgress = () => {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
    document.documentElement.style.setProperty('--scroll-progress', String(Math.min(1, Math.max(0, progress))));
    progressFrame = 0;
  });
};
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

if (!reduceMotion && !saveData) {
  void (async () => {
    const animationModules = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger')
    ]).catch(() => null);
    if (!animationModules) return;

    const [{ gsap }, { ScrollTrigger }] = animationModules;
    gsap.registerPlugin(ScrollTrigger);
    document.documentElement.classList.add('has-motion');

    const homeHero = document.querySelector<HTMLElement>('.review-hero');
  const innerHero = document.querySelector<HTMLElement>('.inner-hero');

  if (homeHero) {
    const experienceSection = document.querySelector<HTMLElement>('.review-experience');
    if (experienceSection) {
      const experienceHeadingTargets = experienceSection.querySelectorAll('.experience-heading > div, .experience-footnote');
      if (experienceHeadingTargets.length) {
        gsap.fromTo(experienceHeadingTargets,
          { y: 30, autoAlpha: 0 },
          {
            y: 0, autoAlpha: 1, duration: 0.85, stagger: 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: experienceSection, start: 'top 78%', once: true }
          }
        );
      }

      const experienceCards = gsap.utils.toArray<HTMLElement>('.experience-card');
      if (experienceCards.length) {
        gsap.fromTo(experienceCards,
          { autoAlpha: 0 },
          {
            autoAlpha: 1, duration: 0.42, stagger: 0.06, ease: 'power1.out',
            scrollTrigger: { trigger: '.experience-grid', start: 'top 88%', once: true }
          }
        );
      }

      const bananaMascot = document.querySelector<HTMLElement>('.banana-mascot');
      if (bananaMascot) {
        gsap.fromTo(bananaMascot,
          { x: -60, y: 36, rotation: -45, scale: 0.62, autoAlpha: 0 },
          {
            x: 0, y: 0, rotation: -17, scale: 1, autoAlpha: 1,
            duration: 1.2, ease: 'back.out(1.7)',
            scrollTrigger: { trigger: '.experience-slots', start: 'top 78%', once: true },
            onComplete: () => {
              gsap.to(bananaMascot, {
                y: -16, rotation: -8, duration: 1.75, repeat: -1, yoyo: true,
                ease: 'sine.inOut'
              });
            }
          }
        );
      }

      const bananaSparkles = gsap.utils.toArray<HTMLElement>('.banana-sparkle');
      if (bananaSparkles.length) {
        gsap.to(bananaSparkles, {
          scale: 1.35, rotation: 24, opacity: 0.55, duration: 1.15,
          repeat: -1, yoyo: true, stagger: 0.4, ease: 'sine.inOut'
        });
      }

    }

    const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const addIntroFrom = (selector: string, vars: Parameters<typeof intro.from>[1], position?: Parameters<typeof intro.from>[2]) => {
      const targets = gsap.utils.toArray<HTMLElement>(selector);
      if (targets.length) intro.from(targets, vars, position);
    };
    addIntroFrom('.review-hero-copy .eyebrow', { y: 18, opacity: 0, duration: 0.6 });
    addIntroFrom('.review-hero-copy h1', { y: 42, opacity: 0, duration: 1.0 }, '-=0.28');
    addIntroFrom('.roulette-wheel-shell', { scale: 0.78, rotation: -28, opacity: 0, duration: 1.45, ease: 'power3.out' }, '-=0.9');
    addIntroFrom('.casino-card-fan .casino-playing-card', { y: 36, rotation: 0, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'back.out(1.5)' }, '-=1.15');
    addIntroFrom('.casino-chip-stack', { y: 22, scale: 0.7, opacity: 0, duration: 0.8, ease: 'back.out(1.5)' }, '-=0.8');
    addIntroFrom('.review-casino-chip, .review-casino-stamp', { y: 20, scale: 0.85, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'back.out(1.4)' }, '-=0.8');
    addIntroFrom('.review-hero-lede', { y: 20, opacity: 0, duration: 0.65 }, '-=0.55');
    addIntroFrom('.review-hero-actions', { y: 16, opacity: 0, duration: 0.6 }, '-=0.4');
    addIntroFrom('.review-hero-meta', { y: 12, opacity: 0, duration: 0.55 }, '-=0.4');
    addIntroFrom('.review-hero-side', { x: 36, opacity: 0, rotateY: -7, duration: 0.95 }, '-=0.8');
    addIntroFrom('.review-hero-bottom', { y: 10, opacity: 0, duration: 0.5 }, '-=0.55');
  } else if (innerHero) {
    const innerHeroTargets = innerHero.querySelectorAll('.eyebrow, h1, .inner-lede, .inner-hero-meta');
    if (innerHeroTargets.length) {
      gsap.from(innerHeroTargets, {
        y: 24, opacity: 0, duration: 0.8, stagger: 0.09, ease: 'power3.out'
      });
    }
    const profileScene = document.querySelector<HTMLElement>('.casino-profile-art');
    if (profileScene) {
      const profileRevealTargets = profileScene.querySelectorAll('.casino-art-reveal');
      if (profileRevealTargets.length) {
        gsap.from(profileRevealTargets, {
          y: 28, scale: 0.86, opacity: 0, duration: 1.05, stagger: 0.12,
          ease: 'power3.out', delay: 0.12
        });
        gsap.to(profileRevealTargets, {
          y: '-=7', duration: 3.8, repeat: -1, yoyo: true, stagger: 0.18,
          ease: 'sine.inOut', delay: 1.4
        });
      }
      const profilePhoto = profileScene.querySelector<HTMLElement>('.casino-profile-photo');
      if (profilePhoto) {
        gsap.fromTo(profilePhoto, { scale: 1.12, autoAlpha: 0.35 }, {
          scale: 1.035, autoAlpha: 1, duration: 1.7, ease: 'power3.out', delay: 0.15
        });
      }
    }

    const snapshotCards = gsap.utils.toArray<HTMLElement>('.casino-profile-snapshot article');
    if (snapshotCards.length) {
      gsap.fromTo(snapshotCards, { y: 22, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: 0.72, stagger: 0.09, ease: 'power3.out',
        scrollTrigger: { trigger: '.casino-profile-snapshot', start: 'top 88%', once: true }
      });
    }

    const profileLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('.profile-contents a[href^="#"]'));
    const setCurrentProfileLink = (current: HTMLAnchorElement) => {
      profileLinks.forEach((link) => {
        const isCurrent = link === current;
        link.classList.toggle('is-current', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    profileLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;
      ScrollTrigger.create({
        trigger: target,
        start: 'top 38%',
        end: 'bottom 38%',
        onEnter: () => setCurrentProfileLink(link),
        onEnterBack: () => setCurrentProfileLink(link)
      });
    });
  }

  const revealTargets = gsap.utils.toArray<HTMLElement>(
    '.review-compare-panel, .review-section-heading, .review-integrity-note, .review-global-layout > div, .review-directory-intro, .casino-review-lead, .casino-profile-snapshot article, .profile-reading-guide, .profile-contents, .review-info-block, .review-sources, .review-source-link, .method-intro, .method-block, .method-callout'
  );
  revealTargets.forEach((element) => {
    gsap.fromTo(element,
      { y: 28, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true }
      }
    );
  });

  gsap.utils.toArray<HTMLElement>('.review-card-grid, .review-guide-grid').forEach((grid) => {
    const children = Array.from(grid.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
    if (children.length > 1) {
      gsap.fromTo(children,
        { autoAlpha: 0 },
        {
          autoAlpha: 1, duration: 0.42, stagger: 0.07, ease: 'power1.out',
          scrollTrigger: { trigger: grid, start: 'top 88%', once: true }
        }
      );
    }
  });

  gsap.utils.toArray<HTMLElement>('.review-compare-line').forEach((line, index) => {
    gsap.fromTo(line, { x: 26, autoAlpha: 0 }, {
      x: 0, autoAlpha: 1, duration: 0.55, delay: index * 0.035, ease: 'power2.out',
      scrollTrigger: { trigger: line, start: 'top 92%', once: true }
    });
  });

  gsap.utils.toArray<HTMLElement>('.casino-floating-suits span').forEach((suit, index) => {
    gsap.to(suit, { y: index % 2 === 0 ? -18 : 15, rotation: index % 2 === 0 ? 12 : -10, duration: 3.4 + index * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });

  const rouletteShell = document.querySelector<HTMLElement>('.roulette-wheel-shell');
  if (rouletteShell) {
    gsap.to(rouletteShell, {
      y: 34,
      rotation: 2,
      ease: 'none',
      scrollTrigger: { trigger: '.review-hero', start: 'top top', end: 'bottom top', scrub: 1 }
    });
  }

  const heroSide = document.querySelector<HTMLElement>('.review-hero-side');
  if (heroSide && finePointer) {
    heroSide.addEventListener('pointermove', (event: PointerEvent) => {
      const rect = heroSide.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(heroSide, { rotateY: x * 3.5, rotateX: -y * 3.5, duration: 0.45, ease: 'power2.out', transformPerspective: 900 });
    });
    heroSide.addEventListener('pointerleave', () => {
      gsap.to(heroSide, { rotateY: 0, rotateX: 0, duration: 0.75, ease: 'elastic.out(1, 0.55)' });
    });
  }


window.addEventListener('load', () => {
  ScrollTrigger.refresh();
}, { once: true });


/* Pointer-driven 3D stage: layered parallax with a calm return to rest */
if (!reduceMotion && !saveData && finePointer) {
  const stage = document.querySelector<HTMLElement>('.review-casino-stage');
  const wheel = stage?.querySelector<HTMLElement>('.roulette-wheel-shell');
  const cards = stage?.querySelectorAll<HTMLElement>('.casino-playing-card');
  if (stage && wheel) {
    stage.addEventListener('pointermove', (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(wheel, {rotateX:-y*8,rotateY:x*10,x:x*9,y:y*7,duration:.5,ease:'power3.out',transformPerspective:1100,overwrite:'auto'});
      cards?.forEach((card,index) => gsap.to(card, {
        rotateY:x*(index-1)*8,rotateX:-y*5,x:x*(index-1)*8,
        duration:.65,ease:'power3.out',overwrite:'auto'
      }));
    });
    stage.addEventListener('pointerleave', () => {
      gsap.to(wheel,{rotateX:0,rotateY:0,x:0,y:0,duration:1,ease:'elastic.out(1,.55)',overwrite:'auto'});
      cards?.forEach(card=>gsap.to(card,{rotateX:0,rotateY:0,x:0,duration:.9,ease:'elastic.out(1,.6)',overwrite:'auto'}));
    });
  }
}


/* Subtle depth reveal for editorial interior sections */
if (!reduceMotion && !saveData) {

}


/* Homepage camera choreography: scroll-scrubbed depth across every scene */
if (!reduceMotion && !saveData) {
  const portal = document.querySelector<HTMLElement>('.review-portal');
  if (portal) {
    const sceneSections = gsap.utils.toArray<HTMLElement>(
      '.review-featured, .review-compare, .review-guides, .review-global'
    );
    sceneSections.forEach((section, index) => {
      const surface = section.querySelector<HTMLElement>('.wrap');
      if (surface) {
        gsap.fromTo(surface,
          { y: 58, rotateX: 1.8, scale: 0.985, transformPerspective: 1500, transformOrigin: '50% 50%' },
          {
            y: -24, rotateX: -0.8, scale: 1, ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.1 }
          }
        );
      }
      gsap.fromTo(section,
        { '--scene-drift': '70px' },
        {
          '--scene-drift': '-90px', ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 1.25 }
        }
      );
      const heading = section.querySelector<HTMLElement>('.experience-heading, .review-section-heading, .review-compare-layout > div:first-child, .review-global-layout > div:first-child');
      if (heading) {
        gsap.fromTo(heading,
          { y: 34, rotateY: index % 2 === 0 ? -2.5 : 2.5, transformPerspective: 1200 },
          {
            y: -18, rotateY: 0, ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'center center', scrub: 1 }
          }
        );
      }
    });

    const heroStage = portal.querySelector<HTMLElement>('.review-casino-stage');
    if (heroStage) {
      gsap.to(heroStage, {
        yPercent: -13, rotateY: -3, scale: 0.94, ease: 'none',
        scrollTrigger: { trigger: '.review-hero', start: 'top top', end: 'bottom top', scrub: 1.15 }
      });
    }
    const heroCopy = portal.querySelector<HTMLElement>('.review-hero-copy');
    if (heroCopy) {
      gsap.to(heroCopy, {
        yPercent: 9, z: -24, opacity: 0.35, ease: 'none',
        scrollTrigger: { trigger: '.review-hero', start: 'top top', end: 'bottom top', scrub: 1.1 }
      });
    }

    const marquee = portal.querySelector<HTMLElement>('.review-marquee-track');
    if (marquee) {
      gsap.fromTo(marquee, { xPercent: 0 }, {
        xPercent: -7, ease: 'none',
        scrollTrigger: { trigger: '.review-marquee', start: 'top bottom', end: 'bottom top', scrub: 1 }
      });
    }

    const pointerGlow = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const x = String((event.clientX / window.innerWidth) * 100) + '%';
      const y = String((event.clientY / window.innerHeight) * 100) + '%';
      portal.style.setProperty('--scene-pointer-x', x);
      portal.style.setProperty('--scene-pointer-y', y);
    };
    if (finePointer) window.addEventListener('pointermove', pointerGlow, { passive: true });
  }
}


/* Cinematic homepage choreography: layered entrances, depth and gentle idle motion */
if (!reduceMotion && !saveData && document.querySelector('.review-hero')) {
  const compare = document.querySelector<HTMLElement>('.review-compare');

  const revealScene = (section: HTMLElement | null, selector: string, start = 'top 80%') => {
    if (!section) return;
    const items = gsap.utils.toArray<HTMLElement>(selector, section);
    if (!items.length) return;
    gsap.fromTo(items,
      { y: 46, z: -35, rotateX: 5, autoAlpha: 0, scale: 0.975, transformPerspective: 1300 },
      {
        y: 0, z: 0, rotateX: 0, autoAlpha: 1, scale: 1,
        duration: 1.05, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: section, start, once: true }
      }
    );
  };

  revealScene(compare, '.review-compare-layout > div:first-child');

  const reviewMarqueeIntro = document.querySelector<HTMLElement>('.review-marquee');
  if (reviewMarqueeIntro) {
    gsap.fromTo(reviewMarqueeIntro,
      { y: 28, autoAlpha: 0, scaleY: .82, transformOrigin: '50% 50%' },
      { y: 0, autoAlpha: 1, scaleY: 1, duration: .9, ease: 'power3.out',
        scrollTrigger: { trigger: reviewMarqueeIntro, start: 'top 92%', once: true } }
    );
  }

  const stageObjects = gsap.utils.toArray<HTMLElement>(
    '.casino-chip-stack, .casino-floating-suits span, .review-casino-chip, .review-casino-stamp'
  );
  stageObjects.forEach((item, index) => {
    gsap.to(item, {
      y: index % 2 ? -10 : 9,
      rotateZ: index % 2 ? 2 : -2,
      duration: 3.1 + (index % 4) * .45,
      repeat: -1, yoyo: true, ease: 'sine.inOut',
      delay: index * .11
    });
  });

  const casinoDice = document.querySelector<HTMLElement>('.casino-dice');
  if (casinoDice) {
    gsap.fromTo(casinoDice,
      { x: 72, y: -24, rotation: 24, scale: .62, autoAlpha: 0 },
      { x: 0, y: 0, rotation: -9, scale: 1, autoAlpha: 1, duration: 1.1,
        ease: 'power3.out', delay: .28, clearProps: 'x,y,scale',
        onComplete: () => gsap.to(casinoDice, { y: -8, rotation: -5, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' }) }
    );
  }

  const casinoSlotMachine = document.querySelector<HTMLElement>('.casino-slot-machine');
  if (casinoSlotMachine) {
    gsap.fromTo(casinoSlotMachine,
      { y: 65, rotationY: -28, rotationX: 18, scale: .7, autoAlpha: 0 },
      { y: 0, rotationY: 0, rotationX: 0, scale: 1, autoAlpha: 1,
        duration: 1.25, ease: 'power3.out', delay: .16, clearProps: 'y,rotationY,rotationX,scale',
        onComplete: () => gsap.to(casinoSlotMachine, { y: -7, duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut' }) }
    );
  }

  gsap.utils.toArray<HTMLElement>('.review-hero .casino-playing-card').forEach((card, index) => {
    gsap.to(card, {
      y: index === 1 ? -12 : 8,
      rotationZ: index === 1 ? 2 : (index === 0 ? -2 : 2.5),
      duration: 3.8 + index * .35, repeat: -1, yoyo: true,
      ease: 'sine.inOut', delay: 1.1 + index * .16
    });
  });


  }
  })();
}

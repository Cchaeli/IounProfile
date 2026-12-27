(function () {
  // Contact pop-up. If the browser can't show it, the link still goes to the contact section.
  var ways = document.getElementById('ways');
  if (ways && ways.showModal) {
    document.getElementById('open-ways').addEventListener('click', function (e) { e.preventDefault(); ways.showModal(); });
    ways.addEventListener('click', function (e) { if (e.target === ways) ways.close(); });
  }

  var root = document.documentElement;
  var show = function () { root.classList.remove('will-animate'); };
  if (!window.gsap || !window.ScrollTrigger) { show(); return; }
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  var mm = gsap.matchMedia();
  var MOTION = '(prefers-reduced-motion: no-preference)';
  var WIDE = '(min-width: 900px) and (min-height: 560px)';

  // The opening plays once, however often the window is resized.
  mm.add(MOTION, function () {
    if (window.scrollY > innerHeight * 0.5) { show(); return; }
    gsap.timeline({ defaults: { ease: 'power3.out' }, onStart: show })
      .from('.sheet', { yPercent: 70, rotation: 7, duration: 0.95 }, 0)
      .from('.back img', { scale: 1.25, rotation: -14, autoAlpha: 0, duration: 0.6 }, 0.55)
      .from('.person img', { yPercent: 14, scale: 1.12, autoAlpha: 0, duration: 0.65, ease: 'back.out(1.5)' }, 0.8)
      .from('.front img', { yPercent: 18, rotation: 9, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.6)' }, 1.05)
      .fromTo('h1 .ink', { clipPath: 'inset(-40% 100% -40% -10%)' }, { clipPath: 'inset(-40% -10% -40% -10%)', duration: 1.05, ease: 'power1.inOut', clearProps: 'clipPath' }, 0.95)
      .from('.label img, .label p', { xPercent: -60, rotation: -16, autoAlpha: 0, duration: 0.6, ease: 'back.out(1.4)' }, 1.25)
      .from('.fullname', { xPercent: -12, autoAlpha: 0, duration: 0.45 }, 1.6)
      .from('.intro-clip, .to-edu, .actions, .now', { autoAlpha: 0, y: 14, duration: 0.45, stagger: 0.08 }, 1.7);
  });

  // Desktop: scenes 1 and 3 hold still while the collage moves.
  mm.add(MOTION + ' and ' + WIDE, function () {
    gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: '+=90%', pin: true, scrub: 0.6 }, defaults: { ease: 'power1.in' } })
      .to('.front', { yPercent: 40, xPercent: 14, rotation: 10 }, 0)
      .to('.back', { xPercent: 9, rotation: 9, scale: 1.08 }, 0)
      .to('.person', { yPercent: -5, scale: 1.1 }, 0)
      .to('.label', { x: '-55vw', rotation: -34 }, 0.05)
      .to('.now', { y: '-20vh' }, 0.05)
      .to('.stage', { y: '-112vh', rotation: -5 }, 0.32);

    var drop = { y: '-125vh', ease: 'power2.out', duration: 1 };
    var piece = function (turn) { return Object.assign({}, drop, { rotation: '+=' + turn }); };
    gsap.timeline({ scrollTrigger: { trigger: '.ach', start: 'top top', end: '+=190%', pin: true, scrub: 0.6 } })
      .to('.asterisk', { rotation: 260, ease: 'none', duration: 5.2 }, 0)
      .from('.ielts', piece(-14), 0)
      .from('.sat', piece(12), 0.55)
      .from('.offer', piece(28), 1.2)
      .from('.n1', piece(-24), 1.9)
      .from('.n2', piece(18), 2.4)
      .from('.n3', piece(-20), 2.8)
      .from('.n5', piece(16), 3.2)
      .from('.n4', piece(26), 3.6)
      .from('.plane', { x: '-105vw', y: '16vh', rotation: 16, ease: 'power1.out', duration: 2.6 }, 2)
      .to({}, { duration: 0.6 });

    gsap.fromTo('.art-back', { yPercent: 5 }, { yPercent: -5, ease: 'none', scrollTrigger: { trigger: '.more', start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    gsap.from('.standing', { yPercent: 30, rotation: -5, ease: 'none', scrollTrigger: { trigger: '.contact', start: 'top 95%', end: 'top 35%', scrub: 0.6 } });
  });

  // Phones and tablets: no held scenes, each piece settles as it scrolls in.
  mm.add(MOTION + ' and (max-width: 899px), ' + MOTION + ' and (max-height: 559px)', function () {
    gsap.to('.front', { yPercent: 14, rotation: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.5 } });
    gsap.to('.asterisk', { rotation: 200, ease: 'none', scrollTrigger: { trigger: '.ach', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
    gsap.from('.plane', { x: '-95vw', y: 60, rotation: 14, ease: 'none', scrollTrigger: { trigger: '.n4', start: 'top 85%', end: 'top 35%', scrub: 0.5 } });
    gsap.utils.toArray('.score, .offer, .note').forEach(function (el, i) {
      gsap.from(el, { y: 90, rotation: i % 2 ? '+=9' : '-=9', autoAlpha: 0, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 100%', end: 'top 74%', scrub: 0.4 } });
    });
  });

  // Everywhere: short one-time reveals, so prices are never held back.
  mm.add(MOTION, function () {
    var reveal = function (target, trigger, vars) {
      gsap.from(target, Object.assign({ duration: 0.75, ease: 'back.out(1.25)', scrollTrigger: { trigger: trigger, start: 'top 85%', once: true } }, vars));
    };
    reveal('.edu .strip', '.edu', { xPercent: -40, autoAlpha: 0 });
    reveal('.slip-1', '.slips', { x: -140, rotation: '-=9', autoAlpha: 0 });
    reveal('.slip-2', '.slip-2', { x: 140, rotation: '+=9', autoAlpha: 0 });
    reveal('.photo-talk', '.art', { x: -80, rotation: '-=8', autoAlpha: 0 });
    reveal('.photo-camp', '.art', { x: 80, rotation: '+=9', autoAlpha: 0, delay: 0.12 });
    reveal('.photo-group', '.photo-group', { y: 70, rotation: '+=7', autoAlpha: 0 });
    reveal('.art-back img', '.art', { rotation: -12, scale: 0.85, autoAlpha: 0 });
    reveal('.art-me img', '.art', { yPercent: 14, autoAlpha: 0, delay: 0.2 });
    reveal('.more .strip', '.beyond', { xPercent: 30, autoAlpha: 0 });
    reveal('.list', '.beyond', { y: 90, rotation: '+=5', autoAlpha: 0 });
    reveal('.deco-c', '.edu', { x: 160, rotation: 24, autoAlpha: 0, delay: 0.2 });
    reveal('.deco-d', '.slip-2', { x: -160, rotation: -20, autoAlpha: 0, delay: 0.2 });
    reveal('.deco-a', '.line', { y: 80, rotation: 14, autoAlpha: 0, delay: 0.15 });
    reveal('.deco-b', '.reach', { scale: 0.5, rotation: -70, autoAlpha: 0 });
    reveal('.line', '.line', { y: 60, rotation: '-=6', autoAlpha: 0 });
    reveal('.pad', '.pad', { y: 110, rotation: '-=5', autoAlpha: 0 });
    reveal('.price', '.price', { y: 90, rotation: '+=7', autoAlpha: 0 });
    reveal('.shout', '.standing', { scale: 0.6, rotation: '-=14', autoAlpha: 0, delay: 0.25 });
    reveal('.ig', '.ig', { y: 60, rotation: '+=6', autoAlpha: 0 });
  });

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
})();

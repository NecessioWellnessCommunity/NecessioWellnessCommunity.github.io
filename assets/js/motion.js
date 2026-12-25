// The page is complete without this file. It adds three moments:
// the community arriving, the hands meeting, and a friend sitting down.
(function () {
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);

  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', function () {
    gsap.from('.crowd .person', {
      yPercent: 105,
      duration: 1.1,
      ease: 'power3.out',
      stagger: { each: 0.07, from: 'center' }
    });

    gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: '.promise', start: 'top 70%', end: 'center 50%', scrub: 0.6 }
    })
      .from('.hand-a', { x: -260, rotation: -14, svgOrigin: '540 200' }, 0)
      .from('.hand-b', { x: 260, rotation: 14, svgOrigin: '540 200' }, 0);

    gsap.from('.joins', {
      x: function () { return window.innerWidth * 0.4; },
      ease: 'none',
      scrollTrigger: { trigger: '.listen .scene', start: 'top 85%', end: 'center 55%', scrub: 0.6, invalidateOnRefresh: true }
    });
  });
})();

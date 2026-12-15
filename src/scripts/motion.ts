export const motion = matchMedia('(prefers-reduced-motion: no-preference)');

// Each element has at most one active gesture. A new tap can interrupt the last one.
const running = new Map<Element, Animation>();
const ease = 'cubic-bezier(.2,.82,.24,1)';

export function stop(element: Element) {
  running.get(element)?.cancel();
  running.delete(element);
}

export function play(
  element: Element | null,
  frames: Keyframe[],
  duration: number,
  delay = 0,
  easing = ease,
) {
  if (!element || !motion.matches) return;
  stop(element);
  const animation = element.animate(frames, { duration, delay, easing, fill: 'backwards' });
  running.set(element, animation);
  animation.onfinish = () => running.delete(element);
}

motion.addEventListener('change', () => {
  running.forEach((animation) => animation.cancel());
  running.clear();
});

// Measure the layout once on either side of the change. Only artwork scales.
// Text stays at its final typesetting and follows the moving covers.
export function moveCovers(list: HTMLElement, update: () => void) {
  if (!motion.matches) return update();
  const covers = [...list.querySelectorAll<HTMLElement>('.cover')];
  const fromHeight = list.getBoundingClientRect().height;
  const before = covers.map((cover) => cover.getBoundingClientRect());
  update();
  stop(list);
  covers.forEach(stop);
  const toHeight = list.getBoundingClientRect().height;
  const after = covers.map((cover) => cover.getBoundingClientRect());
  // Keep the next section in step with the last cover. A single column moves as one.
  const stagger = matchMedia('(max-width: 760px)').matches ? 0 : 32;
  const duration = 430;
  play(
    list,
    [{ height: fromHeight + 'px' }, { height: toHeight + 'px' }],
    duration + (covers.length - 1) * stagger,
  );
  covers.forEach((cover, index) => {
    const a = before[index],
      b = after[index];
    if (!b.width || Math.min(a.top, b.top) > innerHeight || Math.max(a.bottom, b.bottom) < 0) return;
    const x = a.left - b.left;
    const y = a.top - b.top;
    const delay = index * stagger;
    play(
      cover,
      [
        { transformOrigin: '0 0', transform: `translate(${x}px,${y}px) scale(${a.width / b.width})` },
        { transformOrigin: '0 0', transform: 'translate(0,0) scale(1)' },
      ],
      duration,
      delay,
    );
    cover
      .closest('.project')
      ?.querySelectorAll('.project-copy,.project-extras')
      .forEach((text) => {
        // A transform here would shrink the stretched link's hit area to its text.
        play(text, [{ opacity: 0 }, { opacity: 1 }], 245, 155 + delay);
      });
  });
}

function revealHome() {
  // A small buffer outside the viewport keeps a direction change at the edge
  // from interrupting an entrance. Only rearm after the item has fully left.
  const leaving = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) continue;
        leaving.unobserve(target);
        target.classList.add('is-away');
        target.classList.remove('is-placed');
        entering.observe(target);
      }
    },
    { rootMargin: '0px 0px 60px' },
  );
  const entering = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        const kind = target.getAttribute('data-reveal');
        // Let the frame arrive first, then reveal the illustration inside it.
        const threshold = kind === 'art' ? 0.28 : kind === 'rule' ? 0 : 0.08;
        if (!isIntersecting || intersectionRatio < threshold) {
          target.classList.add('is-away');
          continue;
        }
        entering.unobserve(target);
        if (kind === 'cover') {
          const list = target.closest('.projects-list');
          const navigating = 'activeViewTransition' in document && document.activeViewTransition;
          target.classList.toggle('is-placed', !!navigating || !!(list && running.has(list)));
        }
        target.classList.remove('is-away');
        leaving.observe(target);
      }
    },
    { rootMargin: '-64px 0px 0px', threshold: [0, 0.08, 0.28] },
  );

  const items = document.querySelectorAll('[data-reveal]');
  items.forEach((item) => entering.observe(item));
  motion.addEventListener(
    'change',
    () => {
      entering.disconnect();
      leaving.disconnect();
      items.forEach((item) => item.classList.remove('is-away', 'is-placed'));
    },
    { once: true },
  );
}

export function revealSections() {
  if (!('IntersectionObserver' in window)) return;
  if (document.body.classList.contains('home')) {
    const enable = () => {
      if (motion.matches) revealHome();
    };
    motion.addEventListener('change', enable);
    enable();
    return;
  }
  if (!motion.matches) return;
  const observer = new IntersectionObserver(
    (entries) => {
      let previous: Element | null = null;
      let delay = 0;
      for (const entry of entries) {
        const el = entry.target as HTMLElement;
        // Above-the-fold artwork starts in CSS, before the observer's first frame.
        // Only defer artwork below the fold until it scrolls into view.
        if (!entry.isIntersecting) {
          el.classList.remove('arrived');
          continue;
        }
        observer.unobserve(el);
        if (el.matches(':focus-within, :target') || entry.boundingClientRect.bottom < 0) continue;
        // The browser is already moving each project into place during navigation.
        if (
          el.matches('.project') &&
          (running.has(el.parentElement!) ||
            ('activeViewTransition' in document && document.activeViewTransition))
        ) {
          el.classList.remove('arrived');
          continue;
        }
        if (el.classList.contains('arrived')) continue;
        delay = el.parentElement === previous ? Math.min(160, delay + 75) : 0;
        previous = el.parentElement;
        el.style.setProperty('--delay', delay + 'ms');
        el.classList.add('arrived');
      }
    },
    { rootMargin: '0px 0px 24px' },
  );
  document
    .querySelectorAll(
      [
        '.arrived',
        '.contact',
        '.roles details',
        '.practice dl > div',
        '.case-capture',
        '.next-project',
      ].join(','),
    )
    .forEach((element) => observer.observe(element));
  motion.addEventListener('change', () => observer.disconnect(), { once: true });
}

export function celebrate(desk: HTMLElement) {
  if (!motion.matches) return;
  // Destinations are in the illustration's 550 × 440 coordinate space.
  const points = [
    [78, 63],
    [151, 28],
    [247, 40],
    [361, 5],
    [419, 65],
    [471, 113],
  ];
  desk.querySelectorAll('.confetti > g').forEach((particle, i) => {
    const [x, y] = points[i];
    const angle = x < 250 ? -28 : 28;
    play(
      particle,
      [
        { transform: 'translate(251px,154px) scale(.12)', opacity: 0 },
        { opacity: 1, offset: 0.14 },
        { transform: `translate(${x}px,${y}px) rotate(${angle}deg) scale(1)`, opacity: 1, offset: 0.68 },
        {
          transform: `translate(${x + angle * 0.42}px,${y + 21}px) rotate(${angle * 1.4}deg) scale(.45)`,
          opacity: 0,
        },
      ],
      700 + (i % 3) * 65,
      (i % 2) * 50,
      'ease-out',
    );
  });
}

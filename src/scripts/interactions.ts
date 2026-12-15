import { motion, play, moveCovers, revealSections, celebrate } from './motion';

const desk = document.querySelector<HTMLElement>('[data-desk]');
const computer = desk?.querySelector('button');
if (desk && computer) {
  computer.disabled = false;
  const label = desk.querySelector('.desk-label span');
  const hint = () => (window.matchMedia('(pointer: coarse)').matches ? 'tap me!' : 'click me!');
  if (label) label.textContent = hint();
  computer.addEventListener('click', () => {
    const happy = computer.getAttribute('aria-pressed') !== 'true';
    computer.setAttribute('aria-pressed', String(happy));
    if (label) label.textContent = happy ? 'hi there!' : hint();
    if (happy) celebrate(desk);
    play(
      desk.querySelector('.monitor'),
      [
        { transform: 'translateY(0)' },
        { transform: 'translateY(-13px) rotate(-3deg)', offset: 0.34 },
        { transform: 'translateY(1px) rotate(1deg)', offset: 0.8 },
        { transform: 'translateY(0)' },
      ],
      450,
      0,
      'ease-out',
    );
  });
  const reset = () => {
    desk.style.removeProperty('--x');
    desk.style.removeProperty('--y');
  };
  computer.addEventListener('pointermove', (event) => {
    if (!motion.matches || event.pointerType === 'touch') return;
    const box = computer.getBoundingClientRect();
    desk.style.setProperty('--x', `${((event.clientX - box.left) / box.width - 0.46) * 16}px`);
    desk.style.setProperty('--y', `${((event.clientY - box.top) / box.height - 0.35) * 12}px`);
  });
  computer.addEventListener('pointerleave', reset);
  motion.addEventListener('change', reset);
}

const layouts = document.querySelector<HTMLElement>('.views');
const projects = document.querySelector<HTMLElement>('.projects-list');
if (layouts && projects) {
  const controls = layouts.querySelectorAll<HTMLButtonElement>('button[data-view]');
  const showProjects = (view: string) => {
    projects.dataset.layout = view;
    controls.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
  };
  // The two collections share a layout for this tab, even on back navigation.
  const key = 'portfolio:work-layout';
  const restore = () => {
    try {
      showProjects(sessionStorage.getItem(key) === 'list' ? 'list' : 'grid');
    } catch {
      /* Browsing with storage blocked is fine. */
    }
  };
  restore();
  window.addEventListener('pageshow', restore);
  layouts.hidden = false;
  controls.forEach((button) =>
    button.addEventListener('click', () => {
      const view = button.dataset.view === 'list' ? 'list' : 'grid';
      if (view === projects.dataset.layout) return;
      moveCovers(projects, () => showProjects(view));
      try {
        sessionStorage.setItem(key, view);
      } catch {
        /* Optional preference. */
      }
    }),
  );
}

const copy = document.querySelector<HTMLButtonElement>('button[data-copy]');
const feedback = document.querySelector<HTMLElement>('.copy-feedback');
const address = copy?.dataset.copy;
if (copy && address && feedback && navigator.clipboard?.writeText) {
  copy.hidden = false;
  let timer: number;
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(address);
      copy.classList.add('copied');
      feedback.textContent = 'Email copied!';
    } catch {
      copy.classList.remove('copied');
      feedback.textContent = 'Select the email address to copy it.';
    }
    timer = window.setTimeout(() => {
      copy.classList.remove('copied');
      feedback.textContent = '';
    }, 2600);
  });
}

revealSections();

// All the scroll and text animations live here.
//
// How to use them in a page (no coding needed):
//   data-split     on a heading   -> its lines slide up one after another
//   data-reveal    on anything    -> fades and floats up when scrolled into view
//   data-parallax  on a .media    -> the picture inside moves gently while you scroll

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function start() {
  // The rolling word is a tiny text swap, so it runs even when the phone asks for less motion,
  // and it starts first so nothing else on the page can stop it.
  try {
    initRoll();
  } catch (e) {}
  if (reduceMotion) return;

  // 1. Text: lines slide up from behind a mask
  document.querySelectorAll('[data-split]').forEach((el) => {
    const split = SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      linesClass: 'split-line',
    });
    gsap.set(el, { visibility: 'visible' });
    gsap.from(split.lines, {
      yPercent: 110,
      duration: 1.1,
      ease: 'power4.out',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 92%', once: true },
    });
  });

  // 2. Everything else fades up when it enters the screen
  const reveals = gsap.utils.toArray('[data-reveal]');
  gsap.set(reveals, { y: 36 });
  ScrollTrigger.batch(reveals, {
    start: 'top 94%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.12,
        overwrite: true,
      }),
  });

  // 3. Pictures settle in while you scroll past them
  document.querySelectorAll('[data-parallax]').forEach((box) => {
    const img = box.querySelector('img');
    if (!img) return;
    gsap.fromTo(
      img,
      { scale: 1.14 },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom 30%', scrub: true },
      },
    );
  });


  // Pictures change the page height as they load, so measure again
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

// "Designing ___": the word is swapped by sliding the old one up and out of the
// window while the next one slides up into its place.
//   hold   = how long each word stays still (seconds)
//   speed  = how long the slide takes (seconds)
function initRoll({ hold = 0.55, speed = 0.25 } = {}) {
  const roll = document.querySelector('[data-roll]');
  if (!roll) return;
  const words = gsap.utils.toArray('.word', roll);
  if (words.length < 2) return;

  gsap.set(words, { yPercent: 115, visibility: 'visible' });
  gsap.set(words[0], { yPercent: 0 });

  let current = 0;
  const swap = () => {
    const out = words[current];
    current = (current + 1) % words.length;
    const next = words[current];
    gsap
      .timeline({ onComplete: () => gsap.delayedCall(hold, swap) })
      .to(out, { yPercent: -115, duration: speed, ease: 'power3.inOut' }, 0)
      .fromTo(next, { yPercent: 115 }, { yPercent: 0, duration: speed, ease: 'power3.inOut' }, 0.06);
  };
  gsap.delayedCall(hold, swap);
}

// Wait for the font so lines break in the right places
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(start);
} else {
  start();
}

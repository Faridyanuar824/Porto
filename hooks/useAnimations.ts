"use client";

import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────
   useScrollReveal
   Adds 'visible' class when element enters viewport
───────────────────────────────────────── */
export function useScrollReveal(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px", ...options }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}

/* ─────────────────────────────────────────
   useTyped
   Cycles through phrases with typing effect
───────────────────────────────────────── */
export function useTyped(phrases: string[]) {
  const [text, setText] = useState("");

  useEffect(() => {
    let pi = 0;
    let ci = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    function tick() {
      const current = phrases[pi];
      if (!deleting) {
        setText(current.slice(0, ci + 1));
        ci++;
        if (ci === current.length) {
          deleting = true;
          timer = setTimeout(tick, 1800);
          return;
        }
      } else {
        setText(current.slice(0, ci - 1));
        ci--;
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % phrases.length;
        }
      }
      timer = setTimeout(tick, deleting ? 55 : 90);
    }

    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return text;
}

/* ─────────────────────────────────────────
   useCounter
   Animates a number from 0 to target
───────────────────────────────────────── */
export function useCounter(target: number, decimals = 2) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let current = 0;
          const step = target / 60;
          const interval = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(interval);
            }
            setValue(parseFloat(current.toFixed(decimals)));
          }, 25);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, decimals]);

  return { value, ref };
}

/* ─────────────────────────────────────────
   useProgressBars
   Animates width of progress bars on reveal
───────────────────────────────────────── */
export function useProgressReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, active };
}

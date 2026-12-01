"use client";

import { useEffect, useRef, useState } from "react";

type FlameEngine = typeof import("@/lib/ascii-flame");

const FRAME_MS = 1000 / 32;

export default function AsciiFlame() {
  const [active, setActive] = useState(false);
  const [engine, setEngine] = useState<FlameEngine>();
  const ignited = useRef(false);
  const loadingEngine = useRef(false);
  const mouse = useRef(false);
  const output = useRef<HTMLPreElement>(null);
  const gauge = useRef<HTMLSpanElement>(null);
  const wake = useRef<(() => void) | null>(null);

  function ignite(value: boolean) {
    ignited.current = value;
    setActive(value);
    if (value && !engine && !loadingEngine.current) {
      loadingEngine.current = true;
      void import("@/lib/ascii-flame").then(setEngine, () => {
        loadingEngine.current = false;
        ignited.current = false;
        setActive(false);
      });
    }
    wake.current?.();
  }

  useEffect(() => {
    const display = output.current;
    const measure = gauge.current;
    if (!display || !measure || !engine) return;

    const { createFlame, stepFlame, renderFlame } = engine;
    const text = display.appendChild(document.createTextNode(""));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flame: ReturnType<typeof createFlame> | undefined;
    let inView = false;
    let animation = 0;
    let previousFrame = -FRAME_MS;

    function stopAnimation() {
      cancelAnimationFrame(animation);
      animation = 0;
    }

    function tick(now: number) {
      animation = 0;
      if (!flame || !inView) return;
      if (now - previousFrame < FRAME_MS) {
        animation = requestAnimationFrame(tick);
        return;
      }

      previousFrame = now;
      stepFlame(flame, ignited.current, now);
      text.data = renderFlame(flame);
      if (ignited.current || text.length) animation = requestAnimationFrame(tick);
    }

    function draw() {
      if (!flame || !inView) return;
      if (!motion.matches) {
        if (!animation && (ignited.current || text.length)) {
          animation = requestAnimationFrame(tick);
        }
        return;
      }

      stopAnimation();
      flame.heat.fill(0);
      if (ignited.current) {
        for (let i = 0; i < flame.rows + 20; i++) {
          stepFlame(flame, true, i * FRAME_MS);
        }
      }
      text.data = ignited.current ? renderFlame(flame) : "";
    }

    function resize() {
      if (!display || !measure) return;
      const characterWidth = measure.getBoundingClientRect().width / 10;
      if (!characterWidth) return;
      const lineHeight = parseFloat(getComputedStyle(display).lineHeight);
      const columns = Math.max(1, Math.floor(display.clientWidth / characterWidth));
      const rows = Math.max(1, Math.floor(display.clientHeight / lineHeight));

      if (flame?.columns === columns && flame.rows === rows) return;
      flame = createFlame(columns, rows);
      text.data = "";
      if (ignited.current) draw();
    }

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(display);
    sizeObserver.observe(measure);
    const visibilityObserver = new IntersectionObserver((entries) => {
      inView = entries[entries.length - 1].isIntersecting;
      if (inView) draw();
      else stopAnimation();
    });
    visibilityObserver.observe(display);
    motion.addEventListener("change", draw);
    wake.current = draw;
    resize();

    return () => {
      wake.current = null;
      stopAnimation();
      sizeObserver.disconnect();
      visibilityObserver.disconnect();
      visibilityObserver.takeRecords();
      motion.removeEventListener("change", draw);
      text.remove();
    };
  }, [engine]);

  return (
    <div className="flame-pane">
      <span ref={gauge} className="flame-gauge" aria-hidden="true">0000000000</span>
      <pre ref={output} className="flame-output" aria-hidden="true" />
      <button
        type="button"
        className="flame-trigger"
        aria-label="ASCII flame"
        aria-pressed={active}
        title="Hold to ignite"
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          mouse.current = event.pointerType === "mouse";
          if (mouse.current) {
            event.currentTarget.setPointerCapture(event.pointerId);
            ignite(true);
          }
        }}
        onLostPointerCapture={(event) => {
          if (event.pointerType === "mouse") ignite(false);
        }}
        onClick={(event) => {
          if (event.detail === 0 || !mouse.current) ignite(!ignited.current);
        }}
      >
        <span className="flame-hint" aria-hidden="true">{active ? "[*]" : "[ ]"}</span>
      </button>
    </div>
  );
}

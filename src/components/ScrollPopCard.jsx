'use client';

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const easeSanctuary = [0.16, 1, 0.3, 1];
const PEACEFUL_CARD_SURFACE = "rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#FAF8F1] via-[#F6F4EA] to-[#EFF2E6] text-[#283618] shadow-[0_18px_46px_-12px_rgba(14,60,44,0.11)] hover:shadow-[0_26px_62px_-10px_rgba(221,161,94,0.34),0_20px_48px_-12px_rgba(14,60,44,0.18)] transition-shadow duration-500 overflow-hidden";
const PEACEFUL_CARD_DARK_SECTION_SURFACE = "rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#FAF8F1] via-[#F6F4EA] to-[#EFF2E6] text-[#283618] shadow-[0_18px_46px_-12px_rgba(7,26,18,0.28)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.42),0_20px_48px_-10px_rgba(7,26,18,0.35)] transition-shadow duration-500 overflow-hidden";
const EVERGREEN_CARD_SURFACE = "rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#0E3C2C] to-[#183825] text-[#FEFAE0] shadow-[0_18px_46px_-12px_rgba(7,26,18,0.32)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.38),0_20px_48px_-10px_rgba(7,26,18,0.42)] transition-shadow duration-500 overflow-hidden";

const pendingCheckers = new Set();
let sharedObserver = null;
let sharedRaf = null;
const observedCallbacks = new WeakMap();

const runPendingChecks = () => {
  sharedRaf = null;
  pendingCheckers.forEach((fn) => fn());
};

const handleGlobalScroll = () => {
  if (sharedRaf !== null || pendingCheckers.size === 0) return;
  sharedRaf = window.requestAnimationFrame(runPendingChecks);
};

const getSharedObserver = () => {
  if (sharedObserver || typeof IntersectionObserver === "undefined") return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          const cb = observedCallbacks.get(entry.target);
          if (cb) cb();
        }
      }
    },
    { threshold: 0.02 }
  );
  return sharedObserver;
};

const registerCardReveal = (el, onReveal) => {
  const check = () => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      onReveal();
      cleanup();
    }
  };

  const cleanup = () => {
    pendingCheckers.delete(check);
    if (pendingCheckers.size === 0) {
      window.removeEventListener("scroll", handleGlobalScroll);
      window.removeEventListener("resize", handleGlobalScroll);
      if (sharedRaf !== null) {
        window.cancelAnimationFrame(sharedRaf);
        sharedRaf = null;
      }
    }
    const obs = getSharedObserver();
    if (obs) obs.unobserve(el);
    observedCallbacks.delete(el);
  };

  observedCallbacks.set(el, () => {
    onReveal();
    cleanup();
  });

  if (pendingCheckers.size === 0) {
    window.addEventListener("scroll", handleGlobalScroll, { passive: true });
    window.addEventListener("resize", handleGlobalScroll, { passive: true });
  }
  pendingCheckers.add(check);

  const obs = getSharedObserver();
  if (obs) obs.observe(el);

  check();
  return cleanup;
};

const ScrollPopCard = ({
  children,
  id,
  wrapperClassName = "",
  className = "",
  staggerIndex = 0,
  verticalStack = false,
  darkSection = false
}) => {
  const wrapperRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const staggerDelay = verticalStack ? 0 : Math.min(staggerIndex, 3) * 0.065;

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || revealed) return;
    return registerCardReveal(el, () => setRevealed(true));
  }, [revealed]);

  return (
    <div ref={wrapperRef} id={id} className={`relative ${verticalStack ? "" : "h-full"} ${wrapperClassName}`}>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.88 }}
        animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
        transition={{ duration: 0.72, delay: staggerDelay, ease: easeSanctuary }}
        className={`pointer-events-none absolute -inset-4 rounded-[2rem] ${
          darkSection
            ? "bg-[radial-gradient(ellipse_at_center,rgba(221,161,94,0.26)_0%,rgba(254,250,224,0.09)_48%,transparent_76%)]"
            : "bg-[radial-gradient(ellipse_at_center,rgba(221,161,94,0.22)_0%,rgba(96,108,56,0.09)_48%,transparent_76%)]"
        }`}
      />
      <motion.article
        initial={{ opacity: 0.15, y: 36, scale: 0.92 }}
        animate={revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.15, y: 36, scale: 0.92 }}
        transition={{ duration: 0.7, delay: staggerDelay, ease: easeSanctuary }}
        className={`group relative ${verticalStack ? "" : "h-full"} origin-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[radial-gradient(circle_at_50%_0%,rgba(221,161,94,0.24),rgba(254,250,224,0.1)_55%,transparent_82%)] shadow-[inset_0_0_32px_rgba(221,161,94,0.2)]"
        />
        {children}
      </motion.article>
    </div>
  );
};

export {
  EVERGREEN_CARD_SURFACE,
  PEACEFUL_CARD_DARK_SECTION_SURFACE,
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
};

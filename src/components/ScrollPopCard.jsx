'use client';

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
const easeSanctuary = [0.16, 1, 0.3, 1];
const PEACEFUL_CARD_SURFACE = "rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#FAF8F1] via-[#F6F4EA] to-[#EFF2E6] text-[#283618] shadow-[0_18px_46px_-12px_rgba(14,60,44,0.11)] hover:shadow-[0_26px_62px_-10px_rgba(221,161,94,0.34),0_20px_48px_-12px_rgba(14,60,44,0.18)] transition-shadow duration-500 overflow-hidden";
const PEACEFUL_CARD_DARK_SECTION_SURFACE = "rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#FAF8F1] via-[#F6F4EA] to-[#EFF2E6] text-[#283618] shadow-[0_18px_46px_-12px_rgba(7,26,18,0.28)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.42),0_20px_48px_-10px_rgba(7,26,18,0.35)] transition-shadow duration-500 overflow-hidden";
const EVERGREEN_CARD_SURFACE = "rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#0E3C2C] to-[#183825] text-[#FEFAE0] shadow-[0_18px_46px_-12px_rgba(7,26,18,0.32)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.38),0_20px_48px_-10px_rgba(7,26,18,0.42)] transition-shadow duration-500 overflow-hidden";
const ScrollPopCard = ({
  children,
  id,
  wrapperClassName = "",
  className = "",
  staggerIndex = 0,
  verticalStack = false,
  darkSection = false
}) => {
  const cardRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 96%", "start 62%"]
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 210,
    damping: 28,
    mass: 0.32,
    restDelta: 1e-3
  });
  const startLag = verticalStack ? 0 : Math.min(staggerIndex, 3) * 0.065;
  const scale = useTransform(smoothProgress, [startLag, 1], [0.89, 1]);
  const y = useTransform(smoothProgress, [startLag, 1], [40, 0]);
  const opacity = useTransform(
    smoothProgress,
    [startLag, Math.min(startLag + 0.45, 0.92), 1],
    [0.22, 0.88, 1]
  );
  const haloOpacity = useTransform(smoothProgress, [startLag, 0.78, 1], [0, 0.75, 1]);
  const haloScale = useTransform(smoothProgress, [startLag, 1], [0.88, 1]);
  return <div id={id} ref={cardRef} className={`relative ${verticalStack ? "" : "h-full"} ${wrapperClassName}`}>
      <motion.div
    aria-hidden="true"
    style={{ opacity: haloOpacity, scale: haloScale }}
    className={`pointer-events-none absolute -inset-4 rounded-[2rem] will-change-transform ${darkSection ? "bg-[radial-gradient(ellipse_at_center,rgba(221,161,94,0.26)_0%,rgba(254,250,224,0.09)_48%,transparent_76%)]" : "bg-[radial-gradient(ellipse_at_center,rgba(221,161,94,0.22)_0%,rgba(96,108,56,0.09)_48%,transparent_76%)]"}`}
  />
      <motion.article
    style={{ scale, y, opacity }}
    className={`group relative ${verticalStack ? "" : "h-full"} will-change-transform origin-center ${className}`}
  >
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 z-20 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[radial-gradient(circle_at_50%_0%,rgba(221,161,94,0.24),rgba(254,250,224,0.1)_55%,transparent_82%)] shadow-[inset_0_0_32px_rgba(221,161,94,0.2)]"
  />
        {children}
      </motion.article>
    </div>;
};
export {
  EVERGREEN_CARD_SURFACE,
  PEACEFUL_CARD_DARK_SECTION_SURFACE,
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
};

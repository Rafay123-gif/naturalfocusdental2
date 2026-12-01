'use client';

import { motion } from "motion/react";
const drawTransition = {
  duration: 1.1,
  ease: [0.16, 1, 0.3, 1]
};
const OralSystemicEmblem = ({
  className = "",
  light = false
}) => {
  const outerStroke = light ? "#DDA15E" : "#606C38";
  const innerStroke = light ? "#FEFAE0" : "#0E3C2C";
  const waveStroke = light ? "#FEFAE0" : "#283618";
  const copperDot = "#BC6C25";
  return <svg viewBox="0 0 180 72" fill="none" aria-hidden="true" className={className}>
      <motion.circle
    cx="36"
    cy="36"
    r="24"
    stroke={outerStroke}
    strokeWidth="1"
    initial={{ pathLength: 0, opacity: 0.4 }}
    whileInView={{ pathLength: 1, opacity: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={drawTransition}
  />
      <motion.circle
    cx="90"
    cy="36"
    r="24"
    stroke={innerStroke}
    strokeWidth="1.2"
    initial={{ pathLength: 0, opacity: 0.4 }}
    whileInView={{ pathLength: 1, opacity: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ ...drawTransition, delay: 0.12 }}
  />
      <motion.circle
    cx="144"
    cy="36"
    r="24"
    stroke={outerStroke}
    strokeWidth="1"
    initial={{ pathLength: 0, opacity: 0.4 }}
    whileInView={{ pathLength: 1, opacity: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ ...drawTransition, delay: 0.24 }}
  />
      <motion.path
    d="M12 36C40 16 64 56 90 36C116 16 140 56 168 36"
    stroke={waveStroke}
    strokeOpacity="0.55"
    strokeWidth="1"
    strokeLinecap="round"
    initial={{ pathLength: 0 }}
    whileInView={{ pathLength: 1 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ ...drawTransition, delay: 0.3 }}
  />
      <circle cx="36" cy="36" r="2.2" fill={outerStroke} />
      <circle cx="90" cy="36" r="2.6" fill={copperDot} />
      <circle cx="144" cy="36" r="2.2" fill={outerStroke} />
    </svg>;
};
const StepGraphic = ({
  stepNumber,
  light = false
}) => {
  const accent = light ? "#DDA15E" : "#0E3C2C";
  const soft = light ? "#FEFAE0" : "#606C38";
  const ring = light ? "#FEFAE0" : "#DDA15E";
  const ink = light ? "#FEFAE0" : "#283618";
  const copper = "#BC6C25";
  if (stepNumber === "01") {
    return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-12 w-12">
        <motion.circle
      cx="32"
      cy="32"
      r="26"
      stroke={ring}
      strokeWidth="1.2"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={drawTransition}
    />
        <motion.circle
      cx="32"
      cy="32"
      r="17"
      stroke={accent}
      strokeWidth="1.2"
      strokeDasharray="3 3"
      initial={{ rotate: -30, opacity: 0 }}
      whileInView={{ rotate: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={drawTransition}
    />
        <motion.path
      d="M20 32C24 24 40 40 44 32"
      stroke={ink}
      strokeWidth="1.2"
      strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ ...drawTransition, delay: 0.15 }}
    />
        <circle cx="32" cy="32" r="2.6" fill={copper} />
      </svg>;
  }
  if (stepNumber === "02") {
    return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-12 w-12">
        <motion.polygon
      points="32,8 52,20 52,44 32,56 12,44 12,20"
      stroke={accent}
      strokeWidth="1.2"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={drawTransition}
    />
        <motion.polygon
      points="32,17 44,24 44,40 32,47 20,40 20,24"
      stroke={soft}
      strokeWidth="1.1"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ ...drawTransition, delay: 0.15 }}
    />
        <motion.line
      x1="32"
      y1="8"
      x2="32"
      y2="56"
      stroke={ink}
      strokeOpacity={light ? "0.45" : "0.35"}
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ ...drawTransition, delay: 0.25 }}
    />
        <circle cx="32" cy="32" r="2.2" fill={copper} />
      </svg>;
  }
  if (stepNumber === "04") {
    return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-12 w-12">
        <motion.circle
      cx="32"
      cy="32"
      r="24"
      stroke={accent}
      strokeWidth="1.2"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={drawTransition}
    />
        <motion.circle
      cx="32"
      cy="32"
      r="13"
      stroke={ring}
      strokeWidth="1.2"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ ...drawTransition, delay: 0.12 }}
    />
        <motion.path
      d="M14 32H50"
      stroke={ink}
      strokeOpacity="0.45"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ ...drawTransition, delay: 0.2 }}
    />
        <circle cx="32" cy="32" r="2.6" fill={copper} />
      </svg>;
  }
  return <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="h-12 w-12">
      <motion.path
    d="M10 38C18 22 28 22 32 32C36 42 46 42 54 26"
    stroke={accent}
    strokeWidth="1.3"
    strokeLinecap="round"
    initial={{ pathLength: 0 }}
    whileInView={{ pathLength: 1 }}
    viewport={{ once: true }}
    transition={drawTransition}
  />
      <motion.path
    d="M10 28C18 44 28 44 32 32C36 20 46 20 54 36"
    stroke={ring}
    strokeWidth="1.2"
    strokeLinecap="round"
    initial={{ pathLength: 0 }}
    whileInView={{ pathLength: 1 }}
    viewport={{ once: true }}
    transition={{ ...drawTransition, delay: 0.15 }}
  />
      <circle cx="32" cy="32" r="2.6" fill={copper} />
    </svg>;
};
const BotanicalBalanceMark = ({
  className = "",
  light = false
}) => {
  const primary = light ? "#DDA15E" : "#606C38";
  const secondary = light ? "#FEFAE0" : "#BC6C25";
  return <svg viewBox="0 0 120 36" fill="none" aria-hidden="true" className={className}>
      <motion.path
    d="M8 18H112"
    stroke={primary}
    strokeOpacity="0.5"
    strokeWidth="1"
    initial={{ pathLength: 0 }}
    whileInView={{ pathLength: 1 }}
    viewport={{ once: true }}
    transition={drawTransition}
  />
      <motion.path
    d="M60 6C65 11 65 25 60 30C55 25 55 11 60 6Z"
    stroke={primary}
    strokeWidth="1.2"
    initial={{ pathLength: 0 }}
    whileInView={{ pathLength: 1 }}
    viewport={{ once: true }}
    transition={{ ...drawTransition, delay: 0.1 }}
  />
      <motion.path
    d="M46 11C51 14 52 22 48 25C43 22 42 14 46 11Z"
    stroke={secondary}
    strokeWidth="1.1"
    initial={{ pathLength: 0 }}
    whileInView={{ pathLength: 1 }}
    viewport={{ once: true }}
    transition={{ ...drawTransition, delay: 0.2 }}
  />
      <motion.path
    d="M74 11C69 14 68 22 72 25C77 22 78 14 74 11Z"
    stroke={secondary}
    strokeWidth="1.1"
    initial={{ pathLength: 0 }}
    whileInView={{ pathLength: 1 }}
    viewport={{ once: true }}
    transition={{ ...drawTransition, delay: 0.2 }}
  />
    </svg>;
};
export {
  BotanicalBalanceMark,
  OralSystemicEmblem,
  StepGraphic
};

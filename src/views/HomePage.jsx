'use client';

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { FiveBadgeStrip, SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem, StepGraphic } from "../components/BiologicGraphics";
const biologicDentistryBg = "/assets/images/biologic_dentistry_bg_1795452328105.jpg";
const airwaySleepBg = "/assets/images/airway_sleep_bg_1795452541885.jpg";
const estheticsSanctuaryBg = "/assets/images/esthetics_sanctuary_bg_1795452836688.jpg";
const wellnessBotanicalBg = "/assets/images/wellness_botanical_bg_1795452542725.jpg";
import { BLOG_POSTS } from "../data/blogPosts";
import {
  PEACEFUL_CARD_DARK_SECTION_SURFACE,
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
} from "../components/ScrollPopCard";
const HomePage = () => {
  const [cardsPerView, setCardsPerView] = useState(3);
  const [isDesktopSticky, setIsDesktopSticky] = useState(false);
  const [stickyTops, setStickyTops] = useState([76, 76, 76, 76]);
  const [slideStart, setSlideStart] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [hasSlid, setHasSlid] = useState(false);
  const videoShowcaseRef = useRef(null);
  const videoRef = useRef(null);
  const pillar1Ref = useRef(null);
  const pillar2Ref = useRef(null);
  const pillar3Ref = useRef(null);
  const pillar4Ref = useRef(null);
  const { scrollYProgress: videoEnter } = useScroll({
    target: videoShowcaseRef,
    offset: ["start 94%", "center 60%"]
  });
  const videoScale = useTransform(videoEnter, [0, 1], [0.9, 1]);
  const videoY = useTransform(videoEnter, [0, 1], [24, 0]);
  const videoOpacity = useTransform(videoEnter, [0, 0.35, 1], [0.7, 0.94, 1]);
  const videoGlowOpacity = useTransform(videoEnter, [0, 0.7, 1], [0.1, 0.75, 0.95]);
  const videoGlowScale = useTransform(videoEnter, [0, 1], [0.92, 1.02]);
  useEffect(() => {
    const computeStickyTops = () => {
      const vh = window.innerHeight;
      const refs = [pillar1Ref, pillar2Ref, pillar3Ref, pillar4Ref];
      const nextTops = refs.map((r) => {
        const el = r.current;
        if (!el) return 76;
        return Math.min(76, vh - el.offsetHeight);
      });
      setStickyTops(
        (prev) => prev.every((v, idx) => Math.abs(v - nextTops[idx]) < 1) ? prev : nextTops
      );
    };
    const updatePerView = () => {
      setIsDesktopSticky(window.innerWidth >= 768);
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
      computeStickyTops();
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    const ro = new ResizeObserver(computeStickyTops);
    [pillar1Ref, pillar2Ref, pillar3Ref, pillar4Ref].forEach((r) => {
      if (r.current) ro.observe(r.current);
    });
    return () => {
      window.removeEventListener("resize", updatePerView);
      ro.disconnect();
    };
  }, []);
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (vid.paused) {
            vid.play().catch(() => {});
          }
        } else if (!vid.paused) {
          vid.pause();
        }
      },
      { threshold: 0.02 }
    );
    io.observe(vid);
    return () => io.disconnect();
  }, []);
  const totalPosts = BLOG_POSTS.length;
  const maxStart = Math.max(0, totalPosts - cardsPerView);
  useEffect(() => {
    setSlideStart((prev) => Math.min(prev, maxStart));
  }, [maxStart]);
  const handlePrevPosts = () => {
    setHasSlid(true);
    setSlideDir(-1);
    setSlideStart((prev) => {
      if (prev === 0) return maxStart;
      return Math.max(0, prev - cardsPerView);
    });
  };
  const handleNextPosts = () => {
    setHasSlid(true);
    setSlideDir(1);
    setSlideStart((prev) => {
      if (prev >= maxStart) return 0;
      return Math.min(maxStart, prev + cardsPerView);
    });
  };
  const visibleFavoritePosts = BLOG_POSTS.slice(slideStart, slideStart + cardsPerView);
  const rangeStart = slideStart + 1;
  const rangeEnd = Math.min(slideStart + cardsPerView, totalPosts);
  const rangeLabel = cardsPerView === 1 ? `${rangeStart} / ${totalPosts}` : `${rangeStart}\u2013${rangeEnd} / ${totalPosts}`;
  return <div>
      {
    /* 1. Hero section */
  }
      <SamaHero
    kicker="INTEGRATED DENTAL • AIRWAY • FACE • WELLNESS"
    title="More Than Dentistry, Care For The Whole You."
    body="Your smile, breathing, sleep, facial function, skin, and overall wellness are connected. We bring them together through one thoughtful, personalized approach."
    backgroundImage="https://i.pinimg.com/1200x/c9/7b/e6/c97be6f3fe35282dc830d4aeb97fe3ab.jpg"
    imageFit="full-left"
  >
        <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
          Book My Visit
        </AppLink>
        <AppLink
    to="/new-patient-journey"
    className="btn-sama-pulse"
  >
          Where Should I Start?
        </AppLink>
      </SamaHero>

      {
    /* 2. Overlapping Curtain: Care Begins With Listening */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-20 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <motion.div
    initial={{ opacity: 0, y: 26, scale: 0.96 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.82, ease: easeSanctuary }}
    className="mx-auto max-w-[780px] px-6 md:px-10 text-center space-y-5"
  >
          <OralSystemicEmblem className="mx-auto h-11 w-32" />
          <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(2.1rem, 3.2vw, 3.1rem)" }}
  >
            Care Begins With Listening
          </h2>
          <div className="mx-auto flex items-center justify-center gap-1.5">
            <span className="h-[2px] w-12 bg-[#606C38]" />
            <span className="h-[2px] w-3 bg-[#BC6C25]" />
          </div>
          <p className="text-sm md:text-base leading-[1.85] text-[#424E2D]">
            Rather than focusing only on one symptom, we consider what may be contributing to it and what matters most to you. From there, we recommend care that is appropriate, personalized, and never one-size-fits-all.
          </p>
        </motion.div>
      </section>

      {
    /* 3. Welcome to Natural Focus + Wide Video Showcase (Warm Ivory Canvas) */
  }
      <section className="overflow-x-clip bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 space-y-12">
          <motion.div
    initial={{ opacity: 0, y: 24, scale: 0.97 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.78, ease: easeSanctuary }}
    className="mx-auto max-w-[780px] text-center space-y-4"
  >
            <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
              Welcome to Natural Focus
            </p>
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(2.1rem, 3.2vw, 3.1rem)" }}
  >
              A different kind of care, designed around the whole you.
            </h2>
            <p className="text-sm md:text-base leading-[1.85] text-[#424E2D]">
              Natural Focus brings dental, airway, esthetics, and wellness care together in one thoughtful, connected experience.
            </p>
            <div className="pt-3">
              <AppLink
    to="/services"
    className="btn-sama-pulse"
  >
                EXPLORE NATURAL FOCUS
              </AppLink>
            </div>
          </motion.div>

          <div ref={videoShowcaseRef} className="relative w-full">
            <motion.div
    aria-hidden="true"
    style={{ opacity: videoGlowOpacity, scale: videoGlowScale }}
    className="pointer-events-none absolute -inset-6 md:-inset-8 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(221,161,94,0.24)_0%,rgba(96,108,56,0.1)_48%,transparent_76%)]"
  />
            <motion.div
    style={{ scale: videoScale, y: videoY, opacity: videoOpacity }}
    className="relative z-10 w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_28px_72px_-12px_rgba(14,60,44,0.22)] will-change-transform origin-center"
  >
              <video
    ref={videoRef}
    src="https://naturalfocus.health/wp-content/uploads/2026/06/NATURAL-FOCUS-HP-C2P.mp4"
    autoPlay
    muted
    loop
    playsInline
    preload="metadata"
    controls
    className="w-full aspect-video object-cover block rounded-2xl md:rounded-3xl"
  />
            </motion.div>
          </div>
        </div>
      </section>

      {
    /* Sticky Scroll Stack: Pillars 01 → 02 → 03 → 04 → overlapped by Meet the People Behind Your Care */
  }
      <div className="relative">
        {
    /* 4. Pillar 01: Biologic & Functional Dentistry — Sticky Base Curtain */
  }
        <section
    ref={pillar1Ref}
    style={isDesktopSticky ? { top: stickyTops[0] } : void 0}
    className="md:sticky z-[11] relative overflow-clip md:transform-gpu bg-[#FEFAE0] py-20 md:py-28"
  >
          <img
    src={biologicDentistryBg}
    alt=""
    aria-hidden="true"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
  />
          <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FEFAE0]/92 via-[#FEFAE0]/78 to-[#FEFAE0]/94"
  />
          <div
    className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10"
  >
            <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.72, ease: easeSanctuary }}
    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
  >
              <div>
                <StepGraphic stepNumber="01" />
                <p className="mt-3 font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
                  DENTAL
                </p>
                <h2
    className="mt-1.5 font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                  Biologic &amp; Functional Dentistry
                </h2>
              </div>
              <BotanicalBalanceMark className="h-6 w-24 opacity-80 shrink-0" />
            </motion.div>

            <div className="grid grid-cols-1 gap-8 lg:gap-10 md:grid-cols-3">
              {[
    {
      title: "SMART Mercury Removal",
      subtitle: "IAOMT-Certified Protocols \u2022 Aerosol & Vapor Protection \u2022 Biocompatible Restorations",
      button: "SMART CARE",
      to: "/smart-mercury-amalgam-removal",
      image: "https://naturalfocus.health/wp-content/uploads/2026/07/NaturalFocus-MERCURY_AMALGAM-9806.jpg"
    },
    {
      title: "Same-Day Ceramic Restorations",
      subtitle: "Digital Precision \u2022 Inlays, Onlays & Crowns \u2022 Preserve More Natural Tooth Structure",
      button: "RESTORATIVE CARE",
      to: "/same-day-cerecceramic",
      image: "https://naturalfocus.health/wp-content/uploads/2026/09/NaturalFocus-SCANNER-0179.jpg"
    },
    {
      title: "PRF / PRP-Assisted Oral Surgery",
      subtitle: "Metal-Free Implants \u2022 Natural Growth Factors \u2022 Accelerated Cellular Healing",
      button: "ORAL SURGERY",
      to: "/oral-surgery",
      image: "https://naturalfocus.health/wp-content/uploads/2026/09/pexels-photo-6627697-6627697-scaled.jpg"
    }
  ].map((card, idx) => <ScrollPopCard
    key={card.title}
    staggerIndex={idx}
    className={`flex flex-col justify-between ${PEACEFUL_CARD_SURFACE}`}
  >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEFE3]">
                    <img
    src={card.image}
    alt={card.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
  />
                  </div>
                  <div className="relative z-10 flex flex-1 flex-col justify-between p-7 md:p-8 lg:p-9">
                    <div>
                      <div className="mb-3.5 h-[2px] w-8 rounded-full bg-[#606C38]/55 transition-all duration-500 group-hover:w-12 group-hover:bg-[#BC6C25]" />
                      <h3 className="font-editorial text-xl lg:text-2xl font-medium text-[#283618] leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-3.5 text-xs md:text-[13px] leading-[1.8] text-[#4A5638]">
                        {card.subtitle}
                      </p>
                    </div>
                    <div className="mt-7 pt-2">
                      <AppLink
    to={card.to}
    className="btn-sama-pulse"
  >
                        {card.button}
                      </AppLink>
                    </div>
                  </div>
                </ScrollPopCard>)}
            </div>
          </div>
        </section>

        {
    /* 5. Pillar 02: Dental Airway, Sleep & TMJ — Overlaps Pillar 01 */
  }
        <section
    ref={pillar2Ref}
    style={isDesktopSticky ? { top: stickyTops[1] } : void 0}
    className="md:sticky z-[12] relative overflow-clip md:transform-gpu bg-[#0E3C2C] text-[#FEFAE0] py-20 md:py-28 md:rounded-t-2xl md:shadow-[0_-22px_50px_rgba(14,60,44,0.3)]"
  >
          <img
    src={airwaySleepBg}
    alt=""
    aria-hidden="true"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
  />
          <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0E3C2C]/92 via-[#283618]/82 to-[#0E3C2C]/94"
  />
          <div
    className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10"
  >
            <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.72, ease: easeSanctuary }}
    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
  >
              <div>
                <StepGraphic stepNumber="02" light />
                <p className="mt-3 font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DDA15E]">
                  SLEEP &amp; TMJ
                </p>
                <h2
    className="mt-1.5 font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                  Dental Airway, Sleep &amp; TMJ
                </h2>
              </div>
              <BotanicalBalanceMark light className="h-6 w-24 opacity-80 shrink-0" />
            </motion.div>

            <div className="grid grid-cols-1 gap-8 lg:gap-10 md:grid-cols-3">
              {[
    {
      title: "Myofunctional & Growth Programs",
      subtitle: "FroggyMouth Support \u2022 Healthy Swallowing \u2022 Nasal Breathing Habit Correction \u2022 Guided Facial Growth",
      button: "GROWTH PROGRAMS",
      to: "/childrens-dentistry-airway",
      image: "https://naturalfocus.health/wp-content/uploads/2026/07/Black-Gradient-Technology-Fair-Billboard-2592-x-1500-px-1-2-scaled-1.webp"
    },
    {
      title: "Sleep & Airway Health",
      subtitle: "Comprehensive Airway Imaging \u2022 Home Sleep Studies \u2022 Non-Invasive Oral Appliances",
      button: "SLEEP CARE",
      to: "/sleep-tmj",
      image: "https://naturalfocus.health/wp-content/uploads/2026/09/pexels-photo-7622515-7622515-scaled.jpg"
    },
    {
      title: "TMJ Function & Orofacial Pain",
      subtitle: "Muscle-Based Support \u2022 Jaw Comfort \u2022 A Bridge to Long-Term Care",
      button: "TMJ RELIEF",
      to: "/tmj-jaw-muscle-recovery",
      image: "https://naturalfocus.health/wp-content/uploads/2026/09/tmj.png"
    }
  ].map((item, idx) => <ScrollPopCard
    key={item.title}
    staggerIndex={idx}
    darkSection
    className={`flex flex-col justify-between ${PEACEFUL_CARD_DARK_SECTION_SURFACE}`}
  >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEFE3]">
                    <img
    src={item.image}
    alt={item.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
  />
                  </div>
                  <div className="relative z-10 flex flex-1 flex-col justify-between p-7 md:p-8 lg:p-9">
                    <div>
                      <div className="mb-3.5 h-[2px] w-8 rounded-full bg-[#606C38]/55 transition-all duration-500 group-hover:w-12 group-hover:bg-[#BC6C25]" />
                      <h3 className="font-editorial text-xl lg:text-2xl font-medium text-[#283618] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-3.5 text-xs md:text-sm leading-[1.8] text-[#4A5638]">
                        {item.subtitle}
                      </p>
                    </div>
                    <div className="mt-7 pt-2">
                      <AppLink
    to={item.to}
    className="btn-sama-pulse"
  >
                        {item.button}
                      </AppLink>
                    </div>
                  </div>
                </ScrollPopCard>)}
            </div>
          </div>
        </section>

        {
    /* 6. Pillar 03: Hair, Skin & Face — Overlaps Pillar 02 */
  }
        <section
    ref={pillar3Ref}
    style={isDesktopSticky ? { top: stickyTops[2] } : void 0}
    className="md:sticky z-[13] relative overflow-clip md:transform-gpu bg-[#FAF7EF] py-20 md:py-28 md:rounded-t-2xl md:shadow-[0_-22px_50px_rgba(14,60,44,0.2)]"
  >
          <img
    src={estheticsSanctuaryBg}
    alt=""
    aria-hidden="true"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
  />
          <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FAF7EF]/92 via-[#FEFAE0]/75 to-[#FAF7EF]/94"
  />
          <div
    className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10"
  >
            <div className="grid grid-cols-1 gap-10 lg:gap-14 md:grid-cols-12 md:items-center">
              <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.72, ease: easeSanctuary }}
    className="md:col-span-4 space-y-3.5"
  >
                <StepGraphic stepNumber="03" />
                <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
                  ESTHETICS
                </p>
                <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 2.9vw, 2.7rem)" }}
  >
                  Hair, Skin &amp; Face
                </h2>
                <div className="flex items-center gap-1.5 pt-1">
                  <span className="h-[2px] w-10 bg-[#606C38]" />
                  <span className="h-[2px] w-2.5 bg-[#BC6C25]" />
                </div>
                <BotanicalBalanceMark className="h-5 w-20 opacity-80 pt-1" />
              </motion.div>

              <div className="md:col-span-8 space-y-6">
                {[
    {
      title: "Hair & Scalp Wellness",
      subtitle: "Follicular Rejuvenation \u2022 Natural Growth Factors \u2022 Healthier Scalp Density",
      button: "SCALP CARE",
      to: "/hair-scalp-wellness",
      image: "https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T165835.382.png"
    },
    {
      title: "Facial Rejuvenation & Skin Renewal",
      subtitle: "RF Microneedling & Laser Resurfacing \u2022 Texture & Acne Support \u2022 Collagen Remodeling",
      button: "SKIN RENEWAL",
      to: "/facial-rejuvenation",
      image: "https://naturalfocus.health/wp-content/uploads/2026/06/novderm-skin.jpg"
    },
    {
      title: "Facial Balance & Natural Lift",
      subtitle: "Muscle Toning \u2022 Facial Contouring \u2022 Natural-Looking Results",
      button: "FACIAL TONING",
      to: "/facial-rejuvenation",
      image: "https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-EMFACE-0653.jpg"
    }
  ].map((card, idx) => <ScrollPopCard
    key={card.title}
    staggerIndex={idx}
    verticalStack
    className={`grid grid-cols-1 sm:grid-cols-12 sm:items-stretch ${PEACEFUL_CARD_SURFACE}`}
  >
                    <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto sm:min-h-[215px] w-full overflow-hidden bg-[#ECEFE3]">
                      <img
    src={card.image}
    alt={card.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
  />
                    </div>
                    <div className="relative z-10 sm:col-span-7 flex flex-col justify-between p-7 md:p-8">
                      <div>
                        <div className="mb-3.5 h-[2px] w-8 rounded-full bg-[#606C38]/55 transition-all duration-500 group-hover:w-12 group-hover:bg-[#BC6C25]" />
                        <h3 className="font-editorial text-xl lg:text-2xl font-medium text-[#283618] leading-snug">
                          {card.title}
                        </h3>
                        <p className="mt-3 text-xs md:text-sm leading-[1.75] text-[#4A5638]">
                          {card.subtitle}
                        </p>
                      </div>
                      <div className="mt-6 pt-1">
                        <AppLink
    to={card.to}
    className="btn-sama-pulse"
  >
                          {card.button}
                        </AppLink>
                      </div>
                    </div>
                  </ScrollPopCard>)}
              </div>
            </div>
          </div>
        </section>

        {
    /* 7. Pillar 04: Whole-Body Wellness — Overlaps Pillar 03 & Stays Pinned for Meet the People */
  }
        <section
    ref={pillar4Ref}
    style={isDesktopSticky ? { top: stickyTops[3] } : void 0}
    className="md:sticky z-[14] relative overflow-clip md:transform-gpu bg-[#FEFAE0] py-20 md:py-28 md:rounded-t-2xl md:shadow-[0_-22px_50px_rgba(14,60,44,0.2)]"
  >
          <img
    src={wellnessBotanicalBg}
    alt=""
    aria-hidden="true"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
  />
          <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FEFAE0]/92 via-[#F9F1D4]/80 to-[#FEFAE0]/92"
  />
          <div
    className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10"
  >
            <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.72, ease: easeSanctuary }}
    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14"
  >
              <div>
                <StepGraphic stepNumber="04" />
                <p className="mt-3 font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#BC6C25]">
                  WELLNESS
                </p>
                <h2
    className="mt-1.5 font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                  Whole-Body Wellness
                </h2>
              </div>
              <BotanicalBalanceMark className="h-6 w-24 opacity-80 shrink-0" />
            </motion.div>

            <div className="grid grid-cols-1 gap-8 lg:gap-10 md:grid-cols-3">
              {[
    {
      title: "Functional Muscle & Core Strengthening",
      subtitle: "Posture Support \u2022 Core Strength \u2022 Improved Mobility",
      button: "MUSCLE WELLNESS",
      to: "/body-toning-activation",
      image: "https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-EMSCULPT-0990.jpg"
    },
    {
      title: "Vitality & Recovery",
      subtitle: "NAD+ & Peptide Therapies \u2022 Systemic Energy Support \u2022 Healthy Biological Aging",
      button: "VITALITY",
      to: "/esthetics-wellness",
      image: "https://naturalfocus.health/wp-content/uploads/2026/09/pexels-photo-16038187-16038187-scaled.jpg"
    },
    {
      title: "Metabolic & Composition Support",
      subtitle: "Advanced 3D Body Scanning \u2022 Biomarker Tracking \u2022 Personalized Wellness Planning",
      button: "LEARN MORE",
      to: "/body-toning-activation",
      image: "https://naturalfocus.health/wp-content/uploads/2026/07/personscann-1665505628914.webp"
    }
  ].map((card, idx) => <ScrollPopCard
    key={card.title}
    staggerIndex={idx}
    className={`flex flex-col justify-between ${PEACEFUL_CARD_SURFACE}`}
  >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEFE3]">
                    <img
    src={card.image}
    alt={card.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
  />
                  </div>
                  <div className="relative z-10 flex flex-1 flex-col justify-between p-7 md:p-8 lg:p-9">
                    <div>
                      <div className="mb-3.5 h-[2px] w-8 rounded-full bg-[#606C38]/55 transition-all duration-500 group-hover:w-12 group-hover:bg-[#BC6C25]" />
                      <h3 className="font-editorial text-xl lg:text-2xl font-medium text-[#283618] leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-3.5 text-xs md:text-sm leading-[1.8] text-[#4A5638]">
                        {card.subtitle}
                      </p>
                    </div>
                    <div className="mt-7 pt-2">
                      <AppLink
    to={card.to}
    className="btn-sama-pulse"
  >
                        {card.button}
                      </AppLink>
                    </div>
                  </div>
                </ScrollPopCard>)}
            </div>
          </div>
        </section>

        {
    /* 8. Meet the People Behind Your Care — Overlaps Whole-Body Wellness & Resumes Smooth Scroll */
  }
        <section
    className="relative z-[15] grid grid-cols-1 lg:grid-cols-2 items-stretch border-t border-b border-[#283618]/12 bg-[#FEFAE0] md:rounded-t-2xl md:shadow-[0_-22px_50px_rgba(14,60,44,0.22)] md:transform-gpu overflow-hidden"
  >
          <div className="bg-[#FEFAE0] flex items-center justify-center">
            <img
    src="https://naturalfocus.health/wp-content/uploads/2026/08/817-team-pic-vertical-1-scaled.png"
    alt="Meet the People Behind Your Care"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="block w-full h-auto"
  />
          </div>

        <div className="bg-[#606C38] px-8 py-16 md:px-14 lg:px-16 flex items-center justify-center">
          <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.72, ease: easeSanctuary }}
    className="w-full max-w-[520px] space-y-5 text-[#FEFAE0]"
  >
            <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DDA15E]">
              Meet Our Team
            </p>
            <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(2rem, 3.2vw, 3rem)" }}
  >
              Meet the People Behind Your Care
            </h2>
            <div className="flex items-center gap-1.5">
              <span className="h-[2px] w-12 bg-[#DDA15E]" />
              <span className="h-[2px] w-3 bg-[#BC6C25]" />
            </div>
            <p className="text-sm md:text-base leading-[1.85] text-[#FEFAE0]/92">
              Our team brings together expertise in biologic and functional dentistry, airway and sleep care, esthetics, and wellness—all with one shared goal: to understand your needs, explain your options clearly, and make every visit feel comfortable, personal, and well coordinated.
            </p>
            <div className="pt-2">
              <AppLink
    to="/meet-our-team"
    className="btn-sama-pulse w-full sm:w-auto"
  >
                MEET THE TEAM
              </AppLink>
            </div>
          </motion.div>
          </div>
        </section>
      </div>

      {
    /* 9. Our Favorite Posts — 3-Card Editorial Numbered Slider */
  }
      <section className="bg-[#FAF7EF] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-10 md:mb-12 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.95rem, 3.1vw, 2.85rem)" }}
  >
              Our Favorite <span className="italic">Posts</span>
            </h2>

            <div className="flex items-center justify-between sm:justify-end gap-4">
              <div className="flex items-center gap-3.5">
                <button
    type="button"
    onClick={handlePrevPosts}
    aria-label="Previous favorite posts"
    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#606C38]/55 text-[#283618] hover:border-[#0E3C2C] hover:bg-[#0E3C2C] hover:text-[#FEFAE0] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
  >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-subheading min-w-[68px] text-center text-xs font-medium tracking-[0.1em] text-[#535e3e] tabular-nums">
                  {rangeLabel}
                </span>
                <button
    type="button"
    onClick={handleNextPosts}
    aria-label="Next favorite posts"
    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#606C38]/55 text-[#283618] hover:border-[#0E3C2C] hover:bg-[#0E3C2C] hover:text-[#FEFAE0] transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
  >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
    key={`${slideStart}-${cardsPerView}`}
    initial={hasSlid ? { opacity: 0, x: slideDir * 24 } : { opacity: 1, x: 0 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: slideDir * -24 }}
    transition={{ duration: 0.48, ease: easeSanctuary }}
    className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
  >
              {visibleFavoritePosts.map((post, slotIdx) => {
    const postNumber = String(slideStart + slotIdx + 1).padStart(2, "0");
    const variant = slotIdx % 3;
    const isOlive = variant === 0;
    const isCream = variant === 1;
    return <ScrollPopCard
      key={post.slug}
      staggerIndex={slotIdx}
      className={`flex min-h-[410px] md:min-h-[450px] rounded-2xl md:rounded-3xl transition-shadow duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${isOlive ? "bg-[#778360] text-[#FEFAE0] shadow-[0_14px_34px_rgba(14,60,44,0.12)] hover:shadow-[0_24px_56px_-10px_rgba(221,161,94,0.34),0_18px_38px_-10px_rgba(14,60,44,0.2)]" : isCream ? "bg-[#EFECE1] text-[#283618] shadow-[0_12px_28px_rgba(14,60,44,0.06)] hover:shadow-[0_24px_56px_-10px_rgba(221,161,94,0.3),0_18px_38px_-10px_rgba(14,60,44,0.14)]" : "bg-[#FDFCF8] text-[#283618] shadow-[0_14px_34px_rgba(14,60,44,0.06)] hover:shadow-[0_24px_56px_-10px_rgba(221,161,94,0.3),0_18px_38px_-10px_rgba(14,60,44,0.14)]"}`}
    >
                    <AppLink
      to={`/blog/${post.slug}`}
      className="relative flex w-full flex-col justify-between p-8 md:p-9"
    >
                      <div className="relative z-10">
                        <span
      className={`block font-editorial text-[28px] leading-none font-normal tabular-nums ${isOlive ? "text-[#FEFAE0]/85" : "text-[#606C38]/85"}`}
    >
                          {postNumber}
                        </span>

                        <h3
      className={`mt-4 font-editorial text-[16px] md:text-[18px] font-medium tracking-[0.06em] uppercase leading-[1.38] ${isOlive ? "text-[#FEFAE0]" : "text-[#283618] group-hover:text-[#0E3C2C]"}`}
    >
                          {post.title}
                        </h3>

                        <p
      className={`mt-4 text-[13.5px] md:text-[14.5px] leading-[1.78] ${isOlive ? "text-[#FEFAE0]/92" : "text-[#424E2D]"}`}
    >
                          {post.excerpt}
                        </p>
                      </div>

                      <div className="relative z-10 mt-8 pt-5 border-t border-current/12 flex items-center justify-between gap-3">
                        <span
      className={`font-subheading text-[10px] font-semibold tracking-[0.15em] uppercase ${isOlive ? "text-[#DDA15E]" : "text-[#BC6C25]"}`}
    >
                          {post.category}
                        </span>
                        <span
      className={`inline-flex items-center gap-1.5 font-subheading text-[11px] font-semibold tracking-[0.12em] uppercase transition-transform duration-200 group-hover:translate-x-1 ${isOlive ? "text-[#FEFAE0]" : "text-[#0E3C2C]"}`}
    >
                          <span>Read More</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      {
      /* Signature Subtle Corner Circle Arc */
    }
                      <span
      aria-hidden="true"
      className={`pointer-events-none absolute -bottom-16 -right-12 h-44 w-44 rounded-full border ${isOlive ? "border-[#FEFAE0]/22" : isCream ? "border-[#283618]/12" : "border-[#283618]/10"}`}
    />
                    </AppLink>
                  </ScrollPopCard>;
  })}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between gap-4">
            <BotanicalBalanceMark className="h-6 w-24 opacity-75 hidden sm:block" />
            <AppLink to="/blog" className="btn-sama-pulse">
              VIEW ALL POSTS
            </AppLink>
          </div>
        </div>
      </section>

      {
    /* 10. Smile Naturally, Thrive Holistically & Care That Grows With You — Evergreen Sanctuary */
  }
      <section className="relative flex min-h-[520px] md:min-h-[600px] items-center overflow-hidden bg-[#0E3C2C] py-20 md:py-28 border-b border-[#283618]/15">
        <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-CONSULT-9570.jpg"
    alt="Smile Naturally, Thrive Holistically"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="absolute inset-0 h-full w-full object-cover object-center"
  />
        <div
    aria-hidden="true"
    className="absolute inset-0 bg-gradient-to-r from-[#0E3C2C]/88 via-[#283618]/76 to-[#0E3C2C]/90"
  />

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-[#DDA15E]/25 items-start">
            <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.72, ease: easeSanctuary }}
    className="lg:pr-12 space-y-4 text-[#FEFAE0]"
  >
              <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.95rem, 3vw, 2.85rem)" }}
  >
                Smile Naturally, Thrive Holistically
              </h2>
              <p className="text-sm md:text-base leading-[1.85] text-[#FEFAE0]/90">
                At Natural Focus Dental, Esthetics &amp; Wellness, your care extends beyond your teeth. From biologic dentistry and airway health to skin renewal and whole-body wellness, our team considers how each area may connect—so your care feels more thoughtful, personal, and coordinated.
              </p>
            </motion.div>

            <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.72, delay: 0.1, ease: easeSanctuary }}
    className="lg:pl-12 space-y-5 text-[#FEFAE0]"
  >
              <h3
    className="font-editorial font-medium text-[#DDA15E] leading-[1.15] text-balance"
    style={{ fontSize: "clamp(1.75rem, 2.6vw, 2.4rem)" }}
  >
                Care That Grows With You
              </h3>
              <p className="text-sm md:text-base leading-[1.85] text-[#FEFAE0]/90">
                Whether you are maintaining your health, addressing a new concern, or working toward a long-term goal, our team is here to support each stage with clear guidance, coordinated care, and solutions designed around your needs.
              </p>
              <div className="pt-2">
                <AppLink
    to="/our-story"
    className="btn-sama-pulse"
  >
                  PLAN MY VISIT
                </AppLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {
    /* 11. Credential / Badge Strip */
  }
      <section className="bg-[#FAF7EF] py-14 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <FiveBadgeStrip />
        </div>
      </section>

      {
    /* 12. Three Call to Action Cards (Warm Ivory Canvas) */
  }
      <section className="overflow-x-clip bg-[#FEFAE0] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
    {
      title: "Follow Natural Focus",
      image: "https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-GREETING-9532.jpg",
      imagePos: "object-center",
      button: "FOLLOW US",
      to: "/contact"
    },
    {
      title: "Not Sure Where To Start?",
      image: "https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-MISC-9435-682x1024-1.jpg",
      imagePos: "object-top",
      button: "DISCOVER YOUR WELLNESS NEEDS",
      to: "/contact"
    },
    {
      title: "Specials & Events",
      image: "https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-MISC-9329-1024x682-1.jpg",
      imagePos: "object-center",
      button: "LEARN MORE",
      to: "/contact"
    }
  ].map((cta, idx) => <ScrollPopCard
    key={cta.title}
    staggerIndex={idx}
    className="flex flex-col justify-between rounded-2xl md:rounded-3xl bg-white shadow-[0_14px_36px_-10px_rgba(14,60,44,0.09)] hover:shadow-[0_24px_56px_-10px_rgba(221,161,94,0.32),0_18px_42px_-10px_rgba(14,60,44,0.16)] transition-shadow duration-500 overflow-hidden"
  >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#FEFAE0]">
                  <img
    src={cta.image}
    alt={cta.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className={`h-full w-full object-cover ${cta.imagePos} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
  />
                </div>
                <div className="relative z-10 flex flex-1 flex-col justify-between p-8">
                  <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                    {cta.title}
                  </h3>
                  <div className="mt-6 pt-4">
                    <AppLink
    to={cta.to}
    className="btn-sama-pulse"
  >
                      {cta.button}
                    </AppLink>
                  </div>
                </div>
              </ScrollPopCard>)}
          </div>
        </div>
      </section>
    </div>;
};
export {
  HomePage
};

'use client';

import React, { useState, useEffect, useRef } from "react";
import { ChevronDown, Menu, Search, X, Phone, Plus, Minus, ArrowUpRight, ArrowRight } from "lucide-react";
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "motion/react";
import { AppLink, FLEXBOOK_URL, useRouter } from "./RouterContext";
import { BotanicalBalanceMark } from "./BiologicGraphics";
import { BLOG_POSTS } from "../data/blogPosts";
const NATURAL_FOCUS_LOGO = "/assets/natural-focus-logo.webp";
const SERVICE_MEGA_COLUMNS = [
  {
    heading: "Dental",
    to: "/dental",
    items: [
      { label: "Preventative Dental Care", to: "/preventative-dental-care" },
      { label: "Conservative & Restorative Dentistry", to: "/conservative-restorative-dentistry" },
      { label: "Smart Mercury Amalgam Removal", to: "/smart-mercury-amalgam-removal" },
      { label: "Same-day Cerec\xAE Ceramic", to: "/same-day-cerecceramic" },
      { label: "Children's Dentistry & Airway", to: "/childrens-dentistry-airway" },
      { label: "Infant & Breastfeeding Support", to: "/infant-breastfeeding" },
      { label: "Oral Surgery & Healing Support", to: "/oral-surgery" }
    ]
  },
  {
    heading: "Esthetics & Wellness",
    to: "/esthetics-wellness",
    items: [
      { label: "Facial Rejuvenation & Skin Renewal", to: "/facial-rejuvenation" },
      { label: "Hair & Scalp Wellness", to: "/hair-scalp-wellness" },
      { label: "Body Toning & Functional Muscle Activation", to: "/body-toning-activation" },
      { label: "Jaw Muscle Recovery & TMJ Support", to: "/tmj-jaw-muscle-recovery" },
      { label: "Wellness Technology & Regenerative Skincare", to: "/technology-skincare-library" }
    ]
  },
  {
    heading: "Sleep & TMJ",
    to: "/sleep-tmj",
    items: [
      { label: "Kid Airway & Growth", to: "https://naturalfocus.health/airway-growth/" },
      { label: "Sleep & Airway", to: "https://naturalfocus.health/sleep-airway/" },
      { label: "TMJ & Orofacial Function", to: "https://naturalfocus.health/tmj-orofacial-function/" }
    ]
  }
];
const SEARCH_ENTRIES = [
  { title: "More Than Dentistry, Care For The Whole You.", path: "/" },
  { title: "Dentistry With Your Whole Body in Mind", path: "/dental" },
  { title: "Regenerative Esthetics & Whole-Body Vitality", path: "/esthetics-wellness" },
  { title: "Breathe Better. Sleep Deeper. Function With Greater Comfort.", path: "/sleep-tmj" },
  { title: "Care That Grew Beyond the Smile", path: "/our-story" },
  { title: "Meet Our Team \u2014 Our Dream Team", path: "/meet-our-team" },
  { title: "Smile Gallery", path: "/smile-gallery" },
  { title: "Your Journey Starts Here \u2014 Welcome to Natural Focus", path: "/new-patient-journey" },
  { title: "Real Stories. Meaningful Experiences.", path: "/testimonial" },
  { title: "Natural Focus Journal & Blog", path: "/blog" },
  { title: "Contact & Location", path: "/contact" },
  { title: "Integrated Care for Smile, Skin & Sleep", path: "/services" },
  ...SERVICE_MEGA_COLUMNS.flatMap(
    (col) => col.items.map((item) => ({
      title: `${item.label} \u2014 ${col.heading}`,
      path: item.to
    }))
  ),
  ...BLOG_POSTS.map((post) => ({
    title: `${post.title} (${post.category})`,
    path: `/blog/${post.slug}`
  }))
];
const NAV_LINKS = [
  { label: "OUR STORY", to: "/our-story" },
  { label: "MEET OUR TEAM", to: "/meet-our-team" },
  { label: "SERVICES", to: "/services", hasDropdown: true },
  { label: "SMILE GALLERY", to: "/smile-gallery" },
  { label: "NEW PATIENT JOURNEY", to: "/new-patient-journey" },
  { label: "TESTIMONIAL", to: "/testimonial" },
  { label: "BLOG", to: "/blog" },
  { label: "CONTACT & LOCATION", to: "/contact" }
];
const SharedHeader = () => {
  const { currentPath } = useRouter();
  const [viewScrollRange, setViewScrollRange] = useState(640);
  const [scrolledPastMid, setScrolledPastMid] = useState(false);
  const [headerHovered, setHeaderHovered] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const hoverCloseTimer = useRef(null);
  useEffect(() => {
    const updateRange = () => {
      setViewScrollRange(Math.max(420, Math.round(window.innerHeight * 0.72)));
    };
    updateRange();
    window.addEventListener("resize", updateRange);
    return () => window.removeEventListener("resize", updateRange);
  }, []);
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setSearchOpen(false);
  }, [currentPath]);
  const { scrollY } = useScroll();
  const rawProgress = useTransform(scrollY, [0, viewScrollRange], [0, 1]);
  const scrollProgress = useSpring(rawProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.35,
    restDelta: 1e-3
  });
  useEffect(() => {
    return scrollProgress.on("change", (v) => {
      const next = v >= 0.48;
      setScrolledPastMid((prev) => prev === next ? prev : next);
    });
  }, [scrollProgress]);
  const darkTintOpacity = useTransform(scrollProgress, [0, 0.55], [1, 0]);
  const whiteBgOpacity = useTransform(scrollProgress, [0, 0.35, 0.72, 1], [0, 0.38, 0.85, 1]);
  const headerBorderOpacity = useTransform(scrollProgress, [0.4, 1], [0, 1]);
  const headerShadowOpacity = useTransform(scrollProgress, [0.45, 1], [0, 1]);
  const accentOpacity = useTransform(scrollProgress, [0.25, 0.9], [0, 1]);
  const logoWhiteOpacity = useTransform(scrollProgress, [0.22, 0.65], [1, 0]);
  const logoColorOpacity = useTransform(scrollProgress, [0.22, 0.65], [0, 1]);
  const navLinkColor = useTransform(scrollProgress, [0.22, 0.66], ["#FEFAE0", "#283618"]);
  const pathwayLinkColor = useTransform(scrollProgress, [0.22, 0.66], ["#FEFAE0", "#535E3E"]);
  const activeLinkColor = useTransform(scrollProgress, [0.22, 0.66], ["#DDA15E", "#0E3C2C"]);
  const dividerBgColor = useTransform(
    scrollProgress,
    [0.22, 0.66],
    ["rgba(254, 250, 224, 0.32)", "rgba(40, 54, 24, 0.2)"]
  );
  const accentLineColor = useTransform(scrollProgress, [0.22, 0.66], ["#DDA15E", "#BC6C25"]);
  const chevronColor = useTransform(scrollProgress, [0.22, 0.66], ["#DDA15E", "#606C38"]);
  const iconButtonBg = useTransform(
    scrollProgress,
    [0.22, 0.66],
    ["rgba(14, 60, 44, 0.72)", "rgba(255, 255, 255, 1)"]
  );
  const iconButtonBorder = useTransform(
    scrollProgress,
    [0.22, 0.66],
    ["rgba(254, 250, 224, 0.35)", "rgba(40, 54, 24, 0.18)"]
  );
  const iconButtonText = useTransform(scrollProgress, [0.22, 0.66], ["#FEFAE0", "#283618"]);
  useEffect(() => {
    return () => {
      if (hoverCloseTimer.current !== null) {
        window.clearTimeout(hoverCloseTimer.current);
      }
    };
  }, []);
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setServicesOpen(false);
        setMobileOpen(false);
        setHeaderHovered(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const handleHeaderEnter = () => {
    if (hoverCloseTimer.current !== null) {
      window.clearTimeout(hoverCloseTimer.current);
      hoverCloseTimer.current = null;
    }
    setHeaderHovered(true);
  };
  const handleHeaderLeave = () => {
    if (hoverCloseTimer.current !== null) {
      window.clearTimeout(hoverCloseTimer.current);
    }
    hoverCloseTimer.current = window.setTimeout(() => {
      setServicesOpen(false);
      setHeaderHovered(false);
    }, 90);
  };
  const filteredSearch = SEARCH_ENTRIES.filter(
    (entry) => entry.title.toLowerCase().includes(query.toLowerCase())
  );
  const isForcedWhite = mobileOpen || servicesOpen;
  const isSolid = scrolledPastMid || isForcedWhite;
  const showLowerNav = headerHovered || servicesOpen;
  return <>
      <header
    onMouseEnter={handleHeaderEnter}
    onMouseLeave={handleHeaderLeave}
    onFocusCapture={handleHeaderEnter}
    onBlurCapture={(e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) {
        setServicesOpen(false);
        setHeaderHovered(false);
      }
    }}
    className="fixed top-0 left-0 right-0 z-40"
  >
        {
    /* Soft forest gradient over hero before scroll */
  }
        <motion.div
    aria-hidden="true"
    style={{ opacity: isForcedWhite ? 0 : darkTintOpacity }}
    className={`pointer-events-none absolute inset-0 z-0 transition-colors duration-300 ${headerHovered ? "bg-gradient-to-b from-[#0E3C2C]/78 via-[#0E3C2C]/52 to-[#0E3C2C]/22" : "bg-gradient-to-b from-[#0E3C2C]/45 via-[#0E3C2C]/18 to-transparent"}`}
  />

        {
    /* Pure white surface gradually emerging across the full initial view scroll */
  }
        <motion.div
    aria-hidden="true"
    style={{ opacity: isForcedWhite ? 1 : whiteBgOpacity }}
    className="pointer-events-none absolute inset-0 z-0 bg-white"
  />

        {
    /* Subtle bottom border & elevation shadow fading in smoothly */
  }
        <motion.div
    aria-hidden="true"
    style={{ opacity: isForcedWhite ? 1 : headerShadowOpacity }}
    className="pointer-events-none absolute inset-0 z-0 shadow-[0_12px_36px_rgba(14,60,44,0.09)]"
  />
        <motion.div
    aria-hidden="true"
    style={{ opacity: isForcedWhite ? 1 : headerBorderOpacity }}
    className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-px bg-[#283618]/12"
  />

        {
    /* Top Architectural Brand Kit Accent Line (Evergreen -> Olive -> Golden Sand -> Burnt Copper) */
  }
        <motion.div
    aria-hidden="true"
    style={{ opacity: isForcedWhite ? 1 : accentOpacity }}
    className="relative z-10 h-[3px] w-full bg-gradient-to-r from-[#0E3C2C] via-[#606C38] via-60% to-[#BC6C25]"
  />

        {
    /* Upper Bar: Centered Official Natural Focus Logo in 3-Track Grid */
  }
        <div className="relative z-10 mx-auto max-w-[1280px] px-5 md:px-10">
          <div className="grid grid-cols-[1fr_auto] lg:grid-cols-3 items-center gap-4 py-2.5 md:py-3">
            {
    /* Top Left Care Pathways (Desktop) */
  }
            <div className="font-subheading hidden lg:flex items-center gap-4 text-[10px] font-medium tracking-[0.16em]">
              {[
    { label: "DENTAL", to: "/dental" },
    { label: "ESTHETICS WELLNESS", to: "/esthetics-wellness" },
    { label: "SLEEP & TMJ", to: "/sleep-tmj" }
  ].map((tab, idx) => {
    const isDentalSub = [
      "/preventative-dental-care",
      "/conservative-restorative-dentistry",
      "/smart-mercury-amalgam-removal",
      "/same-day-cerecceramic",
      "/childrens-dentistry-airway",
      "/infant-breastfeeding",
      "/oral-surgery"
    ].includes(currentPath);
    const isEstheticsSub = [
      "/facial-rejuvenation",
      "/hair-scalp-wellness",
      "/body-toning-activation",
      "/tmj-jaw-muscle-recovery",
      "/technology-skincare-library"
    ].includes(currentPath);
    const isActive = currentPath === tab.to || tab.to === "/dental" && isDentalSub || tab.to === "/esthetics-wellness" && isEstheticsSub;
    return <React.Fragment key={tab.label}>
                    {idx > 0 && <motion.span
      aria-hidden="true"
      style={{
        backgroundColor: isForcedWhite ? "rgba(40, 54, 24, 0.2)" : dividerBgColor
      }}
      className="h-3 w-px"
    />}
                    <AppLink
      to={tab.to}
      className={`relative py-1 whitespace-nowrap shrink-0 ${isActive ? "font-semibold" : ""}`}
    >
                      <motion.span
      style={{
        color: isForcedWhite ? isActive ? "#0E3C2C" : "#535E3E" : isActive ? activeLinkColor : pathwayLinkColor
      }}
      className="transition-opacity duration-200 hover:opacity-75"
    >
                        {tab.label}
                      </motion.span>
                      {isActive && <motion.span
      layoutId="topUtilityActive"
      style={{
        backgroundColor: isForcedWhite ? "#BC6C25" : accentLineColor
      }}
      className="absolute inset-x-0 -bottom-0.5 h-[2px]"
    />}
                    </AppLink>
                  </React.Fragment>;
  })}
            </div>

            {
    /* Center Brand Logo — Smooth Crossfade White -> Full Color */
  }
            <div className="flex lg:justify-center">
              <AppLink
    to="/"
    className="group relative inline-flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-[#BC6C25] focus-visible:outline-offset-4"
  >
                <motion.img
    src={NATURAL_FOCUS_LOGO}
    alt="Natural Focus Dental, Esthetics & Wellness"
    style={{ opacity: isForcedWhite ? 1 : logoColorOpacity }}
    className="h-10 md:h-11 w-auto object-contain"
  />
                <motion.img
    src={NATURAL_FOCUS_LOGO}
    alt=""
    aria-hidden="true"
    style={{ opacity: isForcedWhite ? 0 : logoWhiteOpacity }}
    className="pointer-events-none absolute inset-0 h-10 md:h-11 w-auto object-contain brightness-0 invert drop-shadow-[0_2px_10px_rgba(14,60,44,0.45)]"
  />
              </AppLink>
            </div>

            {
    /* Top Right: BOOK NOW + Search + Mobile Toggle */
  }
            <div className="flex items-center justify-end gap-2.5 shrink-0">
              <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse hidden lg:inline-flex gap-1.5 shrink-0"
  >
                <span>BOOK NOW</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#DDA15E]" aria-hidden="true" />
              </AppLink>

              <motion.button
    type="button"
    aria-label="Search site"
    onClick={() => setSearchOpen(true)}
    style={{
      backgroundColor: isForcedWhite ? "#FFFFFF" : iconButtonBg,
      borderColor: isForcedWhite ? "rgba(40, 54, 24, 0.18)" : iconButtonBorder,
      color: isForcedWhite ? "#283618" : iconButtonText
    }}
    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border cursor-pointer hover:opacity-80 transition-opacity duration-200"
  >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.button>

              <motion.button
    type="button"
    aria-label={mobileOpen ? "Close menu" : "Open menu"}
    aria-expanded={mobileOpen}
    onClick={() => setMobileOpen((p) => !p)}
    style={{
      backgroundColor: isForcedWhite ? "#FFFFFF" : iconButtonBg,
      borderColor: isForcedWhite ? "rgba(40, 54, 24, 0.18)" : iconButtonBorder,
      color: isForcedWhite ? "#283618" : iconButtonText
    }}
    className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-sm border cursor-pointer hover:opacity-80 transition-opacity duration-200"
  >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </motion.button>
            </div>
          </div>
        </div>

        {
    /* Lower Editorial Navigation Strip (Reveals Smoothly on Header Hover) + Services Mega Menu */
  }
        <div
    onMouseLeave={() => setServicesOpen(false)}
    className="relative z-10 hidden lg:block"
  >
          <AnimatePresence initial={false}>
            {showLowerNav && <motion.div
    key="lower-editorial-nav"
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: "auto" }}
    exit={{ opacity: 0, height: 0 }}
    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    className={`overflow-hidden border-t transition-colors duration-300 ${isSolid ? "border-[#283618]/10" : "border-[#FEFAE0]/18"}`}
  >
                <nav
    aria-label="Main navigation"
    className="font-subheading mx-auto flex max-w-[1280px] items-center justify-center gap-7 px-10 py-2.5 text-[10px] font-medium tracking-[0.16em]"
  >
                  {NAV_LINKS.map((item) => {
    const isActive = item.to !== "#" && (currentPath === item.to || item.to === "/blog" && currentPath.startsWith("/blog/") || item.hasDropdown && [
      "/services",
      "/dental",
      "/preventative-dental-care",
      "/conservative-restorative-dentistry",
      "/smart-mercury-amalgam-removal",
      "/same-day-cerecceramic",
      "/childrens-dentistry-airway",
      "/infant-breastfeeding",
      "/oral-surgery",
      "/esthetics-wellness",
      "/facial-rejuvenation",
      "/hair-scalp-wellness",
      "/body-toning-activation",
      "/tmj-jaw-muscle-recovery",
      "/technology-skincare-library",
      "/sleep-tmj"
    ].includes(currentPath));
    if (item.hasDropdown) {
      return <div
        key={item.label}
        className="relative"
        onMouseEnter={() => setServicesOpen(true)}
      >
                          <AppLink
        to={item.to}
        onClick={() => setServicesOpen(false)}
        className={`group relative inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 ${isActive ? "font-semibold" : ""}`}
      >
                            <motion.span
        style={{
          color: isForcedWhite ? isActive ? "#0E3C2C" : "#283618" : isActive ? activeLinkColor : navLinkColor
        }}
        className="transition-opacity duration-200 group-hover:opacity-75"
      >
                              {item.label}
                            </motion.span>
                            <motion.span
        style={{
          color: isForcedWhite ? "#606C38" : chevronColor
        }}
        className="inline-flex"
      >
                              <ChevronDown
        className={`h-3 w-3 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${servicesOpen ? "rotate-180" : ""}`}
        aria-hidden="true"
      />
                            </motion.span>
                            <motion.span
        style={{
          backgroundColor: isForcedWhite ? "#BC6C25" : accentLineColor
        }}
        className={`absolute inset-x-0 -bottom-0.5 h-[2px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
      />
                          </AppLink>
                        </div>;
    }
    return <AppLink
      key={item.label}
      to={item.to}
      onMouseEnter={() => setServicesOpen(false)}
      className={`group relative py-1 whitespace-nowrap shrink-0 ${isActive ? "font-semibold" : ""}`}
    >
                        <motion.span
      style={{
        color: isForcedWhite ? isActive ? "#0E3C2C" : "#283618" : isActive ? activeLinkColor : navLinkColor
      }}
      className="transition-opacity duration-200 group-hover:opacity-75"
    >
                          {item.label}
                        </motion.span>
                        <motion.span
      style={{
        backgroundColor: isForcedWhite ? "#BC6C25" : accentLineColor
      }}
      className={`absolute inset-x-0 -bottom-0.5 h-[2px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-center ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
    />
                      </AppLink>;
  })}
                </nav>
              </motion.div>}
          </AnimatePresence>

          {
    /* Reference Multi-Column Off-White Services Mega Menu */
  }
          <AnimatePresence>
            {servicesOpen && showLowerNav && <motion.div
    initial={{ opacity: 0, y: 6 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: 4 }}
    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
    className="absolute left-0 right-0 top-full z-50 border-t border-b border-[#283618]/12 bg-white shadow-[0_24px_55px_rgba(14,60,44,0.12)]"
  >
                <div className="mx-auto max-w-[1160px] px-10 py-11">
                  <div className="grid grid-cols-3 gap-12 lg:gap-16">
                    {SERVICE_MEGA_COLUMNS.map((col) => <div key={col.heading} className="space-y-4">
                        <AppLink
    to={col.to}
    onClick={() => setServicesOpen(false)}
    className="group inline-flex items-center gap-2 font-editorial text-[24px] lg:text-[26px] font-normal leading-tight text-[#606C38] hover:text-[#0E3C2C] transition-colors duration-300"
  >
                          <span>{col.heading}</span>
                          <ArrowRight
    className="h-4 w-4 text-[#606C38]/80 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:text-[#0E3C2C]"
    aria-hidden="true"
  />
                        </AppLink>

                        <ul className="space-y-2">
                          {col.items.map((service) => {
    const isServiceActive = currentPath === service.to && service.to !== col.to;
    return <li key={service.label}>
                                <AppLink
      to={service.to}
      onClick={() => setServicesOpen(false)}
      className={`group flex items-center justify-between gap-3 py-0.5 text-[13.5px] leading-[1.6] transition-colors duration-300 ${isServiceActive ? "font-semibold text-[#0E3C2C]" : "font-light text-[#424E2D] hover:text-[#0E3C2C]"}`}
    >
                                  <span>{service.label}</span>
                                  <ArrowRight
      className={`h-3 w-3 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${isServiceActive ? "opacity-100 text-[#BC6C25] translate-x-0" : "opacity-0 -translate-x-1 text-[#BC6C25] group-hover:opacity-100 group-hover:translate-x-0"}`}
      aria-hidden="true"
    />
                                </AppLink>
                              </li>;
  })}
                        </ul>
                      </div>)}
                  </div>
                </div>
              </motion.div>}
          </AnimatePresence>
        </div>

        {
    /* Mobile Drawer */
  }
        <AnimatePresence>
          {mobileOpen && <motion.div
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: "auto" }}
    exit={{ opacity: 0, height: 0 }}
    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
    className="relative z-10 lg:hidden overflow-hidden border-t border-[#283618]/12 bg-[#FEFAE0]"
  >
              <div className="max-h-[82vh] overflow-y-auto px-6 py-5 space-y-5">
                <div className="font-subheading grid grid-cols-3 gap-2">
                  {[
    { label: "DENTAL", to: "/dental" },
    { label: "ESTHETICS WELLNESS", to: "/esthetics-wellness" },
    { label: "SLEEP & TMJ", to: "/sleep-tmj" }
  ].map((tab) => <AppLink
    key={tab.label}
    to={tab.to}
    onClick={() => setMobileOpen(false)}
    className="border border-[#283618]/18 bg-white px-2 py-2.5 text-center text-[9px] font-medium tracking-[0.12em] text-[#283618] hover:border-[#0E3C2C]"
  >
                      {tab.label}
                    </AppLink>)}
                </div>

                <div className="border border-[#283618]/12 bg-[#FAF7EF] p-3.5 space-y-2">
                  <AppLink
    to={SERVICE_MEGA_COLUMNS[0].to}
    onClick={() => setMobileOpen(false)}
    className="font-subheading flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] uppercase text-[#606C38] hover:text-[#0E3C2C]"
  >
                    <span>Dental Services</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </AppLink>
                  <div className="grid grid-cols-1 gap-1.5">
                    {SERVICE_MEGA_COLUMNS[0].items.map((service) => <AppLink
    key={service.label}
    to={service.to}
    onClick={() => setMobileOpen(false)}
    className="flex items-center justify-between py-1 text-xs text-[#283618] hover:text-[#0E3C2C]"
  >
                        <span>{service.label}</span>
                        <ArrowRight className="h-3 w-3 text-[#BC6C25]" aria-hidden="true" />
                      </AppLink>)}
                  </div>
                </div>

                <div className="border border-[#283618]/12 bg-[#FAF7EF] p-3.5 space-y-2">
                  <AppLink
    to={SERVICE_MEGA_COLUMNS[1].to}
    onClick={() => setMobileOpen(false)}
    className="font-subheading flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] uppercase text-[#BC6C25] hover:text-[#0E3C2C]"
  >
                    <span>Esthetics &amp; Wellness</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </AppLink>
                  <div className="grid grid-cols-1 gap-1.5">
                    {SERVICE_MEGA_COLUMNS[1].items.map((service) => <AppLink
    key={service.label}
    to={service.to}
    onClick={() => setMobileOpen(false)}
    className="flex items-center justify-between py-1 text-xs text-[#283618] hover:text-[#0E3C2C]"
  >
                        <span>{service.label}</span>
                        <ArrowRight className="h-3 w-3 text-[#606C38]" aria-hidden="true" />
                      </AppLink>)}
                  </div>
                </div>

                <div className="border border-[#283618]/12 bg-[#FAF7EF] p-3.5 space-y-2">
                  <AppLink
    to={SERVICE_MEGA_COLUMNS[2].to}
    onClick={() => setMobileOpen(false)}
    className="font-subheading flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0E3C2C] hover:text-[#BC6C25]"
  >
                    <span>Sleep &amp; TMJ</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </AppLink>
                  <div className="grid grid-cols-1 gap-1.5">
                    {SERVICE_MEGA_COLUMNS[2].items.map((service) => <AppLink
    key={service.label}
    to={service.to}
    onClick={() => setMobileOpen(false)}
    className="flex items-center justify-between py-1 text-xs text-[#283618] hover:text-[#0E3C2C]"
  >
                        <span>{service.label}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#BC6C25]" aria-hidden="true" />
                      </AppLink>)}
                  </div>
                </div>

                <div className="font-subheading divide-y divide-[#283618]/12 text-[11px] font-medium tracking-[0.14em]">
                  {[
    { label: "OUR STORY", to: "/our-story" },
    { label: "MEET OUR TEAM", to: "/meet-our-team" },
    { label: "SERVICES", to: "/services" },
    { label: "SMILE GALLERY", to: "/smile-gallery" },
    { label: "NEW PATIENT JOURNEY", to: "/new-patient-journey" },
    { label: "TESTIMONIAL", to: "/testimonial" },
    { label: "BLOG", to: "/blog" },
    { label: "CONTACT & LOCATION", to: "/contact" }
  ].map((item) => <AppLink
    key={item.label}
    to={item.to}
    onClick={() => setMobileOpen(false)}
    className="flex items-center justify-between py-3 text-[#283618] hover:text-[#606C38]"
  >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#BC6C25]" aria-hidden="true" />
                    </AppLink>)}
                </div>

                <AppLink
    to="/contact"
    onClick={() => setMobileOpen(false)}
    className="btn-sama-pulse w-full gap-2"
  >
                  <span>BOOK NOW</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#DDA15E]" aria-hidden="true" />
                </AppLink>
              </div>
            </motion.div>}
        </AnimatePresence>
      </header>

      {
    /* Site Search Modal */
  }
      <AnimatePresence>
        {searchOpen && <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    role="dialog"
    aria-modal="true"
    aria-label="Search Natural Focus"
    className="fixed inset-0 z-50 flex items-start justify-center bg-[#0E3C2C]/70 p-4 pt-24 backdrop-blur-sm"
    onClick={() => setSearchOpen(false)}
  >
            <motion.div
    initial={{ opacity: 0, y: -14 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
    className="w-full max-w-xl bg-[#FEFAE0] border border-[#283618]/20 p-6 shadow-2xl"
    onClick={(e) => e.stopPropagation()}
  >
              <div className="flex items-center justify-between border-b border-[#283618]/15 pb-3">
                <div className="flex items-center gap-3 w-full">
                  <Search className="h-4 w-4 text-[#606C38] shrink-0" aria-hidden="true" />
                  <input
    type="search"
    autoFocus
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Search Natural Focus services, pages, or doctors..."
    className="w-full bg-transparent text-sm text-[#283618] placeholder:text-[#606C38]/70 focus:outline-none"
  />
                </div>
                <button
    type="button"
    onClick={() => setSearchOpen(false)}
    aria-label="Close search"
    className="ml-3 p-1 text-[#606C38] hover:text-[#283618] cursor-pointer"
  >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 max-h-80 overflow-y-auto divide-y divide-[#283618]/10">
                {filteredSearch.map((item) => <AppLink
    key={`${item.path}-${item.title}`}
    to={item.path}
    onClick={() => setSearchOpen(false)}
    className="flex w-full items-center justify-between gap-3 py-3 text-left hover:bg-white px-2.5 transition-colors cursor-pointer"
  >
                    <p className="font-editorial text-lg text-[#283618]">{item.title}</p>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#BC6C25] shrink-0" aria-hidden="true" />
                  </AppLink>)}
              </div>
            </motion.div>
          </motion.div>}
      </AnimatePresence>
    </>;
};
const SharedFooter = () => {
  return <>
      <footer className="bg-[#FEFAE0] pt-16 border-t border-[#283618]/15 text-[#283618]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12">
            {
    /* Official Logo + Signature Tagline + Intro + Social */
  }
            <div className="md:col-span-4">
              <AppLink to="/" className="inline-block">
                <img
    src={NATURAL_FOCUS_LOGO}
    alt="Natural Focus Dental, Esthetics & Wellness"
    className="h-12 w-auto object-contain"
  />
              </AppLink>

              <p className="mt-4 font-editorial italic text-sm text-[#0E3C2C]">
                Smile, Skin &amp; Sleep — Naturally.
              </p>
              <p className="mt-1 font-subheading text-[10px] tracking-[0.16em] uppercase text-[#606C38]">
                Integrated Dental • Airway • Face • Wellness
              </p>

              <p className="mt-3 text-xs leading-[1.75] text-[#424E2D]">
                Natural Focus connects dental care, airway and sleep health, facial function,
                esthetics, and wellness through a personalized approach.
              </p>

              <div className="mt-5 flex items-center gap-2">
                <AppLink
    to="https://www.facebook.com/NaturalFocusDental/"
    aria-label="Facebook"
    className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#606C38] text-[11px] font-semibold text-[#FEFAE0] hover:bg-[#0E3C2C] transition-colors"
  >
                  f
                </AppLink>
                <AppLink
    to="https://www.instagram.com/naturalfocusdental/"
    aria-label="Instagram"
    className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#606C38] text-[11px] font-semibold text-[#FEFAE0] hover:bg-[#0E3C2C] transition-colors"
  >
                  in
                </AppLink>
              </div>
            </div>

            {
    /* Quick Link */
  }
            <div className="md:col-span-2">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#0E3C2C]">
                Care Pathways
              </p>
              <div className="mt-2 h-[2px] w-8 bg-[#BC6C25]" />
              <ul className="mt-3.5 space-y-2 text-xs text-[#424E2D]">
                <li>
                  <AppLink to="/" className="hover:text-[#0E3C2C] transition-colors">
                    Home
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/dental" className="hover:text-[#0E3C2C] transition-colors">
                    Natural Focus Dental
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/sleep-tmj" className="hover:text-[#0E3C2C] transition-colors">
                    Natural Focus Sleep &amp; TMJ
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/esthetics-wellness" className="hover:text-[#0E3C2C] transition-colors">
                    Esthetics &amp; Wellness
                  </AppLink>
                </li>
                <li>
                  <AppLink to="https://naturalfocus.health/before-and-after/" className="hover:text-[#0E3C2C] transition-colors">
                    Before and After Gallery
                  </AppLink>
                </li>
              </ul>
            </div>

            {
    /* Others Link */
  }
            <div className="md:col-span-2">
              <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#0E3C2C]">
                Patient Guide
              </p>
              <div className="mt-2 h-[2px] w-8 bg-[#DDA15E]" />
              <ul className="mt-3.5 space-y-2 text-xs text-[#424E2D]">
                <li>
                  <AppLink to="/new-patient-journey" className="hover:text-[#0E3C2C] transition-colors">
                    New Patient Journey
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/contact" className="hover:text-[#0E3C2C] transition-colors">
                    Contact &amp; Location
                  </AppLink>
                </li>
                <li>
                  <AppLink to="https://naturalfocus.health/memberships/" className="hover:text-[#0E3C2C] transition-colors">
                    Memberships
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/our-story" className="hover:text-[#0E3C2C] transition-colors">
                    Our Story
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/meet-our-team" className="hover:text-[#0E3C2C] transition-colors">
                    Meet Our Team
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/blog" className="hover:text-[#0E3C2C] transition-colors">
                    Journal &amp; Blog
                  </AppLink>
                </li>
              </ul>
            </div>

            {
    /* Contact Us & Hours */
  }
            <div className="md:col-span-4 space-y-5 text-xs text-[#424E2D]">
              <div>
                <p className="font-semibold tracking-[0.08em] uppercase text-[#0E3C2C]">
                  Contact Us
                </p>
                <div className="mt-2 h-[2px] w-8 bg-[#BC6C25]" />
                <p className="mt-3">
                  <AppLink
    to="tel:+14692520522"
    className="font-semibold text-[#0E3C2C] hover:text-[#BC6C25] tabular-nums"
  >
                    (469) 252-0522
                  </AppLink>
                </p>
                <p className="mt-1.5 leading-relaxed">
                  3535 Victory Group Way, Suite 100,
                  <br />
                  Frisco, TX 75034
                </p>
              </div>

              <div>
                <p className="font-semibold tracking-[0.08em] uppercase text-[#0E3C2C]">
                  Natural Focus Hours
                </p>
                <p className="mt-1.5">Mon-Thurs: 7 a.m. to 3 p.m. Fri-Sun: Closed</p>
              </div>
            </div>
          </div>
        </div>

        {
    /* Evergreen Bottom Bar */
  }
        <div className="bg-[#0E3C2C] text-[#FEFAE0]/90 pt-5 pb-20">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[11px]">
            <div className="flex flex-wrap items-center gap-2">
              <AppLink to="/our-story" className="hover:text-[#DDA15E] transition-colors">
                Our Story
              </AppLink>
              <span aria-hidden="true" className="text-[#DDA15E]/60">|</span>
              <AppLink to="/meet-our-team" className="hover:text-[#DDA15E] transition-colors">
                Meet Our Team
              </AppLink>
              <span aria-hidden="true" className="text-[#DDA15E]/60">|</span>
              <AppLink to="/services" className="hover:text-[#DDA15E] transition-colors">
                Services
              </AppLink>
              <span aria-hidden="true" className="text-[#DDA15E]/60">|</span>
              <AppLink to="/testimonial" className="hover:text-[#DDA15E] transition-colors">
                Testimonial
              </AppLink>
              <span aria-hidden="true" className="text-[#DDA15E]/60">|</span>
              <AppLink to="/blog" className="hover:text-[#DDA15E] transition-colors">
                Blog
              </AppLink>
            </div>
            <p className="text-[#FEFAE0]/80">
              © 2026 Natural Focus Dental, Esthetics &amp; Wellness. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {
    /* Floating Bottom Action Pill Bar */
  }
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40">
        <div className="flex items-center gap-2 rounded-full border border-[#283618]/20 bg-[#FEFAE0] px-2.5 py-1.5 shadow-[0_12px_32px_rgba(14,60,44,0.18)]">
          <AppLink
    to="tel:+14692520522"
    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold tracking-[0.06em] text-[#283618] whitespace-nowrap shrink-0 hover:text-[#BC6C25] tabular-nums"
  >
            <Phone className="h-3 w-3 text-[#606C38]" aria-hidden="true" />
            <span>(469) 252-0522</span>
          </AppLink>
          <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse shrink-0"
  >
            BOOK NOW
          </AppLink>
        </div>
      </div>
    </>;
};
const PhotoPlaceholder = ({ label, aspectClass = "aspect-[4/3]", dark = false, className = "" }) => <div
  className={`relative flex items-center justify-center overflow-hidden border p-6 text-center ${aspectClass} ${dark ? "border-[#DDA15E]/20 bg-gradient-to-br from-[#0E3C2C] via-[#1C2F20] to-[#283618] text-[#FEFAE0]" : "border-[#283618]/14 bg-gradient-to-br from-[#FEFAE0] via-[#F7EED0] to-[#EDE2BE] text-[#606C38]"} ${className}`}
>
    <div className="flex flex-col items-center gap-2.5 max-w-[260px]">
      <BotanicalBalanceMark light={dark} className="h-4 w-14 opacity-75" />
      <span className="text-[11px] font-medium tracking-[0.08em] uppercase leading-relaxed">
        {label}
      </span>
    </div>
  </div>;
const SamaHero = ({
  kicker,
  title,
  subtitle,
  body,
  backgroundImage,
  imageClassName = "object-center",
  imagePosition = "background",
  imageFit = "cover",
  children
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0px", "26px"]);
  const isLeftSplit = Boolean(backgroundImage && imagePosition === "left");
  const isFullLeftBg = Boolean(backgroundImage && !isLeftSplit && imageFit === "full-left");
  const isFullBg = Boolean(backgroundImage && !isLeftSplit && (imageFit === "full" || imageFit === "full-left"));
  return <section
    ref={ref}
    className={`relative flex items-center justify-center overflow-hidden bg-[#0E3C2C] text-[#FEFAE0] pt-44 sm:pt-48 md:pt-56 pb-32 md:pb-36 ${isFullBg ? "min-h-[84vh] md:min-h-[92vh]" : "min-h-[72vh] md:min-h-[78vh]"}`}
  >
      {isFullBg ? <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
    className="absolute inset-0 bg-[#0E3C2C]"
  >
          <img
    src={backgroundImage}
    alt=""
    aria-hidden="true"
    className={`absolute inset-0 h-full w-full object-cover scale-105 opacity-30 ${isFullLeftBg ? "object-left" : "object-center"}`}
  />
          <img
    src={backgroundImage}
    alt={title}
    className={`relative h-full object-contain ${isFullLeftBg ? "w-full md:w-auto object-left md:[mask-image:linear-gradient(to_right,black_76%,transparent_100%)]" : "w-full object-center"}`}
  />
        </motion.div> : <motion.div
    style={{ y: bgY }}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
    className="absolute inset-0 bg-gradient-to-br from-[#0E3C2C] via-[#1B3322] to-[#283618] will-change-transform"
  >
          {backgroundImage && !isLeftSplit && <div className="animate-sanctuary-reel h-full w-full">
              <img
    src={backgroundImage}
    alt={title}
    referrerPolicy="no-referrer"
    className={`h-full w-full object-cover ${imageClassName}`}
  />
            </div>}
        </motion.div>}
      <div
    aria-hidden="true"
    className={`absolute inset-0 ${isFullLeftBg ? "bg-gradient-to-b from-[#0E3C2C]/78 via-[#283618]/52 to-[#0E3C2C]/78 md:bg-gradient-to-r md:from-[#0E3C2C]/28 md:via-[#283618]/62 md:to-[#0E3C2C]/88" : backgroundImage && !isLeftSplit ? "bg-gradient-to-b from-[#0E3C2C]/78 via-[#283618]/56 to-[#0E3C2C]/78" : "bg-[#0E3C2C]/25"}`}
  />
      <div
    aria-hidden="true"
    className={`absolute inset-0 ${isFullLeftBg ? "bg-gradient-to-b from-[#0E3C2C]/60 via-transparent to-[#283618]/40" : backgroundImage && !isLeftSplit ? "bg-[radial-gradient(ellipse_at_center,rgba(221,161,94,0.12)_0%,rgba(14,60,44,0.34)_75%)]" : "bg-[radial-gradient(circle_at_center,rgba(221,161,94,0.16),transparent_62%)]"}`}
  />

      {isLeftSplit ? <motion.div
    style={{ y: textY }}
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="relative z-10 mx-auto w-full max-w-[1280px] px-6 md:px-10 will-change-transform"
  >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#DDA15E]/30 bg-[#283618]/50 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <img
    src={backgroundImage}
    alt={title}
    className="block w-full aspect-[4/3] lg:aspect-[5/4] object-cover object-center"
  />
              </div>
            </div>

            <div className="lg:col-span-6 text-left drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
              {kicker && <p className="font-subheading text-[11px] font-medium tracking-[0.18em] text-[#DDA15E] mb-3.5 uppercase">
                  {kicker}
                </p>}
              <h1
    className="font-editorial font-medium leading-[1.1] text-[#FEFAE0] text-balance"
    style={{ fontSize: "clamp(2.25rem, 3.8vw, 3.5rem)" }}
  >
                {title}
              </h1>
              {subtitle && <p className="font-subheading mt-4 text-xs font-medium tracking-[0.15em] text-[#DDA15E] uppercase">
                  {subtitle}
                </p>}
              {body && <p className="mt-5 text-sm md:text-base leading-[1.78] text-[#FEFAE0]/92">
                  {body}
                </p>}
              {children && <div className="mt-8 flex flex-wrap items-center justify-start gap-3.5">
                  {children}
                </div>}
            </div>
          </div>
        </motion.div> : <motion.div
    style={{ y: textY }}
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    className="relative z-10 mx-auto max-w-[840px] px-6 text-center will-change-transform drop-shadow-[0_2px_12px_rgba(0,0,0,0.4)]"
  >
          {kicker && <p className="font-subheading text-[11px] font-medium tracking-[0.18em] text-[#DDA15E] mb-3.5 uppercase">
              {kicker}
            </p>}
          <h1
    className="font-editorial font-medium leading-[1.1] text-[#FEFAE0] text-balance"
    style={{ fontSize: "clamp(2.35rem, 4.2vw, 3.8rem)" }}
  >
            {title}
          </h1>
          {subtitle && <p className="font-subheading mt-4 text-xs font-medium tracking-[0.15em] text-[#DDA15E] uppercase">
              {subtitle}
            </p>}
          {body && <p className="mx-auto mt-5 max-w-[680px] text-sm md:text-base leading-[1.78] text-[#FEFAE0]/92">
              {body}
            </p>}
          {children && <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              {children}
            </div>}
        </motion.div>}
    </section>;
};
const FiveBadgeStrip = () => <div className="flex w-full items-center justify-center">
    <img
  src="/assets/aistudio/image_5b617085.png"
  alt="DFW child MOM APPROVED 2025 Yu Ting Wang DDS, SMART Safe Mercury Amalgam Removal Technique IAOMT, HDA Holistic Dental Association, FRISCO Serving Frisco Families Since 2017, DFW child MOM APPROVED 2025 Yi Chen DMD"
  loading="lazy"
  className="w-full max-w-[1280px] h-auto object-contain block mix-blend-multiply"
/>
  </div>;
const SamaAccordion = ({ items }) => {
  const [openIdx, setOpenIdx] = useState(0);
  return <div className="border border-[#283618]/18 bg-[#FEFAE0] p-3 md:p-5 space-y-2.5">
      {items.map((item, idx) => {
    const isOpen = openIdx === idx;
    return <div
      key={item.question}
      className={`border transition-colors ${isOpen ? "border-[#0E3C2C]/30 bg-white shadow-[0_8px_24px_rgba(14,60,44,0.06)]" : "border-[#283618]/14 bg-white/75"}`}
    >
            <button
      type="button"
      aria-expanded={isOpen}
      onClick={() => setOpenIdx(isOpen ? null : idx)}
      className="flex w-full items-center gap-3.5 px-5 py-4 text-left cursor-pointer"
    >
              <span
      aria-hidden="true"
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${isOpen ? "border-[#0E3C2C] bg-[#0E3C2C] text-[#FEFAE0]" : "border-[#606C38]/40 text-[#606C38]"}`}
    >
                {isOpen ? <Minus className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
              </span>
              <span className="text-xs md:text-sm font-medium text-[#283618]">{item.question}</span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="overflow-hidden"
    >
                  <div className="px-13 pb-5 text-xs md:text-sm leading-[1.78] text-[#424E2D] whitespace-pre-line">
                    {item.answer}
                  </div>
                </motion.div>}
            </AnimatePresence>
          </div>;
  })}
    </div>;
};
export {
  FiveBadgeStrip,
  PhotoPlaceholder,
  SamaAccordion,
  SamaHero,
  SharedFooter,
  SharedHeader
};

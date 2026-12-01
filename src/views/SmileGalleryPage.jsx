'use client';

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { SamaAccordion, SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
import {
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
} from "../components/ScrollPopCard";
const GALLERY_CARDS = [
  {
    category: "Dental",
    title: "RESTORING LITTLE SMILES",
    subtitle: "NATURAL PEDIATRIC REHAB",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website.png"
  },
  {
    category: "Dental",
    title: "PEDIATRIC ANTERIOR CASE",
    labels: "PRE-OP X-RAY / BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-1.png"
  },
  {
    category: "Dental",
    title: "ICON TREATMENT:",
    subtitle: "A GENTLE WAY TO FADE WHITE MARKS",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-2.png"
  },
  {
    category: "Dental",
    title: "ICON TREATMENT",
    subtitle: "A GENTLE WAY TO FADE WHITE MARKS",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-3.png"
  },
  {
    category: "Dental",
    title: "TONGUE TIE RELEASE",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-18.png"
  },
  {
    category: "Dental",
    title: "PERIODONTAL THERAPY",
    subtitle: "REMOVING HARMFUL BUILDUP FOR HEALTHIER GUMS & LONG TERM RESULTS",
    labels: "CASE 1, BEFORE / AFTER, CASE 2, BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-17.png"
  },
  {
    category: "Dental",
    title: "PERIODONTAL THERAPY",
    subtitle: "SCALING & ROOT PLANING (SRP)",
    labels: "BEFORE / BEFORE / AFTER / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-16.png"
  },
  {
    category: "Dental",
    title: "ALIGNER TREATMENT",
    subtitle: "GUIDING A HEALTHIER, MORE BALANCED SMILE",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-5.png"
  },
  {
    category: "Dental",
    title: "BEYOND STRAIGHT TEETH",
    subtitle: "EXPANDING AIRWAY + ADVANCING THE LOWER JAW",
    labels: "BEFORE / AFTER, Narrow Airway",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-4.png"
  },
  {
    category: "Dental",
    title: "CHAIRSIDE VENEER CASE",
    subtitle: "A CONFIDENCE-BOOSTING SMILE TRANSFORMATION",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-7.png"
  },
  {
    category: "Dental",
    title: "CHAIRSIDE VENEER CASE",
    subtitle: "A CONFIDENCE-BOOSTING SMILE TRANSFORMATION",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-6.png"
  },
  {
    category: "Dental",
    title: "UPPER SMILE MAKEOVER",
    subtitle: "METAL-FREE CERAMIC IMPLANT + CERAMIC CROWNS",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-9.png"
  },
  {
    category: "Dental",
    title: "FULL MOUTH REHABILITATION",
    subtitle: "A NATURAL SMILE TRANSFORMATION",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/Website-8.png"
  },
  {
    category: "Esthetics Wellness",
    title: "EMFACE TREATMENT",
    series: "SERIES OF 4",
    subtitle: "Natural Muscle Boost + Natural Lift",
    labels: "FRONT BEFORE / FRONT AFTER / SIDE BEFORE / SIDE AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/08/11-scaled.png"
  },
  {
    category: "Esthetics Wellness",
    title: "NOUVADERM LASER + EMFACE",
    subtitle: "Natural Lift + Muscle Toning + Pigment & Texture Enhancement",
    labels: "FRONT BEFORE / FRONT AFTER / SIDE BEFORE / SIDE AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/08/12-scaled.png"
  },
  {
    category: "Esthetics Wellness",
    title: "HAIR WELLNESS",
    subtitle: "PLANT-BASED EXOSOME SERUM + NOUVADERM LASER",
    labels: "BEFORE / AFTER",
    note: "How the laser helps: NOUVADerm laser gently creates microchannels and helps revitalize the scalp, allowing the plant-based exosome serum to absorb more effectively where support is needed.",
    image: "https://naturalfocus.health/wp-content/uploads/2026/08/13-scaled.png"
  },
  {
    category: "Esthetics Wellness",
    title: "HAIR WELLNESS",
    subtitle: "PLANT-BASED EXOSOME SERUM + NOUVADERM LASER",
    labels: "CASE 1, BEFORE / AFTER, CASE 2, BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/08/14-scaled.png"
  },
  {
    category: "Esthetics Wellness",
    title: "PLADUO PRO",
    subtitle: "ARGON PLASMA TECHNOLOGY FOR ACNE SUPPORT",
    labels: "BEFORE / 1 WEEK AFTER",
    note: "How it helps: Argon plasma technology helps reduce acne causing bacteria, calm inflammation, and support clearer skin \u2014 without antibiotics, Accutane, or harsh chemicals.",
    image: "https://naturalfocus.health/wp-content/uploads/2026/08/15-scaled.png"
  },
  {
    category: "Esthetics Wellness",
    title: "PLADUO PRO",
    subtitle: "ARGON PLASMA TECHNOLOGY FOR ACNE SUPPORT",
    labels: "BEFORE / AFTER",
    image: "https://naturalfocus.health/wp-content/uploads/2026/08/16-scaled.png"
  }
];
const GALLERY_FAQS = [
  {
    question: "ARE THE BEFORE AND AFTER PHOTOS OF ACTUAL PATIENTS?",
    answer: "Yes! Every photo in our gallery features a real patient who has been treated at our practice. We\u2019re truly grateful for the trust each patient places in our team and honored to be part of their transformation journey. Every story is unique, and we hope these results inspire you to imagine what may be possible for your own journey with Natural Focus."
  },
  {
    question: "IF I SEE A RESULT I LOVE IN THE GALLERY, CAN I REQUEST THE SAME TREATMENT?",
    answer: "Absolutely! If a specific before and after photo inspires you, please point it out during your consultation. Our team will review the procedures used to achieve those results and help determine if a similar approach is the right fit for your unique goals."
  },
  {
    question: "HOW DO I FIND OUT WHAT IS RIGHT FOR ME?",
    answer: "Start with a consultation. We\u2019ll listen to your concerns, evaluate your needs, and explain the options that may help you reach your goals while keeping your results natural and personalized."
  },
  {
    question: 'DO YOU OFFER CONSULTATIONS TO DISCUSS MY OWN "BEFORE AND AFTER" GOALS?',
    answer: "Yes, we offer comprehensive consultations for all of our dental, esthetic, and wellness services. We will discuss your concerns, evaluate your needs, and create a customized treatment plan designed specifically for you."
  },
  {
    question: "WHAT IS ICON THERAPY?",
    answer: "ICON therapy is a revolutionary, minimally invasive treatment used to effectively treat white spot lesions on teeth. These white spots can be caused by fluorosis, trauma, or demineralization (often seen after braces are removed).\nThe best part about ICON therapy is that it requires no drilling or anesthesia. It works by using a specialized, BPA-free resin material that penetrates the porous white spot, blending it seamlessly with your natural tooth color and strengthening the enamel in the process. It is a quick, safe, and highly effective way to restore an even, beautiful smile."
  },
  {
    question: "HOW MANY TREATMENT SESSIONS DID IT TAKE TO ACHIEVE THE ESTHETIC RESULTS SHOWN?",
    answer: "Every transformation is different. Some treatments may create noticeable improvement after just one session, while others work best as a series to gradually build and optimize results. Your overall health, skin condition, goals, and lifestyle can all influence your outcome. Just as importantly, maintaining your results is an ongoing journey\u2014healthy habits, skincare, nutrition, and recommended maintenance treatments can all help your results last. We\u2019ll create a personalized plan and timeline based on what works best for you."
  },
  {
    question: "DO THESE TREATMENTS HELP WITH FUNCTIONAL CONCERNS, OR ARE THEY JUST COSMETIC?",
    answer: "Both. At Natural Focus, we look beyond just how things look. In dentistry, we consider areas like bite, airway, jaw function, sleep, and long-term oral health. In esthetics and wellness, we choose treatments that may support not only appearance, but also skin health, muscle function, and overall wellness.\nFor example, the laser technologies we use for skin rejuvenation have also been studied for improving significant sun-damaged and precancerous skin changes. Our goal is to choose treatments thoughtfully\u2014supporting health, function, and natural-looking results together."
  }
];
const SmileGalleryPage = () => {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(null);
  const visibleCards = filter === "All" ? GALLERY_CARDS : GALLERY_CARDS.filter((card) => card.category === filter);
  const tabs = [
    { label: "All", count: GALLERY_CARDS.length },
    { label: "Dental", count: GALLERY_CARDS.filter((c) => c.category === "Dental").length },
    {
      label: "Esthetics Wellness",
      count: GALLERY_CARDS.filter((c) => c.category === "Esthetics Wellness").length
    }
  ];
  useEffect(() => {
    setActiveIndex(null);
  }, [filter]);
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveIndex(null);
      } else if (e.key === "ArrowRight") {
        setActiveIndex(
          (prev) => prev === null ? null : (prev + 1) % visibleCards.length
        );
      } else if (e.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => prev === null ? null : (prev - 1 + visibleCards.length) % visibleCards.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, visibleCards.length]);
  const activeCard = activeIndex !== null ? visibleCards[activeIndex] : null;
  return <div>
      {
    /* Hero section */
  }
      <SamaHero
    kicker="DENTAL • ESTHETICS & WELLNESS • TRANSFORMATIONS"
    title="Smile Gallery"
    body="Explore real patient transformations across biologic dentistry, pediatric airway growth, facial muscle toning, hair wellness, and skin renewal."
    backgroundImage="https://naturalfocus.health/wp-content/uploads/2026/08/pexels-photo-39144834-39144834-scaled.jpg"
  >
        <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
          Schedule A Consultation
        </AppLink>
      </SamaHero>

      {
    /* Overlapping White Curtain with Brand Kit Filter & Clinical Grid */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-16 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          {
    /* Header & Segmented Editorial Filter Bar */
  }
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#283618]/12 pb-8">
            <div className="space-y-2">
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
                BEFORE &amp; AFTER ARCHIVE
              </p>
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.75rem, 2.8vw, 2.5rem)" }}
  >
                Real Cases. Natural Confidence.
              </h2>
            </div>

            <div
    role="tablist"
    aria-label="Filter gallery cases"
    className="flex flex-wrap items-center gap-2 rounded-2xl bg-[#FEFAE0] p-1.5 shadow-[0_10px_28px_-10px_rgba(14,60,44,0.08)]"
  >
              {tabs.map((tab) => {
    const active = filter === tab.label;
    return <button
      key={tab.label}
      type="button"
      role="tab"
      aria-selected={active}
      onClick={() => setFilter(tab.label)}
      className={`relative inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${active ? "bg-[#0E3C2C] text-[#FEFAE0]" : "text-[#424E2D] hover:text-[#0E3C2C]"}`}
    >
                    <span>{tab.label}</span>
                    <span
      className={`tabular-nums text-[10px] ${active ? "text-[#DDA15E]" : "text-[#606C38]"}`}
    >
                      ({tab.count})
                    </span>
                  </button>;
  })}
            </div>
          </div>

          {
    /* Gallery Cards */
  }
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleCards.map((card, idx) => <ScrollPopCard
    key={`${card.title}-${card.image}`}
    staggerIndex={idx % 3}
    className={`flex flex-col justify-between ${PEACEFUL_CARD_SURFACE}`}
  >
                <button
    type="button"
    onClick={() => setActiveIndex(idx)}
    aria-label={`Inspect ${card.title} before and after case`}
    className="relative z-10 block aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#FEFAE0] to-[#EFE6C5] cursor-pointer text-left"
  >
                  <img
    src={card.image}
    alt={`${card.title}${card.subtitle ? ` \u2014 ${card.subtitle}` : ""}`}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-600 ease-out group-hover:scale-[1.03]"
  />
                  <span
    aria-hidden="true"
    className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0E3C2C]/88 text-[#FEFAE0] opacity-0 transition-opacity duration-250 group-hover:opacity-100"
  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <p className="font-subheading text-[10px] font-semibold tracking-[0.16em] uppercase text-[#606C38]">
                        {card.category}
                        {card.series && <>
                            <span aria-hidden="true" className="text-[#BC6C25]"> · </span>
                            <span>{card.series}</span>
                          </>}
                      </p>
                      <BotanicalBalanceMark className="h-3.5 w-12 opacity-70 shrink-0" />
                    </div>

                    <h3 className="font-editorial text-xl md:text-2xl font-medium text-[#283618] leading-snug">
                      {card.title}
                    </h3>

                    {card.subtitle && <p className="mt-1.5 text-xs font-medium tracking-[0.04em] text-[#424E2D] leading-relaxed">
                        {card.subtitle}
                      </p>}

                    {card.note && <p className="mt-3 text-xs leading-[1.65] text-[#424E2D]">
                        {card.note}
                      </p>}
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#283618]/10 flex items-center justify-between gap-3">
                    <span className="text-[10px] tracking-[0.1em] uppercase text-[#606C38] truncate">
                      {card.labels}
                    </span>
                    <button
    type="button"
    onClick={() => setActiveIndex(idx)}
    className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#BC6C25] hover:text-[#0E3C2C] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
  >
                      Inspect
                    </button>
                  </div>
                </div>
              </ScrollPopCard>)}
          </div>
        </div>
      </section>

      {
    /* Gallery FAQs (Warm Ivory Canvas) */
  }
      <section className="bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[900px] px-6 md:px-10">
          <div className="mb-10 text-center">
            <OralSystemicEmblem className="mx-auto h-10 w-32 mb-4" />
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
              Gallery FAQs
            </h2>
          </div>

          <SamaAccordion items={GALLERY_FAQS} />
        </div>
      </section>

      {
    /* Bottom Olive Consultation Strip */
  }
      <section className="bg-[#606C38] py-20">
        <div className="mx-auto max-w-[760px] px-6 text-center space-y-5">
          <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
            See a Result You Love?
          </h2>
          <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/92">
            Schedule a personalized consultation to discuss your dental, facial wellness, or aesthetic goals with our team.
          </p>
          <div className="pt-2">
            <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
              SCHEDULE A CONSULTATION
            </AppLink>
          </div>
        </div>
      </section>

      {
    /* Fullscreen Case Lightbox Modal */
  }
      <AnimatePresence>
        {activeCard && activeIndex !== null && <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.22 }}
    role="dialog"
    aria-modal="true"
    aria-label={activeCard.title}
    onClick={() => setActiveIndex(null)}
    className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E3C2C]/92 p-4 md:p-8 backdrop-blur-sm"
  >
            <motion.div
    initial={{ opacity: 0, scale: 0.96, y: 10 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.97, y: 6 }}
    transition={{ duration: 0.28, ease: easeSanctuary }}
    onClick={(e) => e.stopPropagation()}
    className="relative w-full max-w-4xl rounded-2xl md:rounded-3xl bg-white shadow-2xl overflow-hidden"
  >
              <div className="flex items-center justify-between gap-4 border-b border-[#283618]/10 px-6 py-4 bg-[#FEFAE0]">
                <div className="flex items-center gap-3 text-[11px] font-subheading tracking-[0.16em] uppercase text-[#606C38]">
                  <span>{activeCard.category}</span>
                  <span aria-hidden="true" className="text-[#BC6C25]">·</span>
                  <span className="tabular-nums text-[#283618]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(visibleCards.length).padStart(2, "0")}
                  </span>
                </div>
                <button
    type="button"
    onClick={() => setActiveIndex(null)}
    aria-label="Close case preview"
    className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#283618] hover:bg-[#0E3C2C] hover:text-[#FEFAE0] transition-colors cursor-pointer"
  >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative flex items-center justify-center bg-[#FEFAE0]/60">
                <img
    src={activeCard.image}
    alt={activeCard.title}
    decoding="async"
    referrerPolicy="no-referrer"
    className="max-h-[62vh] w-full object-contain"
  />

                {visibleCards.length > 1 && <>
                    <button
    type="button"
    onClick={() => setActiveIndex(
      (activeIndex - 1 + visibleCards.length) % visibleCards.length
    )}
    aria-label="Previous case"
    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-[#283618]/20 bg-white/95 text-[#283618] shadow-md hover:bg-[#0E3C2C] hover:text-[#FEFAE0] transition-colors cursor-pointer"
  >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
    type="button"
    onClick={() => setActiveIndex((activeIndex + 1) % visibleCards.length)}
    aria-label="Next case"
    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center border border-[#283618]/20 bg-white/95 text-[#283618] shadow-md hover:bg-[#0E3C2C] hover:text-[#FEFAE0] transition-colors cursor-pointer"
  >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#283618]/12 bg-white px-6 py-5">
                <div className="space-y-1">
                  <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                    {activeCard.title}
                    {activeCard.series ? ` (${activeCard.series})` : ""}
                  </h3>
                  {activeCard.subtitle && <p className="text-xs font-medium tracking-[0.04em] text-[#424E2D]">
                      {activeCard.subtitle}
                    </p>}
                  {activeCard.note && <p className="text-xs text-[#424E2D] pt-1 max-w-2xl leading-relaxed">
                      {activeCard.note}
                    </p>}
                </div>

                <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse shrink-0"
  >
                  Book Consultation
                </AppLink>
              </div>
            </motion.div>
          </motion.div>}
      </AnimatePresence>
    </div>;
};
export {
  SmileGalleryPage
};

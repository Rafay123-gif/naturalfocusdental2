'use client';

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { PhotoPlaceholder, SamaAccordion, SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
import {
  ESTHETICS_SERVICES
} from "../data/estheticsServices";
const estheticsSanctuaryBg = "/assets/images/esthetics_sanctuary_bg_1795452836688.jpg";
import {
  EVERGREEN_CARD_SURFACE,
  PEACEFUL_CARD_DARK_SECTION_SURFACE,
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
} from "../components/ScrollPopCard";
const GOAL_FILTERS = [
  "All Tools",
  "Skin Renewal",
  "Facial Foundation",
  "Hair & Scalp",
  "Strength & Function",
  "Recovery & Maintenance"
];
const ResilientEstheticsPhoto = ({ src, alt, aspectClass = "aspect-[4/3]", className = "", dark = false }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <PhotoPlaceholder label={alt} aspectClass={aspectClass} dark={dark} />;
  }
  return <div
    className={`overflow-hidden rounded-xl md:rounded-2xl ${dark ? "bg-[#0B2E22]" : "bg-[#FAF8F1]"} ${aspectClass} w-full shadow-[0_18px_45px_rgba(14,60,44,0.1)]`}
  >
      <img
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    onError={() => setFailed(true)}
    className={`h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] ${className}`}
  />
    </div>;
};
const EstheticsServiceDetailPage = ({
  service
}) => {
  const [goalFilter, setGoalFilter] = useState("All Tools");
  const scrollToSection = (index) => {
    if (service.libraryItems && service.libraryItems.length > 0) {
      const libEl = document.getElementById("esthetics-technology-library");
      if (libEl) {
        const y = libEl.getBoundingClientRect().top + window.scrollY - 108;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
      return;
    }
    const targetId = `esthetics-feature-${Math.min(index, Math.max(0, service.features.length - 1))}`;
    const el = document.getElementById(targetId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 108;
      window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
    }
  };
  const filteredLibraryItems = service.libraryItems ? goalFilter === "All Tools" ? service.libraryItems : service.libraryItems.filter((item) => item.goals.includes(goalFilter)) : [];
  return <div>
      {
    /* 1. Hero Section */
  }
      <SamaHero
    kicker={service.kicker}
    title={service.title}
    subtitle={service.subtitle}
    body={service.heroDescription}
    backgroundImage={service.heroImage}
    imagePosition="left"
  >
        <AppLink to={FLEXBOOK_URL} className="btn-sama-pulse">
          <span>BOOK A COMPLIMENTARY CONSULT</span>
          <ArrowUpRight className="ml-2 h-3.5 w-3.5 text-[#DDA15E]" aria-hidden="true" />
        </AppLink>
        <AppLink
    to="/esthetics-wellness"
    className="inline-flex items-center gap-2 rounded-full border border-[#FEFAE0]/35 px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FEFAE0] whitespace-nowrap shrink-0 transition-colors duration-300 hover:border-[#DDA15E] hover:text-[#DDA15E]"
  >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>ALL ESTHETICS &amp; WELLNESS</span>
        </AppLink>
      </SamaHero>

      {
    /* 2. Overlapping Off-White Curtain: Overview & Interactive Focus Index */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-20 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-14 pb-8 border-b border-[#283618]/12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <OralSystemicEmblem className="h-7 w-20 shrink-0 opacity-85" />
              <span className="font-subheading text-[11px] font-semibold tracking-[0.16em] uppercase text-[#606C38]">
                Treatment Highlights
              </span>
            </div>

            <nav aria-label="Esthetics highlights" className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
              {service.exploreTopics.map((topic, idx) => <button
    key={topic}
    type="button"
    onClick={() => scrollToSection(idx)}
    className="group inline-flex items-center gap-2 text-xs md:text-[13px] font-medium text-[#283618] border-b border-transparent hover:border-[#BC6C25] hover:text-[#0E3C2C] py-1 transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
  >
                  <span className="font-editorial text-[#BC6C25] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{topic}</span>
                </button>)}
            </nav>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, ease: easeSanctuary }}
    className="lg:col-span-6 space-y-5"
  >
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#BC6C25]">
                {service.introSection.eyebrow}
              </p>
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.7rem)" }}
  >
                {service.introSection.heading}
              </h2>
              <div className="flex items-center gap-1.5">
                <span className="h-[2px] w-12 bg-[#606C38]" />
                <span className="h-[2px] w-3 bg-[#BC6C25]" />
              </div>

              <div className="space-y-4 text-sm md:text-base leading-[1.82] text-[#424E2D]">
                {service.introSection.paragraphs.map((para) => <p key={para.slice(0, 42)}>{para}</p>)}
              </div>

              {service.introSection.callout && <div className="mt-4 rounded-2xl bg-[#FEFAE0] p-5 md:p-6 shadow-[0_12px_30px_-10px_rgba(14,60,44,0.08)]">
                  <p className="font-editorial italic text-base md:text-lg leading-[1.6] text-[#0E3C2C]">
                    “{service.introSection.callout}”
                  </p>
                </div>}
            </motion.div>

            <motion.div
    initial={{ opacity: 0, scale: 0.98 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, delay: 0.08, ease: easeSanctuary }}
    className="lg:col-span-6"
  >
              <ResilientEstheticsPhoto
    src={service.introSection.image}
    alt={service.introSection.imageAlt}
    aspectClass="aspect-[4/3]"
  />
            </motion.div>
          </div>
        </div>
      </section>

      {
    /* 3. Either Interactive Technology & Skincare Library OR Alternating Treatment Feature Cards */
  }
      <section
    id="esthetics-technology-library"
    className="relative overflow-hidden bg-[#FEFAE0] py-20 md:py-28 border-b border-[#283618]/12"
  >
        <img
    src={estheticsSanctuaryBg}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-16"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FEFAE0]/94 via-[#FEFAE0]/86 to-[#FEFAE0]/94"
  />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[760px] space-y-3">
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
                NATURAL FOCUS ESTHETICS &amp; WELLNESS
              </p>
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                {service.featuresHeading}
              </h2>
              <p className="text-sm md:text-base leading-[1.78] text-[#424E2D]">
                {service.featuresSubheading}
              </p>
            </div>
            <BotanicalBalanceMark className="h-6 w-24 opacity-80 shrink-0" />
          </div>

          {service.libraryItems && service.libraryItems.length > 0 ? <div>
              {
    /* Interactive Goal Filter Controls */
  }
              <div
    role="tablist"
    aria-label="Filter wellness technology by goal"
    className="mb-10 flex flex-wrap items-center gap-2 rounded-2xl bg-[#FAF7EF] p-2 shadow-[0_12px_30px_-10px_rgba(14,60,44,0.08)]"
  >
                {GOAL_FILTERS.map((goal) => {
    const active = goalFilter === goal;
    return <button
      key={goal}
      type="button"
      role="tab"
      aria-selected={active}
      onClick={() => setGoalFilter(goal)}
      className={`rounded-xl px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 ${active ? "bg-[#0E3C2C] text-[#FEFAE0]" : "text-[#424E2D] hover:bg-white hover:text-[#0E3C2C]"}`}
    >
                      {goal}
                    </button>;
  })}
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredLibraryItems.map((item, idx) => <ScrollPopCard
    key={item.id}
    staggerIndex={idx % 3}
    className={`flex flex-col justify-between ${PEACEFUL_CARD_SURFACE}`}
  >
                    <div className="relative z-10">
                      <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                        <img
    src={item.image}
    alt={item.name}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
  />
                      </div>

                      <div className="p-7 space-y-4">
                        <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#606C38]">
                          <span>{item.kind}</span>
                          <span className="font-editorial text-sm font-medium text-[#BC6C25] tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="font-editorial text-2xl font-medium text-[#283618] leading-snug">
                          {item.name}
                        </h3>

                        <div className="space-y-3 text-xs md:text-[13px] leading-[1.72] text-[#424E2D]">
                          <p>
                            <strong className="font-semibold text-[#0E3C2C]">Best Known For: </strong>
                            {item.bestKnownFor}
                          </p>
                          <p>
                            <strong className="font-semibold text-[#0E3C2C]">How It Works: </strong>
                            {item.howItWorks}
                          </p>
                          <p>
                            <strong className="font-semibold text-[#0E3C2C]">How It Fits: </strong>
                            {item.differenceOrFit}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 px-7 pb-6 pt-4 border-t border-[#283618]/10 text-[11px] font-medium text-[#535E3E] flex flex-wrap items-center gap-x-2 gap-y-1">
                      {item.goals.map((g, gIdx) => <React.Fragment key={g}>
                          {gIdx > 0 && <span aria-hidden="true">·</span>}
                          <span>{g}</span>
                        </React.Fragment>)}
                    </div>
                  </ScrollPopCard>)}
              </div>
            </div> : <div className="space-y-12 md:space-y-16">
              {service.features.map((feat, idx) => {
    const reversed = idx % 2 === 1;
    return <ScrollPopCard
      key={feat.title}
      id={`esthetics-feature-${idx}`}
      verticalStack
      className={`grid grid-cols-1 gap-8 lg:gap-12 lg:grid-cols-12 lg:items-center p-6 sm:p-8 lg:p-10 ${PEACEFUL_CARD_SURFACE}`}
    >
                    <div className={`relative z-10 lg:col-span-5 ${reversed ? "lg:order-2" : ""}`}>
                      <ResilientEstheticsPhoto
      src={feat.image}
      alt={feat.imageAlt}
      aspectClass="aspect-[16/11]"
    />
                    </div>

                    <div className={`relative z-10 lg:col-span-7 space-y-4 ${reversed ? "lg:order-1" : ""}`}>
                      <div className="flex items-center justify-between gap-4 border-b border-[#283618]/10 pb-3">
                        <span className="font-subheading text-[10px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
                          {feat.eyebrow || "MODALITY DETAIL"}
                        </span>
                        <span className="font-editorial text-lg font-medium text-[#BC6C25] tabular-nums">
                          {feat.number}
                        </span>
                      </div>

                      <h3 className="font-editorial text-2xl md:text-3xl font-medium text-[#283618] leading-snug">
                        {feat.title}
                      </h3>

                      <p className="text-sm md:text-base leading-[1.82] text-[#424E2D]">
                        {feat.summary}
                      </p>

                      {feat.bullets && feat.bullets.length > 0 && <ul className="space-y-2.5 pt-2">
                          {feat.bullets.map((bullet) => <li
      key={bullet}
      className="flex items-start gap-2.5 text-xs md:text-sm leading-[1.7] text-[#283618]"
    >
                              <CheckCircle2
      className="h-4 w-4 text-[#606C38] shrink-0 mt-0.5"
      aria-hidden="true"
    />
                              <span>{bullet}</span>
                            </li>)}
                        </ul>}

                      {feat.note && <p className="pt-3 border-t border-[#283618]/10 text-xs md:text-sm italic leading-[1.7] text-[#535E3E]">
                          {feat.note}
                        </p>}
                    </div>
                  </ScrollPopCard>;
  })}
            </div>}
        </div>
      </section>

      {
    /* 4. Evergreen Clinical Plan & Considerations Band */
  }
      <section className="relative overflow-hidden bg-[#0E3C2C] text-[#FEFAE0] py-20 md:py-24 border-b border-[#DDA15E]/20">
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(221,161,94,0.12),transparent_55%)]"
  />
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[740px] space-y-3">
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DDA15E]">
                {service.protocolSection.eyebrow}
              </p>
              <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.7rem)" }}
  >
                {service.protocolSection.heading}
              </h2>
              <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/84">
                {service.protocolSection.description}
              </p>
            </div>
            <BotanicalBalanceMark light className="h-6 w-24 opacity-80 shrink-0" />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.protocolSection.items.map((item, idx) => <ScrollPopCard
    key={item.title}
    staggerIndex={idx % 4}
    darkSection
    className="rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#0E3C2C]/92 to-[#09281D]/96 p-7 shadow-[0_18px_46px_-12px_rgba(7,26,18,0.34)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.38),0_20px_48px_-10px_rgba(7,26,18,0.42)] transition-shadow duration-500 overflow-hidden flex flex-col justify-between"
  >
                <div className="relative z-10">
                  <span className="font-editorial text-2xl font-medium text-[#DDA15E] tabular-nums">
                    {item.step}
                  </span>
                  <div className="mt-3 mb-4 h-px w-full bg-[#DDA15E]/20" />
                  <h3 className="font-editorial text-xl font-medium text-[#FEFAE0] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-xs md:text-sm leading-[1.78] text-[#FEFAE0]/82">
                    {item.detail}
                  </p>
                </div>
              </ScrollPopCard>)}
          </div>

          {service.considerationsSection && <div className="mt-14 pt-12 border-t border-[#DDA15E]/22">
              <div className="mb-8 max-w-[740px] space-y-2">
                <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DDA15E]">
                  {service.considerationsSection.eyebrow}
                </p>
                <h3
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.15]"
    style={{ fontSize: "clamp(1.6rem, 2.4vw, 2.15rem)" }}
  >
                  {service.considerationsSection.heading}
                </h3>
                <p className="text-xs md:text-sm leading-[1.8] text-[#FEFAE0]/82">
                  {service.considerationsSection.description}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {service.considerationsSection.items.map((choice, idx) => <ScrollPopCard
    key={choice.title}
    staggerIndex={idx % 3}
    darkSection
    className="rounded-2xl md:rounded-3xl bg-[#283618]/80 p-6 md:p-7 space-y-2.5 shadow-[0_18px_46px_-12px_rgba(7,26,18,0.3)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.36),0_20px_48px_-10px_rgba(7,26,18,0.4)] transition-shadow duration-500 overflow-hidden"
  >
                    <div className="relative z-10 space-y-2.5">
                      <h4 className="font-editorial text-xl font-medium text-[#FEFAE0]">
                        {choice.title}
                      </h4>
                      <p className="text-xs md:text-sm leading-[1.75] text-[#FEFAE0]/82">
                        {choice.detail}
                      </p>
                    </div>
                  </ScrollPopCard>)}
              </div>
            </div>}
        </div>
      </section>

      {
    /* 5. FAQs */
  }
      <section className="bg-[#FAF7EF] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[920px] px-6 md:px-10">
          <div className="mb-10 text-center space-y-2.5">
            <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
              COMMON QUESTIONS
            </p>
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.85rem, 2.8vw, 2.55rem)" }}
  >
              {service.navLabel} FAQs
            </h2>
          </div>

          <SamaAccordion items={service.faqs} />
        </div>
      </section>

      {
    /* 6. Explore All Esthetics & Wellness Services */
  }
      <section className="bg-[#606C38] py-20 text-[#FEFAE0]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10 pb-8 border-b border-[#FEFAE0]/20">
            <div className="space-y-2 max-w-[680px]">
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DDA15E]">
                EXPLORE ESTHETICS &amp; WELLNESS
              </p>
              <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.75rem, 2.7vw, 2.4rem)" }}
  >
                Explore All Esthetics &amp; Wellness Modalities
              </h2>
            </div>

            <AppLink to={FLEXBOOK_URL} className="btn-sama-pulse shrink-0">
              <span>BOOK WELLNESS CONSULT</span>
              <ArrowUpRight className="ml-2 h-3.5 w-3.5 text-[#DDA15E]" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ESTHETICS_SERVICES.map((item, idx) => {
    const isCurrent = item.slug === service.slug;
    return <ScrollPopCard
      key={item.slug}
      staggerIndex={idx % 3}
      darkSection
      className={isCurrent ? EVERGREEN_CARD_SURFACE : PEACEFUL_CARD_DARK_SECTION_SURFACE}
    >
                  <AppLink
      to={`/${item.slug}`}
      className="relative z-10 flex h-full items-center justify-between gap-3 p-5"
    >
                    <span className="font-editorial text-lg font-medium leading-snug">
                      {item.navLabel}
                    </span>
                    <ArrowRight
      className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${isCurrent ? "text-[#DDA15E]" : "text-[#606C38]"}`}
      aria-hidden="true"
    />
                  </AppLink>
                </ScrollPopCard>;
  })}

            <ScrollPopCard
    staggerIndex={2}
    darkSection
    className="rounded-2xl md:rounded-3xl bg-[#0E3C2C]/70 text-[#FEFAE0] shadow-[0_18px_46px_-12px_rgba(7,26,18,0.28)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.38),0_20px_48px_-10px_rgba(7,26,18,0.4)] transition-shadow duration-500 overflow-hidden"
  >
              <AppLink
    to="/esthetics-wellness"
    className="relative z-10 flex h-full items-center justify-between gap-3 p-5"
  >
                <span className="font-editorial text-lg font-medium leading-snug">
                  Esthetics &amp; Wellness Overview
                </span>
                <ArrowRight
    className="h-4 w-4 shrink-0 text-[#DDA15E] transition-transform duration-300 group-hover:translate-x-1"
    aria-hidden="true"
  />
              </AppLink>
            </ScrollPopCard>
          </div>
        </div>
      </section>
    </div>;
};
export {
  EstheticsServiceDetailPage
};

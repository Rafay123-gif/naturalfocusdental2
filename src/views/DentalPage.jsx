'use client';

import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
const biologicDentistryBg = "/assets/images/biologic_dentistry_bg_1795452328105.jpg";
const wellnessBotanicalBg = "/assets/images/wellness_botanical_bg_1795452542725.jpg";
import {
  PEACEFUL_CARD_DARK_SECTION_SURFACE,
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard
} from "../components/ScrollPopCard";
const DENTAL_PILLARS = [
  {
    number: "01",
    title: "Preventative Dental Care",
    description: "Low-abrasive glycine air-polishing biofilm control, in-office saliva screening, ozone dentistry, laser care, and fluoride-free enamel remineralization.",
    button: "EXPLORE PREVENTIVE CARE",
    to: "/preventative-dental-care",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/NaturalFocus-PEDIATRIC_DENTAL-0399.jpg"
  },
  {
    number: "02",
    title: "Conservative & Restorative Dentistry",
    description: "Preserving healthy natural enamel while repairing weakened teeth with BPA-conscious tooth-colored fillings, inlays, onlays, ceramic crowns, and full-mouth harmony.",
    button: "EXPLORE RESTORATIVE CARE",
    to: "/conservative-restorative-dentistry",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-21-2026-08_27_29-PM.png"
  },
  {
    number: "03",
    title: "Smart Mercury Amalgam Removal",
    description: "Aligned with IAOMT SMART safeguards\u2014sealed isolation, clean-air nasal supply, extraoral mercury filtration, and sectioning\u2014plus optional OligoScan wellness screening.",
    button: "LEARN ABOUT SMART REMOVAL",
    to: "/smart-mercury-amalgam-removal",
    image: "https://naturalfocus.health/wp-content/uploads/2026/07/NaturalFocus-MERCURY_AMALGAM-9806.jpg"
  },
  {
    number: "04",
    title: "Same-Day CEREC\xAE Ceramic",
    description: "Digital optical scanning and in-office precision porcelain inlays, onlays, and crowns crafted in a single visit without goopy trays or temporary crowns.",
    button: "EXPLORE CEREC\xAE CERAMICS",
    to: "/same-day-cerecceramic",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/NaturalFocus-SCANNER-0179.jpg"
  },
  {
    number: "05",
    title: "Children's Dentistry & Airway",
    description: "Supporting healthy teeth, nasal breathing, tongue posture, and jaw growth from infancy upward\u2014incorporating Myo Munchee\xAE, Froggymouth\xAE, and Myobrace\xAE guidance.",
    button: "EXPLORE KIDS & GROWTH",
    to: "/childrens-dentistry-airway",
    image: "https://naturalfocus.health/wp-content/uploads/2026/08/pexels-photo-4982457-4982457-2048x1365.jpg"
  },
  {
    number: "06",
    title: "Infant & Breastfeeding Support",
    description: "Function-first tongue- and lip-tie evaluations coordinated with lactation consultants and feeding specialists, plus gentle CO\u2082 laser release when clinically needed.",
    button: "EXPLORE INFANT SUPPORT",
    to: "/infant-breastfeeding",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ARLP9392-scaled.jpg"
  },
  {
    number: "07",
    title: "Oral Surgery & Healing Support",
    description: "Extractions, wisdom teeth care, and ceramic implant planning supported by autologous PRF/PRP healing matrices, ozone care, and socket bone preservation.",
    button: "HOLISTIC ORAL SURGERY",
    to: "/oral-surgery",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/pexels-photo-6627697-6627697-scaled.jpg"
  }
];
const DentalPage = () => {
  return <div>
      {
    /* Hero section */
  }
      <SamaHero
    kicker="FUNCTIONAL & HOLISTIC DENTISTRY IN FRISCO"
    title="Dentistry With Your Whole Body in Mind"
    body="Welcome to Natural Focus Dental. We combine advanced biological dentistry, airway health, and holistic wellness to help you achieve a naturally vibrant smile and optimal health."
    backgroundImage={biologicDentistryBg}
  >
        <AppLink
    to="/new-patient-journey"
    className="btn-sama-pulse"
  >
          Start My Wellness Journey
        </AppLink>
        <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
          Ready To Book?
        </AppLink>
      </SamaHero>

      {
    /* Overlapping Curtain: Integrated Dental + Feature Split */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-20 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mx-auto max-w-[780px] text-center mb-16">
            <OralSystemicEmblem className="mx-auto h-12 w-36 mb-6" />
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.14]"
    style={{ fontSize: "clamp(1.85rem, 3vw, 2.75rem)" }}
  >
              Integrated Dental • Airway • Face • Wellness
            </h2>
            <div className="mx-auto mt-3 flex items-center justify-center gap-1.5">
              <span className="h-[2px] w-12 bg-[#606C38]" />
              <span className="h-[2px] w-3 bg-[#BC6C25]" />
            </div>
            <p className="mt-5 text-sm md:text-base leading-[1.8] text-[#424E2D]">
              We combine biologic principles, conservative treatment, advanced technology, and careful material selection while considering how your oral health may connect with breathing, facial function, and overall wellness. Every recommendation is made with your comfort, function, and long-term health in mind.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center pt-12 border-t border-[#283618]/12">
            <div className="lg:col-span-6 space-y-5">
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                A Natural Approach to Your Oral Health
              </h2>
              <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                True wellness begins with a healthy mouth. At Natural Focus Dental, we bridge the gap between traditional dentistry and systemic health. We use conservative, biocompatible materials and advanced technology like Same-Day CEREC® to protect your body’s natural harmony. Whether we are supporting an infant’s feeding journey, guiding a child’s facial growth, or restoring an adult’s smile, our focus is always on safer, natural, and root-cause solutions.
              </p>
              <div className="pt-2">
                <AppLink
    to="/preventative-dental-care"
    className="btn-sama-pulse"
  >
                  EXPLORE PREVENTIVE CARE
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_18px_45px_rgba(14,60,44,0.1)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/08/beautiful-girl-sitting-dentist-s-office-2048x1365.jpg"
    alt="Biocompatible Dental Treatment Suite"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center"
  />
              </div>
            </div>
          </div>
        </div>
      </section>

      {
    /* Six Dental Service Cards in Brand Kit Warm Ivory Grid */
  }
      <section className="relative overflow-hidden bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12">
        <img
    src={wellnessBotanicalBg}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-20"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FEFAE0]/92 via-[#FEFAE0]/84 to-[#FEFAE0]/94"
  />
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {DENTAL_PILLARS.map((item, idx) => {
    const isFeaturedWide = idx === DENTAL_PILLARS.length - 1;
    return <ScrollPopCard
      key={item.title}
      staggerIndex={isFeaturedWide ? 0 : idx % 3}
      verticalStack={isFeaturedWide}
      wrapperClassName={isFeaturedWide ? "md:col-span-2 lg:col-span-3" : ""}
      className={`${PEACEFUL_CARD_SURFACE} ${isFeaturedWide ? "grid grid-cols-1 lg:grid-cols-12 items-stretch" : "flex flex-col"}`}
    >
                  <div
      className={`overflow-hidden bg-[#ECEFE3] ${isFeaturedWide ? "aspect-[16/10] lg:aspect-auto lg:col-span-5 h-full min-h-[260px]" : "aspect-[16/10] w-full"}`}
    >
                    <img
      src={item.image}
      alt={item.title}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
    />
                  </div>
                  <div
      className={`relative z-10 flex flex-1 flex-col justify-between p-7 ${isFeaturedWide ? "lg:col-span-7 md:p-9 lg:p-10" : ""}`}
    >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-editorial text-sm font-semibold tracking-[0.12em] text-[#BC6C25] tabular-nums">
                          {item.number}
                        </span>
                        <BotanicalBalanceMark className="h-4 w-14 opacity-70" />
                      </div>
                      <h3 className="font-editorial text-2xl font-medium text-[#283618] leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-xs md:text-sm leading-[1.75] text-[#4A5638]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-3">
                      <AppLink
      to={item.to}
      className="btn-sama-pulse"
    >
                        {item.button}
                      </AppLink>
                    </div>
                  </div>
                </ScrollPopCard>;
  })}
          </div>
        </div>
      </section>

      {
    /* What Guides Our Care — Evergreen Backdrop + Floating Warm Ivory Card */
  }
      <section className="relative overflow-hidden bg-[#0E3C2C] py-20 md:py-24">
        <img
    src={biologicDentistryBg}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-15"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E3C2C]/92 via-[#283618]/86 to-[#0E3C2C]/94"
  />
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#283618] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-CONSULT-9570.jpg"
    alt="Doctor & Patient Consultation at Natural Focus"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center"
  />
              </div>
            </div>

            <div className="lg:col-span-7 lg:-ml-12 relative z-10 mt-[-2rem] lg:mt-0">
              <ScrollPopCard
    darkSection
    className={`${PEACEFUL_CARD_DARK_SECTION_SURFACE} p-8 md:p-12 space-y-5`}
  >
                <div className="relative z-10 space-y-5">
                  <div className="h-[2px] w-12 rounded-full bg-[#BC6C25]" />
                  <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                    What Guides Our Care
                  </h2>
                  <p className="text-sm md:text-base leading-[1.8] text-[#4A5638] whitespace-pre-wrap">
                    {"We believe great care starts with understanding the whole you. Through thoughtful conversations, carefully selected materials, and clear communication, we consider how your oral health, breathing, swallowing,  jaw function, and lifestyle connect\u2014helping you make confident decisions about your health."}
                  </p>
                  <div className="pt-2">
                    <AppLink
    to="/our-story"
    className="btn-sama-pulse"
  >
                      DISCOVER OUR STORY
                    </AppLink>
                  </div>
                </div>
              </ScrollPopCard>
            </div>
          </div>
        </div>
      </section>

      {
    /* Bottom Olive Section with 3 Clean Columns */
  }
      <section className="bg-[#606C38] py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
    {
      title: "Airway, Sleep & TMJ",
      to: "/sleep-tmj",
      button: "EXPLORE AIRWAY CARE"
    },
    {
      title: "Face, Skin & Hair",
      to: "/esthetics-wellness",
      button: "EXPLORE ESTHETICS WELLNESS"
    },
    {
      title: "Smile Gallery",
      to: "/smile-gallery",
      button: "VIEW TRANSFORMATIONS"
    }
  ].map((card, idx) => <ScrollPopCard
    key={card.title}
    staggerIndex={idx}
    darkSection
    className={`flex flex-col justify-between ${PEACEFUL_CARD_DARK_SECTION_SURFACE} p-8`}
  >
                <h3 className="relative z-10 font-editorial text-2xl font-medium text-[#283618]">
                  {card.title}
                </h3>
                <div className="relative z-10 mt-6">
                  <AppLink
    to={card.to}
    className="btn-sama-pulse"
  >
                    {card.button}
                  </AppLink>
                </div>
              </ScrollPopCard>)}
          </div>
        </div>
      </section>
    </div>;
};
export {
  DentalPage
};

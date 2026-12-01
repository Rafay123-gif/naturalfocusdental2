'use client';

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
const estheticsSanctuaryBg = "/assets/images/esthetics_sanctuary_bg_1795452836688.jpg";
const wellnessBotanicalBg = "/assets/images/wellness_botanical_bg_1795452542725.jpg";
import {
  EVERGREEN_CARD_SURFACE,
  PEACEFUL_CARD_DARK_SECTION_SURFACE,
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
} from "../components/ScrollPopCard";
const MODALITY_CARDS = [
  {
    number: "01",
    subtitle: "NOUVADerm \u2022 EXO|E\u2122 \u2022 EMFACE\xAE",
    title: "Facial Rejuvenation & Skin Renewal",
    description: "Needle-free facial muscle toning, 1927 nm gentle resurfacing, and plant-derived exosome serums designed to refresh tone, firmness, and natural radiance.",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-13-2026-12_35_49-PM.png",
    to: "/facial-rejuvenation"
  },
  {
    number: "02",
    subtitle: "Muscle Comfort \u2022 Structural Balance",
    title: "TMJ & Jaw Muscle Relief",
    description: "Restorative facial and masticatory muscle support easing tension, clenching fatigue, and lower-facial strain alongside coordinated airway and bite care.",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-13-2026-12_46_33-PM.png",
    to: "/tmj-jaw-muscle-recovery"
  },
  {
    number: "03",
    subtitle: "DE|RIVE\xAE Plant Exosomes \u2022 Laser Scalp Care",
    title: "Hair & Scalp Wellness",
    description: "A standardized, plant-based botanical scalp protocol paired with targeted light therapy\u2014zero blood draws, zero scalp injections\u2014supporting fuller hair vitality.",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-13-2026-12_43_32-PM.png",
    to: "/hair-scalp-wellness"
  },
  {
    number: "04",
    subtitle: "Core Activation \u2022 Whole-Body Energy",
    title: "Body Toning & Functional Muscle Activation",
    description: "Non-invasive muscular strengthening and cellular wellness support built to sustain posture, physical resilience, and confident everyday movement.",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-13-2026-12_49_43-PM.png",
    to: "/body-toning-activation"
  }
];
const CONNECTED_PATHWAYS = [
  {
    title: "Airway, Sleep & TMJ",
    button: "EXPLORE AIRWAY CARE",
    to: "/sleep-tmj",
    image: "https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-GREETING-9532.jpg",
    imageClass: "object-center"
  },
  {
    title: "Biologic & Functional Dentistry",
    button: "EXPLORE DENTAL CARE",
    to: "/dental",
    image: "https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-MISC-9435-682x1024-1.jpg",
    imageClass: "object-top"
  },
  {
    title: "Whole-Body Wellness",
    button: "EXPLORE WELLNESS",
    to: "/services",
    image: "https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-MISC-9329-1024x682-1.jpg",
    imageClass: "object-center"
  }
];
const EstheticsWellnessPage = () => {
  return <div>
      {
    /* 1. Hero Section — Live EW-hero Banner Photography */
  }
      <SamaHero
    kicker="NATURAL ESTHETICS & WELLNESS IN FRISCO"
    title="Regenerative Esthetics & Whole-Body Vitality"
    body="Thoughtful esthetic and wellness care designed to support healthy skin, natural facial balance, strength, and confidence—without changing what makes you look like you."
    backgroundImage="https://naturalfocus.health/wp-content/uploads/2026/09/EW-hero.png"
    imageClassName="object-center"
  >
        <AppLink to="/contact" className="btn-sama-pulse">
          Take the Wellness Assessment
        </AppLink>
        <AppLink to={FLEXBOOK_URL} className="btn-sama-pulse">
          Book a Complimentary Esthetics Consult
        </AppLink>
      </SamaHero>

      {
    /* 2. Overlapping Off-White Curtain: Meet Our Skin & Wellness Lead — Jasmine */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-20 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, ease: easeSanctuary }}
    className="lg:col-span-5"
  >
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_24px_55px_rgba(14,60,44,0.14)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T165056.392.png"
    alt="Jasmine — Licensed Esthetician, Laser Technician, Laser Safety Officer"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
  />
              </div>
            </motion.div>

            <ScrollPopCard
    verticalStack
    wrapperClassName="lg:col-span-8 lg:-ml-10 relative z-10 mt-[-2rem] lg:mt-0"
    className={`p-8 md:p-12 space-y-5 ${PEACEFUL_CARD_SURFACE}`}
  >
              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-subheading text-[11px] font-semibold tracking-[0.16em] uppercase text-[#BC6C25]">
                    Licensed Esthetician • Laser Technician • Laser Safety Officer
                  </p>
                  <OralSystemicEmblem className="h-7 w-20 opacity-85 shrink-0" />
                </div>

                <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.85rem, 2.9vw, 2.65rem)" }}
  >
                  Meet Our Skin &amp; Wellness Lead — Jasmine
                </h2>

                <div className="space-y-4 text-sm md:text-base leading-[1.82] text-[#4A5638] pt-3 border-t border-[#283618]/10">
                  <p>
                    Jasmine is dedicated to helping clients achieve healthier skin and renewed confidence through a personalized, wellness-focused approach.
                  </p>
                  <p>
                    With over a decade of experience in advanced esthetics, she combines compassionate care with non-invasive, regenerative treatments that align with our holistic philosophy. Jasmine is passionate about educating her clients and creating customized treatment plans that support long-term skin health and natural-looking results.
                  </p>
                  <p>
                    Originally from California, Jasmine now calls Texas home. As a proud mom of two, she enjoys spending time with her family and helping others look and feel their best.
                  </p>
                </div>
              </div>
            </ScrollPopCard>
          </div>
        </div>
      </section>

      {
    /* 3. Four Core Modalities: Feel Refreshed. Function Better. Stay Naturally You. */
  }
      <section className="relative overflow-hidden bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12">
        <img
    src={estheticsSanctuaryBg}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-18"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FEFAE0]/94 via-[#FEFAE0]/84 to-[#FEFAE0]/94"
  />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-[740px] space-y-3">
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38] flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#BC6C25]" aria-hidden="true" />
                <span>Integrated Esthetic &amp; Vitality Modalities</span>
              </p>
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.95rem, 3.1vw, 2.85rem)" }}
  >
                Feel Refreshed. Function Better. Stay Naturally You.
              </h2>
            </div>
            <BotanicalBalanceMark className="h-6 w-24 opacity-80 shrink-0" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {MODALITY_CARDS.map((card, idx) => <ScrollPopCard
    key={card.title}
    staggerIndex={idx % 2}
    className={`flex flex-col ${PEACEFUL_CARD_SURFACE}`}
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

                <div className="relative z-10 flex flex-1 flex-col justify-between p-7 md:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <p className="font-subheading text-[10px] font-semibold tracking-[0.15em] uppercase text-[#606C38]">
                        {card.subtitle}
                      </p>
                      <span className="font-editorial text-sm font-semibold text-[#BC6C25] tabular-nums">
                        {card.number}
                      </span>
                    </div>

                    <h3 className="font-editorial text-2xl font-medium text-[#283618] leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-xs md:text-sm leading-[1.78] text-[#4A5638]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-3">
                    <AppLink to={card.to} className="btn-sama-pulse">
                      <span>Learn more</span>
                      <ArrowRight className="ml-2 h-3.5 w-3.5" aria-hidden="true" />
                    </AppLink>
                  </div>
                </div>
              </ScrollPopCard>)}
          </div>

          {
    /* Interactive 5th Feature Spotlight: Wellness Technology & Regenerative Skincare */
  }
          <ScrollPopCard
    verticalStack
    darkSection
    wrapperClassName="mt-10"
    className={`grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-7 md:p-10 ${EVERGREEN_CARD_SURFACE}`}
  >
            <div className="relative z-10 lg:col-span-5 aspect-[16/10] w-full overflow-hidden rounded-xl md:rounded-2xl bg-[#283618]">
              <img
    src="https://naturalfocus.health/wp-content/uploads/2026/10/ChatGPT-Image-Oct-1-2026-11_34_18-AM.png"
    alt="Wellness Technology & Regenerative Skincare Library"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
  />
            </div>
            <div className="relative z-10 lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="font-subheading text-[10px] font-semibold tracking-[0.16em] uppercase text-[#DDA15E]">
                  EMFACE® • EXION™ • NOUVADERM™ • PLADUO® • EXO|E® • DE|RIVE®
                </p>
                <span className="font-editorial text-sm font-semibold text-[#DDA15E] tabular-nums">
                  05
                </span>
              </div>
              <h3 className="font-editorial text-2xl md:text-3xl font-medium text-[#FEFAE0]">
                Wellness Technology &amp; Regenerative Skincare
              </h3>
              <p className="text-xs md:text-sm leading-[1.8] text-[#FEFAE0]/88">
                Explore our complete guide to every non-surgical technology, 3D diagnostic scan, plant-based exosome serum, and barrier skincare system—and see how each tool supports your goals.
              </p>
              <div className="pt-2">
                <AppLink to="/technology-skincare-library" className="btn-sama-pulse">
                  <span>Explore Technology &amp; Skincare</span>
                  <ArrowRight className="ml-2 h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
              </div>
            </div>
          </ScrollPopCard>
        </div>
      </section>

      {
    /* 4. Meet Our Medical Director — Evergreen Sanctuary Feature */
  }
      <section className="relative overflow-hidden bg-[#0E3C2C] py-20 md:py-24 text-[#FEFAE0] border-b border-[#DDA15E]/20">
        <img
    src={wellnessBotanicalBg}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-12"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0E3C2C]/94 via-[#283618]/86 to-[#0E3C2C]/94"
  />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.6, ease: easeSanctuary }}
    className="lg:col-span-5"
  >
              <div className="mx-auto max-w-[400px] lg:max-w-none overflow-hidden rounded-2xl md:rounded-3xl bg-[#283618] shadow-[0_24px_60px_rgba(0,0,0,0.35)] aspect-[4/4.6]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/07/winford-e1784141718517.jpg"
    alt="Winford Ko, MD — Medical Director at Natural Focus Esthetics & Wellness"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-top"
  />
              </div>
            </motion.div>

            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.6, delay: 0.08, ease: easeSanctuary }}
    className="lg:col-span-7 space-y-5"
  >
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DDA15E]">
                Winford Ko, MD • Medical Director
              </p>
              <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                Meet Our Medical Director: Dr. Winford Ko
              </h2>
              <div className="flex items-center gap-1.5">
                <span className="h-[2px] w-12 bg-[#DDA15E]" />
                <span className="h-[2px] w-3 bg-[#BC6C25]" />
              </div>
              <p className="text-sm md:text-base leading-[1.85] text-[#FEFAE0]/90">
                Dr. Ko brings a wealth of experience from his background in emergency medicine. He has dedicated his career to providing emergency care with compassion and efficiency. As a father to a spirited toddler, he understands the balance between professional demands and personal responsibilities, appreciating the importance of self-care and well-being.
              </p>
              <div className="pt-2">
                <AppLink to="/meet-our-team" className="btn-sama-pulse">
                  MEET OUR FULL TEAM
                </AppLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {
    /* 5. Why Natural Focus Esthetics & Wellness (Off-White Split Showcase) */
  }
      <section className="bg-[#FAF7EF] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#BC6C25]">
                Connected Whole-Person Care
              </p>
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                Why Natural Focus Esthetics &amp; Wellness
              </h2>
              <div className="flex items-center gap-1.5">
                <span className="h-[2px] w-12 bg-[#606C38]" />
                <span className="h-[2px] w-3 bg-[#BC6C25]" />
              </div>
              <p className="text-sm md:text-base leading-[1.85] text-[#424E2D]">
                We believe caring for your health should feel easier, more connected, and more personal. That’s why Natural Focus brings esthetics and wellness together in one familiar practice—combining thoughtful guidance, advanced technology, and a whole-person approach to support how you look, feel, and function.
              </p>
              <div className="pt-2">
                <AppLink to={FLEXBOOK_URL} className="btn-sama-pulse">
                  <span>Book a complimentary wellness consult</span>
                  <ArrowUpRight className="ml-2 h-3.5 w-3.5 text-[#DDA15E]" aria-hidden="true" />
                </AppLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_20px_50px_rgba(14,60,44,0.12)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-CONSULT-9570-1024x682.jpg"
    alt="Consultation at Natural Focus Esthetics & Wellness"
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
    /* 6. A Note From Our Founder (Warm Ivory Canvas + Evergreen Letter Card) */
  }
      <section className="bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-0">
            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, ease: easeSanctuary }}
    className="lg:col-span-5 relative z-10"
  >
              <div className="overflow-hidden rounded-2xl md:rounded-3xl bg-[#0E3C2C] shadow-[0_24px_60px_rgba(14,60,44,0.18)] aspect-[4/4.6]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/Yu-Ting-Wang-1-e1731346064568.jpg"
    alt="Yu Ting Wang, DDS — Operating Owner, Founder"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-top"
  />
              </div>
            </motion.div>

            <ScrollPopCard
    verticalStack
    wrapperClassName="lg:col-span-8 lg:-ml-10 mt-[-2rem] lg:mt-0"
    className={`p-8 md:p-12 lg:pl-20 space-y-5 ${EVERGREEN_CARD_SURFACE}`}
  >
              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DDA15E]">
                    A Note From Our Founder
                  </p>
                  <BotanicalBalanceMark light className="h-4 w-16 opacity-80 shrink-0" />
                </div>

                <div className="space-y-4 text-sm md:text-[15.5px] leading-[1.85] text-[#FEFAE0]/92">
                  <p>
                    For more than 20 years, I struggled with acne and the marks it left behind. I know how deeply skin concerns can affect confidence, even when everything else in life seems to be going well.
                  </p>
                  <p>
                    Becoming a mother added a new layer. I wanted to stay strong, feel energized, and still recognize myself through the changes that come with busy days, limited sleep, and caring for everyone else.
                  </p>
                  <p>
                    That personal journey inspired me to expand Natural Focus beyond dentistry. I wanted to create a place where skin, facial function, strength, and wellness could be supported with the same thoughtful, health-conscious approach we bring to every smile.
                  </p>
                  <p>
                    My hope is that each person who comes to us feels understood, cared for, and supported in becoming the healthiest, most confident version of themselves.
                  </p>
                </div>

                <div className="pt-4 border-t border-[#DDA15E]/20">
                  <p className="font-editorial italic text-xl text-[#DDA15E]">
                    – Yu Ting Wang
                  </p>
                  <p className="font-subheading text-[11px] tracking-[0.14em] uppercase text-[#FEFAE0]/80 mt-1">
                    DDS, Operating Owner, Founder
                  </p>
                </div>
              </div>
            </ScrollPopCard>
          </div>
        </div>
      </section>

      {
    /* 7. Connected Care Trio (Olive Canopy Band) */
  }
      <section className="bg-[#606C38] py-20 md:py-24">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 text-center space-y-3 max-w-[700px] mx-auto">
            <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DDA15E]">
              Continue Exploring Natural Focus
            </p>
            <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.15]"
    style={{ fontSize: "clamp(1.8rem, 2.8vw, 2.5rem)" }}
  >
              Connected Care Under One Roof
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONNECTED_PATHWAYS.map((pathway, idx) => <ScrollPopCard
    key={pathway.title}
    staggerIndex={idx}
    darkSection
    className={`flex flex-col justify-between ${PEACEFUL_CARD_DARK_SECTION_SURFACE}`}
  >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECEFE3]">
                  <img
    src={pathway.image}
    alt={pathway.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className={`h-full w-full object-cover ${pathway.imageClass} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
  />
                </div>
                <div className="relative z-10 flex flex-1 flex-col justify-between p-7">
                  <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                    {pathway.title}
                  </h3>
                  <div className="mt-6 pt-2">
                    <AppLink to={pathway.to} className="btn-sama-pulse">
                      {pathway.button}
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
  EstheticsWellnessPage
};

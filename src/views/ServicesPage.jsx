'use client';

import { ArrowRight } from "lucide-react";
import { AppLink } from "../components/RouterContext";
import { SamaAccordion, SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
import { DENTAL_SERVICES } from "../data/dentalServices";
import { ESTHETICS_SERVICES } from "../data/estheticsServices";
const wellnessBotanicalBg = "/assets/images/wellness_botanical_bg_1795452542725.jpg";
const estheticsSanctuaryBg = "/assets/images/esthetics_sanctuary_bg_1795452836688.jpg";
const biologicDentistryBg = "/assets/images/biologic_dentistry_bg_1795452328105.jpg";
import { PEACEFUL_CARD_SURFACE, ScrollPopCard } from "../components/ScrollPopCard";
const SERVICE_CARDS = [
  {
    number: "01",
    domain: "DENTAL",
    title: "Holistic Dental Care",
    description: "Preventive, restorative, and family-focused dentistry designed with long-term health in mind. From routine care and conservative restorations to children\u2019s growth, oral surgery, and airway-focused dentistry, we look beyond individual teeth to support healthier function as a whole.",
    button: "READ MORE",
    to: "/dental",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/NaturalFocus-SCANNER-0179.jpg"
  },
  {
    number: "02",
    domain: "ESTHETICS & WELLNESS",
    title: "Esthetics & Wellness",
    description: "Thoughtful esthetic and wellness care designed to support how you look, feel, and function. From facial muscle balance and skin health to hair wellness, body strength, and regenerative support, our approach focuses on natural results while supporting overall wellness.",
    button: "READ MORE",
    to: "/esthetics-wellness",
    image: "https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-EMFACE-0653.jpg"
  },
  {
    number: "03",
    domain: "SLEEP & TMJ",
    title: "Sleep & TMJ",
    description: "Better sleep and jaw comfort often begin with understanding how the TMJ, facial muscles, airway, and bite work together. Our approach focuses on TMJ dysfunction and orofacial pain while also evaluating sleep and airway concerns, combining functional assessment, muscle support, oral appliance therapy, and collaborative care when appropriate.",
    button: "READ MORE",
    to: "/sleep-tmj",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/tmj.png"
  }
];
const INTEGRATED_CARE_FAQS = [
  {
    question: "HOW DO YOUR DENTAL, ESTHETICS, AND SLEEP SERVICES WORK TOGETHER?",
    answer: "Our vision is to care for more than one concern at a time by understanding how your smile, facial function, airway, sleep, skin, and overall wellness can connect.\nTo support that approach, our team invests heavily in advanced education and hands-on training while maintaining the appropriate clinical standards for each area of care. Behind the scenes, we also collaborate with medical and sleep professionals, including our Medical Director and sleep physician partners, when their expertise is needed.\nFor you, that means more coordinated care, fewer disconnected recommendations, and greater convenience. For busy families, it can also mean making the most of your time with us\u2014whether you\u2019re here for your child\u2019s visit or your own care, there may be opportunities to address your wellness goals or enjoy a little \u201Cme time\u201D while you\u2019re already in the office.\nOur goal is to make comprehensive care feel easier, more connected, and more personal."
  },
  {
    question: "CAN I COMBINE MULTIPLE TREATMENTS IN ONE VISIT?",
    answer: "Yes. Many of our patients and families choose to combine services to make their time with us more convenient. Depending on the treatments, we may be able to coordinate dental, esthetic, wellness, or TMJ-related care within the same visit.\nJust let our team know ahead of time what you\u2019re hoping to accomplish so we can plan appropriately. We\u2019ll do our best to coordinate your schedule and make your visit as efficient and comfortable as possible."
  },
  {
    question: "HOW DOES INSURANCE AND PAYMENT WORK ACROSS DIFFERENT SERVICES?",
    answer: "To keep things simple and transparent, payment for services is due at the time of your visit.\nFor dental care, our team is happy to help file your insurance claim on your behalf. Any reimbursement from your insurance company is then sent directly to you, so keeping your insurance information up to date with our team is important.\nFor Esthetics & Wellness and Sleep & TMJ services, we can provide a medical superbill when appropriate so you can submit it directly to your medical insurance plan for possible reimbursement.\nInsurance benefits can vary widely, so while we\u2019re always happy to provide the documentation and support we can, reimbursement ultimately depends on your individual plan and coverage."
  }
];
const ServicesPage = () => {
  return <div>
      {
    /* Hero section */
  }
      <SamaHero
    kicker="DENTAL • ESTHETICS & WELLNESS • SLEEP & TMJ"
    title="Integrated Care for Smile, Skin & Sleep"
    backgroundImage={wellnessBotanicalBg}
  />

      {
    /* Overlapping white curtain: Where Smile, Skin & Sleep Come Together */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-20 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <OralSystemicEmblem className="h-10 w-32 mb-2" />
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                Where Smile, Skin &amp; Sleep Come Together
              </h2>
              <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                Because a confident smile isn’t just about teeth—it’s the harmony of your skin, muscles, and even your hair.
              </p>
              <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                At Natural Focus, we look beyond individual treatments to understand how oral health, facial structure, muscle function, airway, sleep, and skin wellness can work together. Our services are thoughtfully designed to support both how you feel and how you look—while keeping your care natural, personalized, and connected.
              </p>
              <p className="text-sm md:text-base font-medium leading-[1.8] text-[#0E3C2C]">
                Your smile is the center—but your whole face tells the story. Let’s help it shine, naturally.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_18px_45px_rgba(14,60,44,0.1)]">
                <img
    src={estheticsSanctuaryBg}
    alt="Integrated Smile, Skin & Sleep Sanctuary"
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
    /* WHAT CAN WE HELP WITH? (Warm Ivory with Subtle Botanical Backdrop) */
  }
      <section className="relative overflow-hidden bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12">
        <img
    src={biologicDentistryBg}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-18"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FEFAE0]/92 via-[#FEFAE0]/84 to-[#FEFAE0]/94"
  />
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
              WHAT CAN WE HELP WITH?
            </h2>
            <BotanicalBalanceMark className="h-6 w-24 opacity-80" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {SERVICE_CARDS.map((card, idx) => <ScrollPopCard
    key={card.title}
    staggerIndex={idx}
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
                <div className="relative z-10 flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <p className="font-subheading text-[10px] font-semibold tracking-[0.16em] uppercase text-[#606C38]">
                        {card.domain}
                      </p>
                      <span className="font-editorial text-sm font-semibold text-[#BC6C25] tabular-nums">
                        {card.number}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-xs md:text-sm leading-[1.8] text-[#4A5638]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-3">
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

          {
    /* Dedicated Seven-Service Dental Index */
  }
          <div className="mt-14 rounded-2xl md:rounded-3xl bg-[#FAF7EF]/96 p-7 md:p-10 shadow-[0_18px_46px_-12px_rgba(14,60,44,0.09)]">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between pb-6 border-b border-[#283618]/10">
              <div>
                <p className="font-subheading text-[10px] font-semibold tracking-[0.18em] uppercase text-[#BC6C25]">
                  INSIDE DENTAL CARE
                </p>
                <h3
    className="mt-1 font-editorial font-medium text-[#283618] leading-[1.15]"
    style={{ fontSize: "clamp(1.5rem, 2.3vw, 2.1rem)" }}
  >
                  Explore Each Dental Specialty
                </h3>
              </div>
              <AppLink
    to="/dental"
    className="font-subheading text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0E3C2C] hover:text-[#BC6C25] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
  >
                <span>VIEW DENTAL OVERVIEW</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DENTAL_SERVICES.map((service, idx) => <ScrollPopCard
    key={service.slug}
    staggerIndex={idx % 4}
    className="rounded-2xl bg-gradient-to-b from-white via-[#FCFBF6] to-[#F3F4EA] shadow-[0_10px_28px_-10px_rgba(14,60,44,0.08)] hover:shadow-[0_20px_44px_-10px_rgba(221,161,94,0.3),0_14px_32px_-10px_rgba(14,60,44,0.14)] transition-shadow duration-500 overflow-hidden"
  >
                  <AppLink
    to={`/${service.slug}`}
    className="relative z-10 flex h-full flex-col justify-between p-5"
  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-editorial text-sm font-medium text-[#BC6C25] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <ArrowRight
    className="h-3.5 w-3.5 text-[#606C38] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#0E3C2C]"
    aria-hidden="true"
  />
                      </div>
                      <h4 className="font-editorial text-lg font-medium text-[#283618] group-hover:text-[#0E3C2C] leading-snug">
                        {service.navLabel}
                      </h4>
                    </div>
                    <p className="mt-2.5 text-xs leading-[1.6] text-[#535E3E] line-clamp-2">
                      {service.subtitle}
                    </p>
                  </AppLink>
                </ScrollPopCard>)}
            </div>
          </div>

          {
    /* Dedicated Five-Service Esthetics & Wellness Index */
  }
          <div className="mt-8 rounded-2xl md:rounded-3xl bg-[#FAF7EF]/96 p-7 md:p-10 shadow-[0_18px_46px_-12px_rgba(14,60,44,0.09)]">
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between pb-6 border-b border-[#283618]/10">
              <div>
                <p className="font-subheading text-[10px] font-semibold tracking-[0.18em] uppercase text-[#BC6C25]">
                  INSIDE ESTHETICS &amp; WELLNESS
                </p>
                <h3
    className="mt-1 font-editorial font-medium text-[#283618] leading-[1.15]"
    style={{ fontSize: "clamp(1.5rem, 2.3vw, 2.1rem)" }}
  >
                  Explore Regenerative Esthetics &amp; Vitality
                </h3>
              </div>
              <AppLink
    to="/esthetics-wellness"
    className="font-subheading text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0E3C2C] hover:text-[#BC6C25] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
  >
                <span>VIEW ESTHETICS &amp; WELLNESS</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ESTHETICS_SERVICES.map((service, idx) => <ScrollPopCard
    key={service.slug}
    staggerIndex={idx % 3}
    className="rounded-2xl bg-gradient-to-b from-white via-[#FCFBF6] to-[#F3F4EA] shadow-[0_10px_28px_-10px_rgba(14,60,44,0.08)] hover:shadow-[0_20px_44px_-10px_rgba(221,161,94,0.3),0_14px_32px_-10px_rgba(14,60,44,0.14)] transition-shadow duration-500 overflow-hidden"
  >
                  <AppLink
    to={`/${service.slug}`}
    className="relative z-10 flex h-full flex-col justify-between p-5"
  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-editorial text-sm font-medium text-[#BC6C25] tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <ArrowRight
    className="h-3.5 w-3.5 text-[#606C38] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#0E3C2C]"
    aria-hidden="true"
  />
                      </div>
                      <h4 className="font-editorial text-lg font-medium text-[#283618] group-hover:text-[#0E3C2C] leading-snug">
                        {service.navLabel}
                      </h4>
                    </div>
                    <p className="mt-2.5 text-xs leading-[1.6] text-[#535E3E] line-clamp-2">
                      {service.subtitle}
                    </p>
                  </AppLink>
                </ScrollPopCard>)}
            </div>
          </div>
        </div>
      </section>

      {
    /* Integrated Care FAQs */
  }
      <section className="bg-[#FAF7EF] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[900px] px-6 md:px-10">
          <div className="mb-10 text-center">
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
              Integrated Care FAQs
            </h2>
          </div>

          <SamaAccordion items={INTEGRATED_CARE_FAQS} />
        </div>
      </section>

      {
    /* Bottom Olive Invitation Band */
  }
      <section className="bg-[#606C38] py-20">
        <div className="mx-auto max-w-[760px] px-6 text-center space-y-5">
          <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
            Not Sure Where to Begin? Start Here.
          </h2>
          <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/92">
            Take our 1-Minute Health Check-In and tell us what you’d like to improve—whether it’s your smile, jaw comfort, sleep, skin, hair, energy, or strength. Our team will review your goals and help guide you toward the care that makes the most sense for you.
          </p>
          <div className="pt-2">
            <AppLink
    to="/contact"
    className="btn-sama-pulse"
  >
              TAKE THE 1-MINUTE HEALTH CHECK
            </AppLink>
          </div>
        </div>
      </section>
    </div>;
};
export {
  ServicesPage
};

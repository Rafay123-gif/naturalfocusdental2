'use client';

import { motion } from "motion/react";
import { AppLink } from "../components/RouterContext";
import { SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
const airwaySleepBg = "/assets/images/airway_sleep_bg_1795452541885.jpg";
const biologicDentistryBg = "/assets/images/biologic_dentistry_bg_1795452328105.jpg";
const estheticsSanctuaryBg = "/assets/images/esthetics_sanctuary_bg_1795452836688.jpg";
const wellnessBotanicalBg = "/assets/images/wellness_botanical_bg_1795452542725.jpg";
import {
  PEACEFUL_CARD_DARK_SECTION_SURFACE,
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
} from "../components/ScrollPopCard";
const SLEEP_TILES = [
  {
    number: "01",
    title: "CBCT Airway & Sleep Screening",
    to: "/contact",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-13-2026-02_37_12-PM.png"
  },
  {
    number: "02",
    title: "Home Sleep Screening & Sleep Studies",
    to: "/contact",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-13-2026-02_38_49-PM.png"
  },
  {
    number: "03",
    title: "Pediatric Sleep & Breathing",
    to: "/childrens-dentistry-airway",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-13-2026-02_40_19-PM.png"
  },
  {
    number: "04",
    title: "Snoring & Oral Appliance Therapy",
    to: "/contact",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-13-2026-02_50_12-PM.png"
  },
  {
    number: "05",
    title: "Collaborative Breathing & Sleep Care",
    to: "/contact",
    image: "https://naturalfocus.health/wp-content/uploads/2026/09/ChatGPT-Image-Sep-13-2026-02_46_59-PM.png"
  },
  {
    number: "06",
    title: "CPAP Support & Alternative Planning",
    to: "/contact",
    image: "https://naturalfocus.health/wp-content/uploads/2026/06/facials-peels-white_200-1-e1781428736364.webp"
  },
  {
    number: "07",
    title: "Orafacial Pain & TMJ Support",
    to: "/tmj-jaw-muscle-recovery",
    image: "https://naturalfocus.health/wp-content/uploads/2026/06/prp-hair-restoration-white_200-e1781429658626.webp"
  },
  {
    number: "08",
    title: "Functional Orthodontics",
    to: "/childrens-dentistry-airway",
    image: "https://naturalfocus.health/wp-content/uploads/2026/06/prp-hair-restoration-white_200-e1781429658626.webp"
  }
];
const SleepTmjPage = () => {
  return <div>
      {
    /* Hero section */
  }
      <SamaHero
    kicker="AIRWAY, SLEEP & TMJ CARE IN FRISCO"
    title="Breathe Better. Sleep Deeper. Function With Greater Comfort."
    body="Many people treat jaw clenching with mouthguards and daytime exhaustion with caffeine, never discovering the link between the two. When your airway narrows during sleep, your body involuntarily thrusts the lower jaw forward to open breathing passages—triggering severe clenching, TMJ disc stress, and facial muscle spasms. By treating the airway and jaw as an interconnected system, we address chronic pain at the source rather than just masking the symptoms."
    backgroundImage={airwaySleepBg}
  >
        <AppLink
    to="/contact"
    className="btn-sama-pulse"
  >
          Start My Wellness Journey
        </AppLink>
        <AppLink
    to="/contact"
    className="btn-sama-pulse"
  >
          Ready To Book?
        </AppLink>
      </SamaHero>

      {
    /* Support for Better Breathing, Sleep & Jaw Function (8 interactive animated tiles) */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-20 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, ease: easeSanctuary }}
    className="mb-14 text-center"
  >
            <OralSystemicEmblem className="mx-auto h-12 w-36 mb-4" />
            <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38] mb-2">
              SLEEP &amp; TMJ
            </p>
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.85rem, 3vw, 2.75rem)" }}
  >
              Support for Better Breathing, Sleep &amp; Jaw Function
            </h2>
            <div className="mx-auto mt-3.5 flex items-center justify-center gap-1.5">
              <span className="h-[2px] w-14 bg-[#606C38]" />
              <span className="h-[2px] w-3 bg-[#BC6C25]" />
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SLEEP_TILES.map((tile, idx) => <ScrollPopCard
    key={tile.title}
    staggerIndex={idx % 4}
    className={`flex flex-col ${PEACEFUL_CARD_SURFACE}`}
  >
                {
    /* Evergreen -> Deep Forest Emblem Box */
  }
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0E3C2C] via-[#1C3222] to-[#283618] p-6">
                  <div
    aria-hidden="true"
    className="pointer-events-none absolute h-28 w-28 rounded-full border border-[#DDA15E]/30 bg-[radial-gradient(circle,rgba(221,161,94,0.22)_0%,transparent_72%)] opacity-55 transition-transform duration-700 ease-out group-hover:scale-110"
  />
                  <span className="font-editorial absolute top-3.5 left-4 text-xs tracking-[0.14em] text-[#DDA15E] tabular-nums">
                    {tile.number}
                  </span>
                  <img
    src={tile.image}
    alt={tile.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="relative z-10 max-h-24 w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-110"
  />
                </div>

                <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                  <h3 className="font-editorial text-xl font-medium text-[#283618] leading-snug">
                    {tile.title}
                  </h3>
                  <div className="mt-5 pt-2">
                    <AppLink
    to={tile.to}
    className="btn-sama-pulse"
  >
                      LEARN MORE
                    </AppLink>
                  </div>
                </div>
              </ScrollPopCard>)}
          </div>
        </div>
      </section>

      {
    /* Meet Our Airway & Sleep Lead - Haley */
  }
      <section className="relative overflow-hidden bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, ease: easeSanctuary }}
    className="lg:col-span-5"
  >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#0E3C2C] shadow-[0_20px_50px_rgba(14,60,44,0.16)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T164321.521.png"
    alt="Haley — Natural Focus Airway & Sleep Lead"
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
    className={`p-8 md:p-12 space-y-4 ${PEACEFUL_CARD_SURFACE}`}
  >
              <div className="relative z-10 space-y-4">
                <BotanicalBalanceMark className="h-5 w-20 opacity-80" />
                <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.85rem, 2.8vw, 2.6rem)" }}
  >
                  Meet Our Airway &amp; Sleep Lead - Haley
                </h2>
                <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                  Haley joined our Natural Focus Team in 2020 as a Registered Dental Assistant and quickly rose to the role of lead clinical assistant. Her commitment to excellence is evident in her pursuit of additional education in orthodontics, airway, and sleep, demonstrating her dedication to enhancing patient care. Haley’s genuine warmth and compassion make her a natural at connecting with our patients, brightening their day with her infectious smile.
                </p>
                <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                  Her ability to navigate both administrative and clinical responsibilities seamlessly makes Haley an indispensable member of our team. Outside of work, she finds fulfillment in spending quality time with her two beautiful children and beloved dog, Cleo, who brings her endless joy and companionship.
                </p>
                <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                  Haley’s unwavering dedication, positive attitude, and diverse skill set enrich our practice, and we are truly fortunate to have her on our team.
                </p>
              </div>
            </ScrollPopCard>
          </div>
        </div>
      </section>

      {
    /* More Than “Just TMJ” */
  }
      <section className="bg-[#FAF7EF] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, ease: easeSanctuary }}
    className="lg:col-span-6 space-y-5"
  >
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
                TMJ &amp; OROFACIAL FUNCTION
              </p>
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.85rem, 2.8vw, 2.6rem)" }}
  >
                More Than “Just TMJ”
              </h2>
              <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                Jaw discomfort can involve more than the joint itself. Muscles of the face, head, neck, bite, clenching patterns, sleep, and oral function may all contribute to symptoms.
              </p>
              <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                We take a broader look at concerns such as jaw pain, facial tension, headaches, clenching and grinding, limited opening, clicking or locking, and discomfort with chewing. Our goal is to identify contributing factors and create a conservative plan focused on comfort and function.
              </p>
              <div className="pt-2">
                <AppLink
    to="/tmj-jaw-muscle-recovery"
    className="btn-sama-pulse"
  >
                  EXPLORE OROFACIAL PAIN CARE
                </AppLink>
              </div>
            </motion.div>

            <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, delay: 0.1, ease: easeSanctuary }}
    className="lg:col-span-6"
  >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_18px_45px_rgba(14,60,44,0.08)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/09/7-year-vision-board-4-1024x768.png"
    alt="More Than Just TMJ Evaluation"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
  />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {
    /* SLEEP PATHWAY - From Screening to Treatment (Warm Ivory with Atmospheric Wash) */
  }
      <section className="relative overflow-hidden bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12">
        <img
    src={airwaySleepBg}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-15"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FEFAE0]/94 via-[#FEFAE0]/86 to-[#FEFAE0]/94"
  />
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, ease: easeSanctuary }}
    className="lg:col-span-6 order-2 lg:order-1"
  >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-white shadow-[0_18px_45px_rgba(14,60,44,0.1)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/09/pexels-photo-9788264-9788264-scaled.jpg"
    alt="Woman comfortably resting in bed, enjoying a peaceful morning under the covers."
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
  />
              </div>
            </motion.div>

            <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, delay: 0.1, ease: easeSanctuary }}
    className="lg:col-span-6 order-1 lg:order-2 space-y-5"
  >
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#BC6C25]">
                RESTORATIVE SLEEP &amp; AIRWAY
              </p>
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.85rem, 2.8vw, 2.6rem)" }}
  >
                SLEEP PATHWAY - From Screening to Treatment
              </h2>
              <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                We believe sleep and airway care should feel simple and connected. From screening and home sleep testing to appliance therapy and follow-up, much of your care can happen in one familiar place. When additional medical evaluation is needed, we coordinate with sleep physicians and other specialists to help keep your care collaborative, convenient, and easy to navigate.
              </p>
              <div className="pt-2">
                <AppLink
    to="/contact"
    className="btn-sama-pulse"
  >
                  EXPLORE SLEEP &amp; AIRWAY CARE
                </AppLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {
    /* A note from our founder (Evergreen Backdrop + Warm Ivory Overlapping Card) */
  }
      <section className="relative overflow-hidden bg-[#0E3C2C] py-20 md:py-24">
        <img
    src={airwaySleepBg}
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
            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, ease: easeSanctuary }}
    className="lg:col-span-5"
  >
              <div className="aspect-[1291/1204] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#283618] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/Yu-Ting-Wang-1-e1731346064568.jpg"
    alt="Yu Ting Wang, DDS — Operating Owner, Founder"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
  />
              </div>
            </motion.div>

            <ScrollPopCard
    verticalStack
    darkSection
    wrapperClassName="lg:col-span-8 lg:-ml-10 relative z-10 mt-[-2rem] lg:mt-0"
    className={`p-8 md:p-12 space-y-5 ${PEACEFUL_CARD_DARK_SECTION_SURFACE}`}
  >
              <div className="relative z-10 space-y-5">
                <p className="font-subheading text-[11px] font-semibold tracking-[0.16em] text-[#BC6C25]">
                  AIRWAY • SLEEP • TMJ • MYOFUNCTIONAL
                </p>
                <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                  A note from our founder
                </h2>
                <div className="space-y-4 text-sm md:text-base leading-[1.8] text-[#424E2D]">
                  <p>My commitment to airway and sleep care is deeply personal.</p>
                  <p>
                    I saw how my husband’s snoring, disrupted sleep, and shift-work schedule affected his energy and daily function—and how important it is to offer clear, practical options that respect each person’s comfort.
                  </p>
                  <p>
                    When my daughter was born with a significant tongue and lip tie and a narrow high palate, I experienced these concerns as both a dentist and a mother.
                  </p>
                  <p>
                    These experiences shaped my connected approach to airway, sleep, oral function, and jaw health—helping families feel informed, supported, and confident in their next step.
                  </p>
                </div>
                <div className="pt-4 border-t border-[#283618]/15">
                  <p className="font-editorial text-2xl text-[#0E3C2C]">– Yu Ting Wang</p>
                  <p className="text-xs tracking-[0.08em] text-[#606C38] mt-1">
                    DDS, Operating Owner, Founder
                  </p>
                </div>
              </div>
            </ScrollPopCard>
          </div>
        </div>
      </section>

      {
    /* Not Sure Where to Begin? */
  }
      <section className="bg-[#FAF7EF] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, ease: easeSanctuary }}
    className="lg:col-span-7 space-y-5 text-center lg:text-left"
  >
              <OralSystemicEmblem className="mx-auto lg:mx-0 h-11 w-32 mb-2" />
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.85rem, 2.8vw, 2.7rem)" }}
  >
                Not Sure Where to Begin?
              </h2>
              <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                Tell us what you are noticing—snoring, mouth breathing, jaw tension, restless sleep, or concerns about your child’s oral function. Our team will help guide you toward the most appropriate first step.
              </p>
              <div className="pt-2">
                <AppLink
    to="/contact"
    className="btn-sama-pulse"
  >
                  SLEEP &amp; TMJ QUESTIONNAIRE
                </AppLink>
              </div>
            </motion.div>

            <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, delay: 0.1, ease: easeSanctuary }}
    className="lg:col-span-5"
  >
              <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_18px_45px_rgba(14,60,44,0.08)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/10/Image_20261001_123729_560-scaled.jpeg"
    alt="Sleep & TMJ Consultation Guidance at Natural Focus"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
  />
              </div>
            </motion.div>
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
      domain: "DENTAL",
      title: "Biologic & Functional Dentistry",
      cta: "EXPLORE DENTAL CARE",
      to: "/dental",
      image: biologicDentistryBg
    },
    {
      domain: "WELLNESS",
      title: "Products We Recommend",
      cta: "SHOP OUR FAVORITES",
      to: "/technology-skincare-library",
      image: wellnessBotanicalBg
    },
    {
      domain: "ESTHETICS",
      title: "Face, Skin & Hair",
      cta: "EXPLORE ESTHETICS",
      to: "/esthetics-wellness",
      image: estheticsSanctuaryBg
    }
  ].map((card, idx) => <ScrollPopCard
    key={card.title}
    staggerIndex={idx}
    darkSection
    className={`flex flex-col justify-between ${PEACEFUL_CARD_DARK_SECTION_SURFACE}`}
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
                <div className="relative z-10 flex flex-1 flex-col justify-between p-8">
                  <div>
                    <p className="font-subheading text-[10px] font-semibold tracking-[0.16em] uppercase text-[#BC6C25] mb-2">
                      {card.domain}
                    </p>
                    <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                      {card.title}
                    </h3>
                  </div>
                  <div className="mt-6 pt-2">
                    <AppLink
    to={card.to}
    className="btn-sama-pulse"
  >
                      {card.cta}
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
  SleepTmjPage
};

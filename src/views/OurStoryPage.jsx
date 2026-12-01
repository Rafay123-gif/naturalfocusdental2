'use client';

import { motion } from "motion/react";
import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
const ourStoryPlayfulHero = "/assets/images/our_story_playful_hero_1795454355027.jpg";
const wellnessBotanicalBg = "/assets/images/wellness_botanical_bg_1795452542725.jpg";
import {
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
} from "../components/ScrollPopCard";
const OurStoryPage = () => {
  return <div>
      {
    /* Hero section */
  }
      <SamaHero
    kicker="Our Story"
    title="Care That Grew Beyond the Smile"
    body="Natural Focus began in 2017 as Molar Bear Family Dental, with a vision to create a more thoughtful and welcoming dental home for families. As our understanding, training, and services grew, so did that vision."
    backgroundImage={ourStoryPlayfulHero}
  >
        <AppLink
    to="/meet-our-team"
    className="btn-sama-pulse"
  >
          Meet Our Team
        </AppLink>
        <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
          Book My Visit
        </AppLink>
      </SamaHero>

      {
    /* Overlapping white curtain */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-16 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, ease: easeSanctuary }}
    className="mx-auto max-w-[820px] px-6 text-center"
  >
          <OralSystemicEmblem className="mx-auto h-12 w-36 mb-6" />
          <p className="font-editorial text-2xl md:text-4xl leading-[1.32] text-[#283618] text-balance">
            Today, Natural Focus connects dental, airway, esthetic, and wellness care through one thoughtful approach.
          </p>
          <div className="mt-8 flex items-center justify-center gap-4 text-[11px] font-subheading tracking-[0.2em] uppercase text-[#606C38]">
            <AppLink to="/dental" className="hover:text-[#0E3C2C] transition-colors">
              Dental
            </AppLink>
            <span aria-hidden="true" className="text-[#BC6C25]">·</span>
            <AppLink to="/services" className="hover:text-[#0E3C2C] transition-colors">
              Esthetics &amp; Wellness
            </AppLink>
            <span aria-hidden="true" className="text-[#BC6C25]">·</span>
            <AppLink to="/sleep-tmj" className="hover:text-[#0E3C2C] transition-colors">
              Sleep &amp; TMJ
            </AppLink>
          </div>
        </motion.div>
      </section>

      {
    /* Why It Began / A Different Kind of Dental Home (Warm Ivory with Atmospheric Botanical Backdrop) */
  }
      <section className="relative overflow-hidden bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12">
        <img
    src={wellnessBotanicalBg}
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
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, ease: easeSanctuary }}
    className="lg:col-span-5"
  >
              <div className="relative aspect-[1291/1204] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#0E3C2C] shadow-[0_24px_55px_rgba(14,60,44,0.16)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T160530.991.png"
    alt="Yu Ting Wang DDS — Operating Owner, Founder of Natural Focus"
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
    className={`${PEACEFUL_CARD_SURFACE} p-8 md:p-12 space-y-5`}
  >
              <div className="relative z-10 space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-subheading text-[11px] font-semibold tracking-[0.16em] uppercase text-[#BC6C25]">
                    Why It Began
                  </p>
                  <BotanicalBalanceMark className="h-4 w-16 opacity-80 shrink-0" />
                </div>
                <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                  A Different Kind of Dental Home
                </h2>
                <p className="font-subheading text-xs font-medium tracking-[0.1em] uppercase text-[#606C38]">
                  Yu Ting Wang DDS, Operating Owner, Founder
                </p>
                <div className="space-y-4 text-sm md:text-base leading-[1.8] text-[#424E2D] pt-3 border-t border-[#283618]/10">
                  <p>
                    My own experiences with childhood dental treatment, bite concerns, and long-term acne shaped the kind of care I wanted to provide. I was also raised by a mother who valued prevention, Eastern herbal traditions, and supporting health before problems became more complex.
                  </p>
                  <p>
                    Together, those experiences inspired an approach that listens, explains, and considers the whole person. When I started the practice in 2017, my goal was to create a place where families felt safe, informed, and genuinely cared for.
                  </p>
                  <p>
                    Over the years, dedicated team members who shared that vision—and the trust, feedback, and encouragement of the families we serve—helped Natural Focus grow beyond a traditional dental office into the integrated practice it is today.
                  </p>
                </div>
              </div>
            </ScrollPopCard>
          </div>
        </div>
      </section>

      {
    /* What We Believe — Team Portrait Showcase + Clean Rows */
  }
      <section className="bg-[#FAF7EF] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, ease: easeSanctuary }}
    className="lg:col-span-5"
  >
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_22px_55px_rgba(14,60,44,0.12)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/08/817-team-pic-vertical-2-scaled.png"
    alt="The Natural Focus Team"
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
    transition={{ duration: 0.65, delay: 0.08, ease: easeSanctuary }}
    className="lg:col-span-7 space-y-8"
  >
              <div className="flex items-end justify-between gap-4 border-b border-[#283618]/14 pb-6">
                <div>
                  <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
                    What We Believe
                  </p>
                </div>
                <BotanicalBalanceMark className="h-5 w-20 opacity-80 shrink-0" />
              </div>

              <div className="space-y-8 divide-y divide-[#283618]/12">
                <div className="space-y-3.5 pb-8">
                  <h3 className="font-editorial text-2xl md:text-3xl font-medium text-[#283618]">
                    More Understanding, Not More Treatment
                  </h3>
                  <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                    We listen first, look at the bigger picture, and recommend what feels appropriate for your needs and goals.
                  </p>
                  <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                    Our role is to help you understand your options and feel confident in your next step.
                  </p>
                </div>

                <div className="space-y-3.5 pt-2">
                  <h3 className="font-editorial text-2xl md:text-3xl font-medium text-[#283618]">
                    Care for the Whole You
                  </h3>
                  <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
                    Whether you begin with your smile, breathing, sleep, jaw, skin, or wellness, we are here to help you feel informed, supported, and cared for—with a functional focus, conservative recommendations, thoughtful material choices, and cleaner products whenever appropriate.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {
    /* Come Experience the Difference — 50/50 Olive & Warm Ivory Split */
  }
      <section className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
        <div className="bg-[#606C38] px-8 py-16 md:px-14 md:py-24 flex flex-col justify-center">
          <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.65, ease: easeSanctuary }}
    className="mx-auto w-full max-w-[520px] space-y-5 text-[#FEFAE0]"
  >
            <BotanicalBalanceMark light className="h-5 w-20 opacity-85" />
            <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
              Come Experience the Difference
            </h2>
            <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/92">
              Natural Focus was built to be the kind of place we believe care should be—thoughtful, connected, and centered on the whole person.
            </p>
            <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/92">
              Whatever brought you here today—a smile, a sleepless night, jaw discomfort, skin concerns, or simply the desire to feel more like yourself—our team would be honored to support the next part of your health journey.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <AppLink
    to="/contact"
    className="btn-sama-pulse"
  >
                PLAN MY VISIT
              </AppLink>
              <AppLink
    to="/new-patient-journey"
    className="btn-sama-pulse"
  >
                NEW PATIENT JOURNEY
              </AppLink>
            </div>
          </motion.div>
        </div>

        <div className="bg-[#FEFAE0] p-8 md:p-14 flex items-center justify-center">
          <motion.div
    initial={{ opacity: 0, scale: 0.96 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, ease: easeSanctuary }}
    className="w-full max-w-[540px]"
  >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-white shadow-[0_20px_50px_rgba(14,60,44,0.12)]">
              <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/NaturalFocus-GREETING-9532.jpg"
    alt="Warm welcome at Natural Focus Dental, Esthetics & Wellness"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
  />
            </div>
          </motion.div>
        </div>
      </section>
    </div>;
};
export {
  OurStoryPage
};

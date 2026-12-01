'use client';

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { SamaHero } from "../components/SiteChrome";
import { OralSystemicEmblem } from "../components/BiologicGraphics";
const testimonialStoriesHero = "/assets/images/testimonial_stories_hero_1795514815590.jpg";
const LIVE_STORY_IMAGE = "https://naturalfocus.health/wp-content/uploads/2026/06/iStock-2208586940-scaled-1.jpg";
import {
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
} from "../components/ScrollPopCard";
const TESTIMONIALS = [
  {
    initials: "RC",
    displayName: "Rudusu C.",
    careFocus: "Holistic Family Dentistry",
    headline: "\u201CIt\u2019s been an incredible experience \u2013 I can\u2019t recommend it enough.\u201D",
    quote: "If I could give Dr. Wang 6 stars, I would. Unfortunately, I have had very poor luck finding good Natural Dentists. It seems like every dentist wants to immediately go to take aggressive drilling or surgery. Dr. Wang is very thoughtful and conservative in her approach. She leads with natural treatments first. She cares for my entire family, including our two young children. She takes time to inform patients about their conditions and partners with them to improve their oral health. I really feel like it\u2019s a blessing we were able to find her. I highly recommend her and Natural Focus Dental. Thank you, Dr. Wang!",
    author: "\u2013 Rudusu C."
  },
  {
    initials: "CC",
    displayName: "Chris C.",
    careFocus: "Lead Dental Hygiene Care",
    headline: "\u201CThis team is my ride or die beauty crew.\u201D",
    quote: "Amazing and stellar first cleaning and experience with Lead Dental Hygienist Sharese. She did a tremendous job on my cleaning and educated me on how to continue to maintain my teeth and keep plaque and tartar at a minimum in between my bi-annual cleanings. She also did an amazing job cleaning the plaque build-up surrounding my permanent retainer. I immediately felt how much cleaner it became with the texture of my retainer and the feel of my upper teeth. I definitely recommend Sharese and will continue to request my routine cleanings with her going forward.",
    author: "\u2013 Chris C."
  },
  {
    initials: "GD",
    displayName: "Gage D.",
    careFocus: "Comfort & Communication",
    headline: "\u201C They look like my real teeth \u2014 not fake.\u201D",
    quote: "This office is the best office I have attended in my 15+ years of going to the dentist. They make sure you feel very comfortable and communicate with every procedure they will perform and make sure the patient feels at home. Thank you to this amazing staff for always giving me the best experience",
    author: "\u2013 Gage D."
  },
  {
    initials: "GF",
    displayName: "Gabbie F.",
    careFocus: "Pediatric Comfort & Care",
    headline: "\u201C My health feels so much better.\u201D",
    quote: "This was the best dentist experience I have ever had. They made us feel so comfortable; it was my toddler\u2019s first dentist appointment, and I was super nervous about it, but they were so understanding and helpful in making her and me feel safe and heard! Every person on staff there welcomed us with a warm smile, and it made us feel so great being there! I highly recommend that if you\u2019re looking for a new dentist office that truly cares about you, check out their office!",
    author: "\u2013 Gabbie F."
  },
  {
    initials: "EE",
    displayName: "Ester E.",
    careFocus: "Preventative Exam & Hygiene",
    headline: "\u201CThere can be hidden problems beneath the surface.\u201D",
    quote: "Both my hygienist and dentist were amazing! My hygienist took extra care with my cleaning, making sure I was comfortable. It was a great experience. Then, my dentist went above and beyond during my exam, spending time explaining test results and her recommended next steps from a more preventative approach. I highly recommend Natural Focus Dental!",
    author: "\u2013 Ester E."
  },
  {
    initials: "EC",
    displayName: "E. Chapman",
    careFocus: "Whole-Body Care & Sanctuary",
    headline: "\u201CI love my smile \u2014 I feel so confident.\u201D",
    quote: "From the moment we entered Natural Focus Dental, we were blown away! The building is clean, contemporary, calming, bright, and gorgeous! They have the safest and latest technology. Everything in the building is focused on making you comfortable and healthy. Dr. Wang is patient and kind. Her focus on holistic health in dentistry is evident in her interaction with the patient. She looks at so much more than just your teeth! She mentioned diet, habits, lifestyle, and other factors that play into our health! Sharese is the most amazing hygienist!! She is a ray of sunshine, and we enjoyed her delightful personality and warmth! We actually can\u2019t wait to go back and see her again! (When have you ever said that about your hygienist!?) Highly, highly recommended! The best!",
    author: "\u2013 E. Chapman"
  }
];
const TestimonialPage = () => {
  const [step, setStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const count = TESTIMONIALS.length;
  const activeMod = (step % count + count) % count;
  useEffect(() => {
    if (isHovered) return;
    const timer = window.setInterval(() => {
      setStep((s) => s + 1);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isHovered]);
  const jumpToIndex = (targetIdx) => {
    let delta = targetIdx - activeMod;
    if (delta > count / 2) delta -= count;
    if (delta < -count / 2) delta += count;
    setStep((s) => s + delta);
  };
  const offsets = [-2, -1, 0, 1, 2];
  return <div>
      {
    /* Hero section using dedicated testimonial sanctuary portrait */
  }
      <SamaHero
    kicker="PATIENT VOICES • TRUST & WHOLE-BODY CARE"
    title="Real Stories. Meaningful Experiences."
    body="Hear from patients and families who have trusted Natural Focus with their dental health, facial wellness, sleep, and overall care."
    backgroundImage={testimonialStoriesHero}
    imageClassName="object-center"
  >
        <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
          Book My Visit
        </AppLink>
        <AppLink
    to="/contact"
    className="btn-sama-pulse"
  >
          Schedule A Consultation
        </AppLink>
      </SamaHero>

      {
    /* Overlapping Warm Ivory Curtain + Center-Focus Architectural Testimonial Slider */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FEFAE0] py-20 md:py-28 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12 overflow-hidden">
        <img
    src={LIVE_STORY_IMAGE}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-16"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FEFAE0]/90 via-[#FEFAE0]/80 to-[#FEFAE0]/94"
  />

        <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 md:px-10">
          {
    /* Architectural Backplate Header Card */
  }
          <ScrollPopCard
    verticalStack
    wrapperClassName="mx-auto max-w-[920px]"
    className={`relative px-6 pt-12 pb-36 md:pb-44 text-center ${PEACEFUL_CARD_SURFACE}`}
  >
            <div className="relative z-10">
              <span
    aria-hidden="true"
    className="pointer-events-none select-none font-editorial absolute -top-8 left-4 md:left-10 text-[92px] md:text-[120px] leading-none text-[#0E3C2C]/[0.07]"
  >
                “
              </span>

              <OralSystemicEmblem className="mx-auto h-10 w-28 mb-3" />

              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                What Our Patients Say
              </h2>

              <div className="mx-auto mt-3.5 flex items-center justify-center gap-1.5">
                <span className="h-[2px] w-16 bg-[#606C38]" />
                <span className="h-[2px] w-2.5 bg-[#BC6C25]" />
              </div>
            </div>
          </ScrollPopCard>

          {
    /* Center-Focus Horizontal Sliding Track */
  }
          <div
    className="relative -mt-28 md:-mt-36"
    onMouseEnter={() => setIsHovered(true)}
    onMouseLeave={() => setIsHovered(false)}
  >
            {
    /* Desktop / Tablet Perspective Stage */
  }
            <div className="hidden md:block relative h-[470px] lg:h-[440px] w-full overflow-visible">
              {offsets.map((offset) => {
    const virtualSlot = step + offset;
    const itemIdx = (virtualSlot % count + count) % count;
    const item = TESTIMONIALS[itemIdx];
    const isCenter = offset === 0;
    const isEdge = Math.abs(offset) === 2;
    const translatePct = offset * 94;
    const scaleVal = isCenter ? 1.04 : Math.abs(offset) === 1 ? 0.88 : 0.76;
    const opacityVal = isCenter ? 1 : Math.abs(offset) === 1 ? 0.92 : 0.55;
    const zVal = isCenter ? 30 : Math.abs(offset) === 1 ? 20 : 10;
    return <motion.div
      key={virtualSlot}
      initial={false}
      animate={{
        x: `${translatePct}%`,
        scale: scaleVal,
        opacity: opacityVal
      }}
      transition={{
        duration: 0.65,
        ease: easeSanctuary
      }}
      style={{ zIndex: zVal }}
      onClick={() => {
        if (!isCenter) setStep(virtualSlot);
      }}
      className={`absolute top-0 left-1/2 -ml-[210px] lg:-ml-[240px] w-[420px] lg:w-[480px] ${isCenter ? "cursor-default" : "cursor-pointer"} ${isEdge ? "pointer-events-auto" : ""}`}
    >
                    <article
      className={`group relative flex min-h-[410px] lg:min-h-[390px] flex-col justify-between rounded-2xl md:rounded-3xl bg-gradient-to-b from-[#FAF8F1] via-[#F6F4EA] to-[#EFF2E6] p-7 lg:p-8 text-center transition-shadow duration-500 overflow-hidden ${isCenter ? "shadow-[0_26px_65px_rgba(14,60,44,0.18)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.34),0_26px_65px_rgba(14,60,44,0.2)]" : "shadow-[0_14px_34px_rgba(14,60,44,0.08)] hover:shadow-[0_22px_48px_-8px_rgba(221,161,94,0.3),0_18px_40px_rgba(14,60,44,0.12)]"}`}
    >
                      <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[radial-gradient(circle_at_50%_0%,rgba(221,161,94,0.22),rgba(254,250,224,0.08)_55%,transparent_82%)]"
    />
                      <span
      aria-hidden="true"
      className="pointer-events-none select-none font-editorial absolute top-20 left-5 text-6xl leading-none text-[#0E3C2C]/[0.06]"
    >
                        “
                      </span>
                      <span
      aria-hidden="true"
      className="pointer-events-none select-none font-editorial absolute bottom-4 right-5 text-6xl leading-none text-[#0E3C2C]/[0.06]"
    >
                        ”
                      </span>

                      <div className="relative z-10 flex flex-col items-center">
                        <div
      className={`flex h-12 w-12 items-center justify-center rounded-full border text-sm font-editorial tracking-[0.08em] ${isCenter ? "border-[#DDA15E]/50 bg-[#0E3C2C] text-[#FEFAE0]" : "border-[#283618]/18 bg-[#FEFAE0] text-[#283618]"}`}
    >
                          {item.initials}
                        </div>

                        <p className="mt-2.5 text-sm font-semibold tracking-[0.03em] text-[#283618]">
                          {item.displayName}
                        </p>

                        <div
      className="mt-1 flex items-center justify-center gap-0.5 text-[#BC6C25]"
      aria-label="5 out of 5 stars"
    >
                          {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" aria-hidden="true" />)}
                        </div>

                        <h3 className="mt-3 font-editorial text-xl lg:text-2xl font-medium text-[#283618] leading-snug text-balance">
                          {item.headline}
                        </h3>

                        <p
      className={`mt-3 text-xs leading-[1.72] text-[#424E2D] ${isCenter ? "line-clamp-none" : "line-clamp-6"}`}
    >
                          {item.quote}
                        </p>
                      </div>

                      <div className="relative z-10 mt-5 pt-3 border-t border-[#283618]/12 flex items-center justify-between text-[11px] font-subheading tracking-[0.12em] uppercase text-[#606C38]">
                        <span>{item.careFocus}</span>
                        <span className="font-ui font-semibold text-[#0E3C2C] normal-case tracking-normal">
                          {item.author}
                        </span>
                      </div>
                    </article>
                  </motion.div>;
  })}
            </div>

            {
    /* Mobile Clean Single-Card Slider */
  }
            <div className="md:hidden">
              <motion.article
    key={activeMod}
    initial={{ opacity: 0, x: 18 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.4, ease: easeSanctuary }}
    className={`relative flex flex-col justify-between p-6 text-center ${PEACEFUL_CARD_SURFACE}`}
  >
                <div className="flex flex-col items-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DDA15E]/50 bg-[#0E3C2C] text-sm font-editorial tracking-[0.08em] text-[#FEFAE0]">
                    {TESTIMONIALS[activeMod].initials}
                  </div>
                  <p className="mt-2.5 text-sm font-semibold text-[#283618]">
                    {TESTIMONIALS[activeMod].displayName}
                  </p>
                  <div className="mt-1 flex items-center gap-0.5 text-[#BC6C25]">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-current" aria-hidden="true" />)}
                  </div>
                  <h3 className="mt-3 font-editorial text-xl font-medium text-[#283618] leading-snug">
                    {TESTIMONIALS[activeMod].headline}
                  </h3>
                  <p className="mt-3 text-xs leading-[1.78] text-[#424E2D]">
                    {TESTIMONIALS[activeMod].quote}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#283618]/12 flex items-center justify-between text-[11px] font-subheading tracking-[0.12em] uppercase text-[#606C38]">
                  <span>{TESTIMONIALS[activeMod].careFocus}</span>
                  <span className="font-ui font-semibold text-[#0E3C2C] normal-case tracking-normal">
                    {TESTIMONIALS[activeMod].author}
                  </span>
                </div>
              </motion.article>
            </div>

            {
    /* Clean Slider Dots Bar */
  }
            <div className="mt-8 flex items-center justify-center">
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial slide">
                {TESTIMONIALS.map((item, idx) => {
    const active = idx === activeMod;
    return <button
      key={item.author}
      type="button"
      role="tab"
      aria-selected={active}
      aria-label={`View story from ${item.displayName}`}
      onClick={() => jumpToIndex(idx)}
      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${active ? "w-7 bg-[#0E3C2C]" : "w-2 bg-[#283618]/25 hover:bg-[#606C38]"}`}
    />;
  })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {
    /* Bottom Olive Consultation CTA */
  }
      <section className="bg-[#606C38] py-20">
        <div className="mx-auto max-w-[760px] px-6 text-center space-y-5">
          <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
            Your Journey Starts with a Conversation
          </h2>
          <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/92">
            Whether you’re seeking answers, relief, or a more natural approach to dentistry, our team is here to guide you.
          </p>
          <div className="pt-2">
            <AppLink
    to="/contact"
    className="btn-sama-pulse"
  >
              SCHEDULE A CONSULTATION
            </AppLink>
          </div>
        </div>
      </section>
    </div>;
};
export {
  TestimonialPage
};

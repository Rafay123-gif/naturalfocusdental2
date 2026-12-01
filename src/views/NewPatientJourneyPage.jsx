'use client';

import { SamaAccordion, SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem, StepGraphic } from "../components/BiologicGraphics";
const biologicDentistryBg = "/assets/images/biologic_dentistry_bg_1795452328105.jpg";
const wellnessBotanicalBg = "/assets/images/wellness_botanical_bg_1795452542725.jpg";
import {
  EVERGREEN_CARD_SURFACE,
  PEACEFUL_CARD_DARK_SECTION_SURFACE,
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard
} from "../components/ScrollPopCard";
const NEW_PATIENT_FAQS = [
  {
    question: "DO YOU SEE BOTH ADULTS AND CHILDREN?",
    answer: "Yes! We love caring for the whole family. Our approach changes with each stage of life\u2014from growth, breathing, oral habits, and prevention in children to restorative care, airway and TMJ concerns, facial wellness, and long-term health for adults.\nWe want Natural Focus to be a place where your family can grow with us."
  },
  {
    question: "DO YOU ACCEPT INSURANCE?",
    answer: "We work differently from a traditional insurance-driven office. Natural Focus is considered out-of-network with insurance plans, which gives our doctors greater freedom to recommend care based on what we believe is best for your individual needs rather than what an insurance plan chooses to cover.\nPayment is due at the time of your visit, and for patients with PPO benefits, our team is happy to file your claim on your behalf or provide the medical superbill. Your insurance company can then send any eligible reimbursement directly to you.\nWe\u2019ll also help you understand estimated benefits whenever possible so there are fewer surprises along the way."
  },
  {
    question: "WHY ARE YOU OUT-OF-NETWORK WITH INSURANCE?",
    answer: "It allows us to spend more time focused on you.\nOur approach often includes additional education, advanced technology, biocompatible materials, prevention, and evaluation of areas such as airway and function that may not fit neatly within traditional insurance limitations.\nBeing independent of insurance contracts allows us to personalize your care and recommend what we feel is appropriate for your health, while still helping you make use of any PPO benefits you may have."
  },
  {
    question: "CAN MY FAMILY SCHEDULE APPOINTMENTS TOGETHER?",
    answer: "Often, yes. Many of our families take advantage of coordinating appointments together, and some parents even schedule their own dental or wellness services while their children are being cared for.\nJust let our team know what you\u2019re hoping to coordinate, and we\u2019ll do our best to make your visit as convenient as possible."
  },
  {
    question: "WHAT SHOULD I BRING TO MY FIRST APPOINTMENT?",
    answer: "Please complete your new patient forms before your visit and bring your current insurance information if you would like us to assist with filing dental benefits.\nIf you have recent dental X-rays, CBCT imaging, sleep studies, medical reports, medication or supplement lists, or other records you think may be helpful, feel free to send those to our team ahead of time."
  },
  {
    question: "WHAT IF I FEEL NERVOUS OR UNSURE ABOUT MY VISIT?",
    answer: "You\u2019re definitely not alone.\nVisiting a new place\u2014or exploring a treatment you\u2019re not familiar with\u2014can sometimes feel a little uncertain, whether you\u2019re coming for Dental, Esthetics & Wellness, or Sleep/TMJ care.\nOur team focuses on education, communication, and comfort so you understand what we\u2019re seeing, what your options are, and what to expect before moving forward. Feel free to share any questions or concerns with us\u2014we want you to feel informed, comfortable, and confident throughout your experience."
  }
];
const NewPatientJourneyPage = () => {
  return <div>
      {
    /* Hero section using the live New Patient page main section photography */
  }
      <SamaHero
    kicker="Your Journey Starts Here"
    title="Welcome to Natural Focus"
    body="At Natural Focus Dental, Esthetics & Wellness, we believe great care starts with understanding the whole person—not simply treating one concern at a time."
    backgroundImage="https://naturalfocus.health/wp-content/uploads/2026/08/pexels-photo-39144834-39144834-scaled.jpg"
    imageClassName="object-center"
  />

      {
    /* Overlapping white curtain + 3 Step Columns */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-20 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mx-auto max-w-[780px] text-center space-y-4 mb-16">
            <OralSystemicEmblem className="mx-auto h-12 w-36 mb-4" />
            <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
              Whether you are visiting us for comprehensive dental care, safe mercury removal, advanced skin and facial rejuvenation, or sleep and airway health, we are dedicated to providing a comfortable, personalized, and transformative experience from the moment you walk through our doors.
            </p>
            <p className="text-xs font-semibold tracking-[0.08em] uppercase text-[#606C38]">
              Here is what you can expect during your journey with us:
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 pt-4">
            <ScrollPopCard staggerIndex={0} className={`${PEACEFUL_CARD_SURFACE} p-7 md:p-8 space-y-4`}>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <StepGraphic stepNumber="01" />
                  <BotanicalBalanceMark className="h-4 w-16 opacity-75" />
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-medium text-[#283618]">
                  1. Tell Us About You
                </h2>
                <div className="space-y-3 text-xs md:text-sm leading-[1.8] text-[#424E2D]">
                  <p>
                    Before your visit, we’ll ask you to complete your health history and share any concerns or goals you’d like us to know about.
                  </p>
                  <p>
                    This helps our team prepare for your visit and gives us a better understanding of what matters most to you.
                  </p>
                  <p>
                    Have previous records, X-rays, sleep studies, or other helpful information?
                  </p>
                  <p>
                    You’re welcome to send those ahead of your appointment as well.
                  </p>
                </div>
              </div>
            </ScrollPopCard>

            <ScrollPopCard staggerIndex={1} className={`${PEACEFUL_CARD_SURFACE} p-7 md:p-8 space-y-4`}>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <StepGraphic stepNumber="02" />
                  <BotanicalBalanceMark className="h-4 w-16 opacity-75" />
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-medium text-[#283618]">
                  2. Your First Visit
                </h2>
                <div className="space-y-3 text-xs md:text-sm leading-[1.8] text-[#424E2D]">
                  <p>Your first appointment is about looking, listening, and learning.</p>
                  <p>We don’t just look at a single tooth or skin concern—we look at the whole picture.</p>
                  <p>
                    <strong className="font-semibold text-[#0E3C2C]">We Listen:</strong> We take the time to understand your personal health history, aesthetic goals, and any concerns or discomfort you may be experiencing.
                  </p>
                  <p>
                    <strong className="font-semibold text-[#0E3C2C]">Advanced Diagnostics:</strong> Utilizing state-of-the-art technology, we perform a thorough evaluation of your dental health, jaw function, airway, and facial structure.
                  </p>
                  <p>
                    <strong className="font-semibold text-[#0E3C2C]">Collaborative Discussion:</strong> We walk you through our findings using clear visuals so you can fully understand your health and treatment options.
                  </p>
                </div>
              </div>
            </ScrollPopCard>

            <ScrollPopCard staggerIndex={2} className={`${PEACEFUL_CARD_SURFACE} p-7 md:p-8 space-y-4`}>
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between">
                  <StepGraphic stepNumber="03" />
                  <BotanicalBalanceMark className="h-4 w-16 opacity-75" />
                </div>
                <h2 className="font-editorial text-2xl md:text-3xl font-medium text-[#283618]">
                  3. Your Personalized Care Plan
                </h2>
                <div className="space-y-3 text-xs md:text-sm leading-[1.8] text-[#424E2D]">
                  <p>
                    After we gather the information we need, we’ll talk through what we see and help you understand your options.
                  </p>
                  <p>
                    You are always part of the decision-making process. We’ll help you prioritize what matters most and create a plan that fits your goals, timing, and comfort level.
                  </p>
                </div>
              </div>
            </ScrollPopCard>
          </div>
        </div>
      </section>

      {
    /* Looking Ahead: Exclusive Memberships (Olive Theme + Atmospheric Botanical Layer) */
  }
      <section className="relative overflow-hidden bg-[#606C38] py-20 md:py-24">
        <img
    src={biologicDentistryBg}
    alt=""
    aria-hidden="true"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-12"
  />
        <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#606C38]/92 via-[#606C38]/88 to-[#283618]/92"
  />
        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12]"
    style={{ fontSize: "clamp(1.85rem, 2.8vw, 2.6rem)" }}
  >
                Looking Ahead: Exclusive Memberships for Established Patients
              </h2>
              <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/92">
                Your care doesn’t stop after your initial treatment—it’s only just beginning!
              </p>
              <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/92">
                Once you complete your initial journey and officially become part of our patient family, we offer exclusive membership options for established patients designed to make continuous care more accessible and affordable.
              </p>

              <ScrollPopCard verticalStack darkSection className={`${PEACEFUL_CARD_DARK_SECTION_SURFACE} p-7 md:p-8 space-y-3`}>
                <div className="relative z-10 space-y-3">
                  <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                    Why Join Our Established Patient Membership?
                  </h3>
                  <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                    <strong className="font-semibold text-[#0E3C2C]">Ongoing Preventative Care:</strong> Keep your smile and wellness routine on track with routine check-ups included or discounted.
                  </p>
                  <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                    <strong className="font-semibold text-[#0E3C2C]">Exclusive Savings:</strong> Enjoy special member-only discounts on select dental treatments, esthetic enhancements, and skincare products.
                  </p>
                  <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                    Ask our team about our membership plans during your first visit, or speak with our team to find out how you can enroll after your initial treatment!
                  </p>
                </div>
              </ScrollPopCard>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_20px_50px_rgba(14,60,44,0.22)]">
                <img
    src={wellnessBotanicalBg}
    alt="Established Patient Membership & Wellness Program at Natural Focus"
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
    /* Stay Connected / One Family / Ready to Start (Distinct 3-Column Brand Kit Rhythm) */
  }
      <section className="bg-[#FAF7EF] py-20 md:py-24 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <ScrollPopCard staggerIndex={0} className={`${PEACEFUL_CARD_SURFACE} p-8 space-y-4`}>
              <div className="relative z-10 space-y-4">
                <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                  Stay Connected With Natural Focus
                </h3>
                <p className="text-xs md:text-sm leading-[1.8] text-[#424E2D]">
                  We hope your first visit is only the beginning.
                </p>
                <p className="text-xs md:text-sm leading-[1.8] text-[#424E2D]">
                  As an established patient, our team can continue supporting you through preventive care, education, personalized recommendations, and ongoing wellness resources for you and your family.
                </p>
              </div>
            </ScrollPopCard>

            <ScrollPopCard staggerIndex={1} className={`${PEACEFUL_CARD_SURFACE} p-8 space-y-4`}>
              <div className="relative z-10 space-y-4">
                <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                  One Family. Many Needs. One Connected Approach.
                </h3>
                <p className="text-xs md:text-sm leading-[1.8] text-[#424E2D]">
                  Life is busy—especially for families.
                </p>
                <p className="text-xs md:text-sm leading-[1.8] text-[#424E2D]">
                  One of the things our patients appreciate about Natural Focus is the ability to receive different types of care within one connected environment. While your child is here for dental care, you may be able to coordinate your own dental, facial wellness, or other services during the same visit.
                </p>
                <p className="text-xs md:text-sm leading-[1.8] text-[#424E2D]">
                  Just let our team know ahead of time, and we’ll do our best to coordinate your appointments.
                </p>
              </div>
            </ScrollPopCard>

            <ScrollPopCard staggerIndex={2} className={`${EVERGREEN_CARD_SURFACE} p-8 space-y-4`}>
              <div className="relative z-10 space-y-4">
                <div className="h-[2px] w-10 bg-[#DDA15E]" />
                <h3 className="font-editorial text-2xl font-medium text-[#FEFAE0]">
                  Ready to Start Your Journey?
                </h3>
                <p className="text-xs md:text-sm leading-[1.8] text-[#FEFAE0]/85">
                  Whether you’re looking for a new dental home, exploring a specific concern, or simply want to better understand your health, we’d love to meet you.
                </p>
              </div>
            </ScrollPopCard>
          </div>
        </div>
      </section>

      {
    /* New Patient FAQs (Warm Ivory Canvas) */
  }
      <section className="bg-[#FEFAE0] py-20 md:py-24">
        <div className="mx-auto max-w-[900px] px-6 md:px-10">
          <div className="mb-10 text-center">
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
              New Patient FAQs
            </h2>
          </div>

          <SamaAccordion items={NEW_PATIENT_FAQS} />
        </div>
      </section>
    </div>;
};
export {
  NewPatientJourneyPage
};

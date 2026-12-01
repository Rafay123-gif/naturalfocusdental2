'use client';

import { motion } from "motion/react";
import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
import {
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard,
  easeSanctuary
} from "../components/ScrollPopCard";
const DENTAL_TEAM = [
  {
    name: "Faith, RDA",
    role: "Practice Manager, Registered Dental Assistant",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T161754.532.png",
    paragraphs: [
      "Faith, a proud native of the DFW area, embarked on her dental assistant journey in 2013. Since then, she has expanded her dental knowledge and enhanced her skills. She holds certifications in nitrous oxide monitoring, sealant placement, and coronal polishing. Faith is also a member of the AADOM (American Association of Dental Office Management). As the first employee at our practice, Faith has played an integral role in our team\u2019s success. With her wealth of experience and enthusiasm for dentistry, Faith is always available to address any questions or concerns you may have.",
      "Outside of work, I enjoy spending time outdoors with my husband and three children, reading novels, and going to Burn Bootcamp.",
      "My favorite part about my job is getting to know our wonderful families and also spending time with the natural focus babies \u{1F642}",
      "Something I could never live without is music! I love listening to music and singing along."
    ]
  },
  {
    name: "Yi Chen, DMD",
    role: "Dentist",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/08/817-team-pic-vertical-3-scaled.png",
    paragraphs: [
      "Dr. Chen was born and raised in Chengdu, China. She graduated Summa Cum Laude from Tufts University School of Dental Medicine and also had 2-year advanced training in Orthodontics. Her knowledge and experience in general dentistry, together with her background in orthodontics, helps her gain a comprehensive understanding of oral health.",
      "Dr. Chen enjoys building long-lasting relationships with patients and always takes families\u2019 individual values into consideration. This often means help them make informed decisions with any treatment they are considering for themselves and their children. She is committed to continuing education and lifelong learning as seen in her affiliation with the Academy of General Dentistry. She is on her journey to pursue fellowship and mastership.",
      "Outside of work, I enjoy spending time spending time with my toddler and husband.",
      "My favorite part about my job is helping people out of pain, and doing it alongside a team I trust.",
      "Something I could never live without is Sichuanese Hot Pot!"
    ]
  },
  {
    name: "Sharese, RDH",
    role: "Lead Dental Hygienist",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T163857.353.png",
    paragraphs: [
      "Hi, I\u2019m Sharese! I\u2019m originally from Ashdown, Arkansas, and moved to Texas in 2018. I\u2019m happily married to my wonderful husband, De, and we have a sweet mini poodle named Chance, who keeps life fun and always puts a smile on our faces.",
      "I\u2019m the Lead Dental Hygienist at Natural Focus Dental, where I\u2019ve proudly been part of the team since March 2021. I\u2019ve been practicing dental hygiene since 2018, and I truly love what I do. My favorite part of being a hygienist is building genuine relationships with my patients, helping them achieve healthy, beautiful smiles, educating them about their oral health, and celebrating the progress they make over time.",
      "When I\u2019m not at the office, you\u2019ll usually find me traveling, spending quality time with my family, or relaxing and recharging. I enjoy exploring new places and making memories with the people I love.",
      "One thing I can\u2019t live without is my family. They are my greatest source of joy and support, and they inspire me to be the best version of myself both in and out of the office."
    ]
  },
  {
    name: "Ashley, RDH",
    role: "Registered Dental Hygienist",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T163953.601.png",
    paragraphs: [
      "Ashley has worked in the dental field since she was 16 years old! She continued to work as a dental assistant and front office staff member as she attended dental hygiene school. Ashley completed her bachelors of science in dental hygiene, graduating second in her class from Baylor College of Dentistry in 2006. She has been in private practice ever since. One of her favorite things about her career is building lifelong relationships with her patients. She helps them in all areas of nutrition and oral health.",
      "In 2020, Ashley decided to expand her knowledge and started training as a myofunctional therapist. Ashley has always had a passion for addressing root causes of all health concerns and specializing in myofunctional therapy helps patients that struggle with tongue tie restrictions, sleep disturbances, TMJ discomfort and plenty more.",
      "Outside of work, I enjoy planning adventures with my family.",
      "My favorite part about my job is the relationships built with patients over the years.",
      "Something I could never live without is... coffee! That\u2019s why I opened an organic coffee shop with my sisters!"
    ]
  },
  {
    name: "Tonya, RDH",
    role: "Registered Dental Hygienist",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T164041.580.png",
    paragraphs: [
      "Tonya was born and raised in Fort Worth, Texas. She graduated from Texas A&M Caruth School of Dental Hygiene in 2013, receiving her bachelor of science degree in dental hygiene. She also attended Collin College and received her associate\u2019s degree in business. Tonya enjoys working with both children and adults, providing individualized treatment for everyone. She admires delivering a beautiful smile to each and every of her patients through detail-oriented and thorough hygiene treatment, as well as providing individualized oral hygiene recommendations. Learning is her passion, and she is currently seeking her myofunctional therapy certification.",
      "In her spare time she enjoys spending time with her two boys and husband. Traveling, bible study, accounting, playing board games, jogging, and completing carpentry and DIY projects are some of the main activities you\u2019ll see her at her best when she\u2019s not at work."
    ]
  },
  {
    name: "Haley, RDA",
    role: "Lead Dental Assistant",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T164321.521.png",
    paragraphs: [
      "Haley joined our Natural Focus Team in 2020 as a Registered Dental Assistant and quickly rose to the role of lead clinical assistant. Her commitment to excellence is evident in her pursuit of additional education in orthodontics, airway, and sleep, demonstrating her dedication to enhancing patient care. Haley\u2019s genuine warmth and compassion make her a natural at connecting with our patients, brightening their day with her infectious smile. Haley\u2019s unwavering dedication, positive attitude, and diverse skill set enrich our practice, and we are truly fortunate to have her on our team.",
      "Outside of work, I enjoy training muay thai and jiu-jitsu, spending time with my kids, reading, shopping, and hanging out with friends.",
      "My favorite part about my job is that we are constantly learning new things and evolving at natural focus. From tracking orthodontic progress, learning advanced aesthetic technologies, or helping develop our sleep and TMJ services, I enjoy helping patients through personalized treatment plans that improve overall wellness.",
      "Something I could never live without, my kids, coffee, and a fresh mani/ pedi."
    ]
  },
  {
    name: "Laura, RDA",
    role: "Registered Dental Assistant",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T164151.914.png",
    paragraphs: [
      "Laura joined our team in 2023 as a Registered Dental Assistant, bringing her compassionate nature, attention to detail, and dedication to exceptional patient care. Originally from Houston, she loves creating a welcoming environment and helping patients feel comfortable and at ease throughout every visit. You\u2019ll often find Laura working chairside with the dentist, ensuring each appointment is as smooth and positive as possible. Passionate about continuing her education and growing in the dental field, Laura always looks for opportunities to expand her knowledge and provide the best care for her patients.",
      "Her favorite part of the job is helping patients feel confident both in and out of the dental chair. Seeing someone leave with a healthier smile and renewed confidence makes her work so rewarding.",
      "Outside the office, Laura enjoys spending quality time with her husband, their dog, and her family and friends\u2014whom she says she could never live without. She also loves staying active through fitness and strength training, making wellness an important part of her everyday life."
    ]
  },
  {
    name: "Sam, RDA",
    role: "Registered Dental Assistant",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/08/817-team-pic-vertical-4-scaled.png",
    paragraphs: ["Laura joined our team in 2026 as a Registered Dental Assistant,"]
  },
  {
    name: "Christina",
    role: "Smile Concierge",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/07/1.jpg",
    paragraphs: [
      "Christina is our smile concierge, welcoming every patient with warmth and a cheerful attitude. She\u2019s great with kids, a true people person, and has been brightening our front desk since 2025.",
      "Outside of work, I enjoy watching Braves baseball, NASCAR, and spending time with my family.",
      "My favorite part about my job is meeting new people.",
      "Something I could never live without is coffee."
    ]
  }
];
const ESTHETICS_TEAM = [
  {
    name: "Winford Ko, MD",
    role: "Medical Director",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T165001.110.png",
    studioLightBg: true,
    paragraphs: [
      "Dr. Winford Ko, our Medical Director, brings a wealth of experience from his background in emergency medicine. He has dedicated his career to providing emergency care with urgency and efficiency. As a father to a spirited toddler, he understands the balance between professional demands and personal responsibilities, appreciating the importance of self-care and well-being.",
      "Dr. Ko\u2019s passion for whole body health and his commitment to excellence are central to our approach at Natural Focus Esthetics & Wellness. His expertise ensures that we uphold the highest standards of care and innovation, aligning with our mission to help individuals feel their best from the inside out. Driven by a desire to enhance wellness and confidence, Dr. Ko supports our team in delivering transformative, noninvasive treatments."
    ]
  },
  {
    name: "Jasmine",
    role: "Licensed Esthetician",
    imageUrl: "https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T165056.392.png",
    studioLightBg: true,
    paragraphs: [
      "Jasmine brings warmth, dedication, and a deep knowledge of natural esthetics to every client interaction. As our lead esthetician and treatment consultant, she plays an essential role in guiding each guest through their personalized journey toward healthier skin, enhanced facial tone, and holistic wellness.",
      "With over a decade of experience in skincare and advanced esthetic services, Jasmine is known for her compassionate care and her commitment to education. She takes pride in helping clients feel confident from the inside out, using clean products and non-invasive technology that align with our natural philosophy.",
      "Outside of work, I enjoy traveling and making memories with my family.",
      "My favorite part about my job is helping patients feel confident in their own skin.",
      "Something I could never live without is my family, caffeine, & skincare."
    ]
  }
];
const TeamProfileCard = ({ member, index }) => {
  const num = String(index + 1).padStart(2, "0");
  const portraitBg = member.studioLightBg ? "bg-gradient-to-b from-[#FEFAE0] to-[#F3EAC8]" : "bg-gradient-to-b from-[#0E3C2C] to-[#283618]";
  return <ScrollPopCard
    verticalStack
    className={`grid grid-cols-1 gap-8 lg:gap-10 p-6 md:p-8 lg:grid-cols-12 ${PEACEFUL_CARD_SURFACE}`}
  >
      <div className="relative z-10 lg:col-span-4">
        <div
    className={`relative aspect-[3/4] w-full overflow-hidden rounded-xl md:rounded-2xl ${portraitBg}`}
  >
          <img
    src={member.imageUrl}
    alt={`${member.name} \u2014 ${member.role}`}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
  />
          <span className="font-editorial absolute top-3.5 left-3.5 rounded-lg bg-[#0E3C2C]/92 px-2.5 py-1 text-xs tracking-[0.14em] text-[#DDA15E] tabular-nums">
            {num}
          </span>
        </div>
      </div>

      <div className="relative z-10 lg:col-span-8 flex flex-col justify-between space-y-6">
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[#283618]/10 pb-4">
            <div>
              <h3 className="font-editorial text-2xl md:text-3xl font-medium text-[#283618] leading-tight">
                {member.name}
              </h3>
              <p className="font-subheading mt-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#606C38]">
                {member.role}
              </p>
            </div>
            <BotanicalBalanceMark className="hidden sm:block h-4 w-16 opacity-75 shrink-0 mt-1" />
          </div>

          <div className="mt-5 space-y-3.5 text-xs md:text-sm leading-[1.82] text-[#424E2D]">
            {member.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
          </div>
        </div>

        <div className="pt-4 border-t border-[#283618]/10 flex flex-wrap items-center justify-between gap-4">
          <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
            Schedule Appointment
          </AppLink>
          <span className="font-subheading text-[10px] tracking-[0.16em] uppercase text-[#BC6C25]">
            Frisco, TX
          </span>
        </div>
      </div>
    </ScrollPopCard>;
};
const MeetOurTeamPage = () => {
  return <div>
      {
    /* Hero section featuring full live Natural Focus Team portrait */
  }
      <SamaHero
    kicker="Meet Our Team"
    title="Our Dream Team"
    body="A thoughtful group of clinicians, hygienists, assistants, and wellness specialists united by gentle care, lifelong learning, and whole-body understanding."
    backgroundImage="https://naturalfocus.health/wp-content/uploads/2026/08/Website-pic-1-scaled.png"
    imageClassName="object-[center_22%]"
  >
        <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
          Schedule Appointment
        </AppLink>
        <AppLink
    to="/our-story"
    className="btn-sama-pulse"
  >
          Our Story
        </AppLink>
      </SamaHero>

      {
    /* Overlapping Curtain: Discipline Jump Strip + Yu Ting Wang Founder Feature */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-16 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          {
    /* Unboxed Editorial Section Directory */
  }
          <div className="mb-14 flex flex-wrap items-center justify-center gap-4 border-b border-[#283618]/12 pb-8 font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
            <a href="#founder" className="hover:text-[#0E3C2C] transition-colors whitespace-nowrap shrink-0">
              Founder &amp; Practice Owner
            </a>
            <span aria-hidden="true" className="text-[#BC6C25]">·</span>
            <a href="#dental-team" className="hover:text-[#0E3C2C] transition-colors whitespace-nowrap shrink-0">
              Natural Focus Dental ({DENTAL_TEAM.length})
            </a>
            <span aria-hidden="true" className="text-[#BC6C25]">·</span>
            <a href="#esthetics-team" className="hover:text-[#0E3C2C] transition-colors whitespace-nowrap shrink-0">
              Esthetics &amp; Wellness ({ESTHETICS_TEAM.length})
            </a>
          </div>

          <div id="founder" className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start scroll-mt-32">
            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, ease: easeSanctuary }}
    className="lg:col-span-5"
  >
              <div className="group aspect-[1291/1204] w-full overflow-hidden rounded-2xl md:rounded-3xl bg-[#0E3C2C] shadow-[0_24px_55px_rgba(14,60,44,0.16)]">
                <img
    src="https://naturalfocus.health/wp-content/uploads/2026/06/download-2026-06-14T160530.991.png"
    alt="Yu Ting Wang, DDS, Practice Owner"
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
  />
              </div>
            </motion.div>

            <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.08 }}
    transition={{ duration: 0.7, delay: 0.08, ease: easeSanctuary }}
    className="lg:col-span-7 space-y-6"
  >
              <div>
                <OralSystemicEmblem className="h-10 w-28 mb-4" />
                <h2
    className="font-editorial font-medium text-[#283618] leading-[1.1]"
    style={{ fontSize: "clamp(2rem, 3.2vw, 3rem)" }}
  >
                  Yu Ting Wang
                </h2>
                <p className="font-subheading mt-1 text-xs font-semibold tracking-[0.12em] uppercase text-[#BC6C25]">
                  DDS, Practice Owner
                </p>
              </div>

              <div className="space-y-4 text-sm md:text-base leading-[1.8] text-[#424E2D]">
                <p>
                  I’m Dr. Wang, a dentist, founder, and mom whose approach to care has been shaped by both advanced training and personal experience.
                </p>
                <p>
                  I earned my dental degree from the University at Buffalo School of Dental Medicine and am a Fellow of the Academy of General Dentistry. My additional training includes dental sleep medicine, IAOMT SMART certification, tongue-tie and airway education through The Breathe Institute, MyoMunchee certification, and continued study in functional and biologic dentistry.
                </p>
                <p>
                  I founded Natural Focus to create the kind of care I wanted for my own family: conservative, mercury-safe dentistry that considers the whole person, not only the tooth or symptom in front of us. That same philosophy inspired our growth into airway, sleep, esthetics, and wellness care.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 pt-4">
                <ScrollPopCard staggerIndex={0} className={`${PEACEFUL_CARD_SURFACE} p-6 md:p-7 space-y-3`}>
                  <div className="relative z-10 space-y-3">
                    <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                      Our Practice Goal
                    </h3>
                    <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                      We believe the best care begins with listening, understanding the bigger picture, and clearly explaining each option. As a team, our goal is to help every person make informed decisions that support long-term health, comfort, and function.
                    </p>
                    <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                      Whenever appropriate, we favor conservative treatment, thoughtful material choices, cleaner products, and care that supports the body’s natural ability to heal.
                    </p>
                  </div>
                </ScrollPopCard>

                <ScrollPopCard staggerIndex={1} className={`${PEACEFUL_CARD_SURFACE} p-6 md:p-7 space-y-3`}>
                  <div className="relative z-10 space-y-3">
                    <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                      Beyond the Practice
                    </h3>
                    <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                      Outside the office, we love traveling as a family. Experiencing different cultures, traditions, and ways of thinking helps me stay curious, open-minded, and respectful of the many perspectives our patients and team bring with them.
                    </p>
                    <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                      I also enjoy creating photo books and scrapbooks. It helps me slow down, and preserve meaningful memories.
                    </p>
                  </div>
                </ScrollPopCard>
              </div>

              <div className="pt-2">
                <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
                  Schedule Appointment
                </AppLink>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {
    /* Natural Focus Dental Team (Warm Ivory Canvas) */
  }
      <section id="dental-team" className="bg-[#FEFAE0] py-20 md:py-24 border-b border-[#283618]/12 scroll-mt-28">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#283618]/14 pb-6">
            <div>
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38] mb-2">
                DENTAL • AIRWAY • SLEEP
              </p>
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                Natural Focus Dental
              </h2>
            </div>
            <BotanicalBalanceMark className="h-6 w-24 opacity-80 shrink-0" />
          </div>

          <div className="space-y-8">
            {DENTAL_TEAM.map((member, index) => <TeamProfileCard key={member.name} member={member} index={index} />)}
          </div>
        </div>
      </section>

      {
    /* Natural Focus Esthetics and Wellness Team */
  }
      <section id="esthetics-team" className="bg-[#FAF7EF] py-20 md:py-24 border-b border-[#283618]/12 scroll-mt-28">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#283618]/14 pb-6">
            <div>
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#BC6C25] mb-2">
                FACE • SKIN • WHOLE-BODY WELLNESS
              </p>
              <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                Natural Focus Esthetics and Wellness
              </h2>
            </div>
            <BotanicalBalanceMark className="h-6 w-24 opacity-80 shrink-0" />
          </div>

          <div className="space-y-8">
            {ESTHETICS_TEAM.map((member, index) => <TeamProfileCard
    key={member.name}
    member={member}
    index={index}
    lightSurface
  />)}
          </div>
        </div>
      </section>

      {
    /* Olive Closing Invitation */
  }
      <section className="bg-[#606C38] py-20">
        <div className="mx-auto max-w-[760px] px-6 text-center space-y-5">
          <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] text-balance"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
            Ready to Meet Us in Person?
          </h2>
          <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/92">
            Whether you are visiting us for biologic dentistry, airway and sleep support, or esthetic wellness care, our team is honored to welcome your family.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <AppLink
    to={FLEXBOOK_URL}
    className="btn-sama-pulse"
  >
              BOOK MY VISIT
            </AppLink>
            <AppLink
    to="/new-patient-journey"
    className="btn-sama-pulse"
  >
              NEW PATIENT JOURNEY
            </AppLink>
          </div>
        </div>
      </section>
    </div>;
};
export {
  MeetOurTeamPage
};

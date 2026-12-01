'use client';

import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { AppLink } from "../components/RouterContext";
import { FiveBadgeStrip, SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark } from "../components/BiologicGraphics";
import {
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard
} from "../components/ScrollPopCard";
const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [returningPatient, setReturningPatient] = useState(false);
  const [newPatient, setNewPatient] = useState(false);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };
  return <div>
      {
    /* Hero section */
  }
      <SamaHero
    kicker="FRISCO, TX • (469) 252-0522"
    title="Contact & Location"
    backgroundImage="https://naturalfocus.health/wp-content/uploads/2026/07/NaturalFocus-MISC-9378-1024x682-1.jpg"
    imageClassName="object-center"
  />

      {
    /* Overlapping white curtain: Dental Emergency + Contact Form & Details */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-20 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            {
    /* Left Info Column */
  }
            <div className="lg:col-span-5 flex flex-col gap-10">
              <ScrollPopCard verticalStack className={`${PEACEFUL_CARD_SURFACE} p-8 space-y-4`}>
                <div className="relative z-10 space-y-4">
                  <BotanicalBalanceMark className="h-4 w-16 opacity-80" />
                  <h2 className="font-editorial text-2xl md:text-3xl font-medium text-[#283618]">
                    Dental Emergency?
                  </h2>
                  <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                    If you are experiencing difficulty breathing, uncontrolled bleeding, significant facial trauma, rapidly increasing swelling, or another serious medical emergency, call 911 or seek immediate emergency care.
                  </p>
                  <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                    For urgent dental concerns during or after office hours, call or text{" "}
                    <AppLink
    to="tel:+14692520522"
    className="font-semibold text-[#0E3C2C] underline underline-offset-2 hover:text-[#BC6C25] tabular-nums"
  >
                      (469) 252-0522
                    </AppLink>
                    .
                  </p>
                  <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                    Website forms and the virtual assistant are not monitored continuously and should not be used for urgent or emergency concerns.
                  </p>
                  <p className="text-xs md:text-sm leading-[1.75] text-[#424E2D]">
                    Whether you have a question about an appointment, or your care, send us a message and our team will help direct it to the right person.
                  </p>
                </div>
              </ScrollPopCard>

              <ScrollPopCard verticalStack className={`${PEACEFUL_CARD_SURFACE} p-8 space-y-6`}>
                <div className="relative z-10 space-y-6">
                  <div>
                    <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                      Phone Number &amp; Email
                    </h3>
                    <div className="mt-3 space-y-2 text-sm text-[#424E2D]">
                      <p className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 text-[#606C38]" aria-hidden="true" />
                        <AppLink
    to="tel:+14692520522"
    className="font-medium text-[#283618] hover:text-[#BC6C25] tabular-nums"
  >
                          (469) 252-0522
                        </AppLink>
                      </p>
                      <p className="flex items-center gap-2.5">
                        <Mail className="h-4 w-4 text-[#606C38]" aria-hidden="true" />
                        <AppLink
    to="mailto:dr.wang@naturalfocusdental.com"
    className="font-medium text-[#283618] hover:text-[#BC6C25] break-all"
  >
                          info@naturalfocusdental.com
                        </AppLink>
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-[#283618]/10">
                    <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                      Address
                    </h3>
                    <p className="mt-2.5 flex items-start gap-2.5 text-sm leading-[1.7] text-[#424E2D]">
                      <MapPin className="h-4 w-4 text-[#606C38] shrink-0 mt-1" aria-hidden="true" />
                      <span>
                        3535 Victory Group Way #100,
                        <br />
                        Frisco, TX 75034
                      </span>
                    </p>
                  </div>
                </div>
              </ScrollPopCard>
            </div>

            {
    /* Right Brand Kit Olive Form Card */
  }
            <div className="lg:col-span-7">
              <ScrollPopCard
    verticalStack
    darkSection
    className="rounded-2xl md:rounded-3xl bg-[#606C38] p-8 md:p-12 text-[#FEFAE0] shadow-[0_22px_55px_rgba(14,60,44,0.14)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.34),0_20px_48px_-10px_rgba(14,60,44,0.2)] transition-shadow duration-500 overflow-hidden"
  >
                <div className="relative z-10">
                  <div className="h-[2px] w-12 bg-[#DDA15E] mb-4" />
                  <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.12] mb-6"
    style={{ fontSize: "clamp(1.9rem, 3vw, 2.75rem)" }}
  >
                    How Can We Help?
                  </h2>

                  {submitted ? <div className="rounded-2xl bg-[#FEFAE0] p-8 space-y-3 text-[#283618]">
                    <h3 className="font-editorial text-2xl text-[#0E3C2C]">
                      Thank you for reaching out
                    </h3>
                    <p className="text-sm text-[#424E2D] leading-relaxed">
                      Your inquiry has been recorded. For immediate scheduling, you may call{" "}
                      <AppLink to="tel:+14692520522" className="font-semibold text-[#0E3C2C] underline">
                        (469) 252-0522
                      </AppLink>
                      .
                    </p>
                    <button
    type="button"
    onClick={() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setReturningPatient(false);
      setNewPatient(false);
    }}
    className="btn-sama-pulse mt-2"
  >
                      Send Another Question
                    </button>
                  </div> : <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium tracking-[0.06em] mb-1.5 text-[#FEFAE0]">
                        Name
                      </label>
                      <input
    id="contact-name"
    type="text"
    required
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Name"
    className="w-full rounded-xl bg-white px-4 py-3 text-sm text-[#283618] focus:outline-none"
  />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-medium tracking-[0.06em] mb-1.5 text-[#FEFAE0]">
                          Email
                        </label>
                        <input
    id="contact-email"
    type="email"
    required
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="Email"
    className="w-full rounded-xl bg-white px-4 py-3 text-sm text-[#283618] focus:outline-none"
  />
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-medium tracking-[0.06em] mb-1.5 text-[#FEFAE0]">
                          Phone
                        </label>
                        <input
    id="contact-phone"
    type="tel"
    value={phone}
    onChange={(e) => setPhone(e.target.value)}
    placeholder="Phone"
    className="w-full rounded-xl bg-white px-4 py-3 text-sm text-[#283618] focus:outline-none"
  />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6 py-2 text-[#FEFAE0]">
                      <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                        <input
    type="checkbox"
    checked={returningPatient}
    onChange={(e) => setReturningPatient(e.target.checked)}
    className="h-4 w-4 accent-[#0E3C2C]"
  />
                        <span>Returning Patient</span>
                      </label>
                      <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
                        <input
    type="checkbox"
    checked={newPatient}
    onChange={(e) => setNewPatient(e.target.checked)}
    className="h-4 w-4 accent-[#0E3C2C]"
  />
                        <span>New Patient</span>
                      </label>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium tracking-[0.06em] mb-1.5 text-[#FEFAE0]">
                        Message
                      </label>
                      <textarea
    id="contact-message"
    rows={4}
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    placeholder="Message"
    className="w-full rounded-xl bg-white px-4 py-3 text-sm text-[#283618] focus:outline-none"
  />
                    </div>

                    <div className="pt-2">
                      <button
    type="submit"
    className="btn-sama-pulse"
  >
                        SEND MY QUESTION
                      </button>
                    </div>
                  </form>}
                </div>
              </ScrollPopCard>
            </div>
          </div>
        </div>
      </section>

      {
    /* Badge strip + Trusted by Local Families (Warm Ivory Canvas) */
  }
      <section className="bg-[#FEFAE0] py-16 md:py-20 border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 space-y-12">
          <FiveBadgeStrip />

          <div className="mx-auto max-w-[740px] text-center space-y-3">
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.12]"
    style={{ fontSize: "clamp(1.85rem, 2.8vw, 2.6rem)" }}
  >
              Trusted by Local Families
            </h2>
            <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
              Recognized by local parents for providing thoughtful, family-centered care in the Dallas–Fort Worth community.
            </p>
          </div>
        </div>
      </section>

      {
    /* Location & Map Card */
  }
      <section className="bg-[#FAF7EF] py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <ScrollPopCard verticalStack className={`${PEACEFUL_CARD_SURFACE} p-8 md:p-10 space-y-8`}>
            <div className="relative z-10 space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                  <h3 className="font-editorial text-2xl md:text-3xl font-medium text-[#283618] flex items-center gap-2.5">
                    <MapPin className="h-5 w-5 text-[#606C38]" aria-hidden="true" />
                    <span>3535 Victory Group Way #100</span>
                  </h3>
                  <p className="text-sm text-[#424E2D]">
                    3535 Victory Group Way #100, Frisco, TX 75034, USA
                  </p>
                </div>

                <div className="shrink-0">
                  <AppLink
    to="https://maps.google.com/?q=3535+Victory+Group+Way+%23100,+Frisco,+TX+75034,+USA"
    className="btn-sama-pulse"
  >
                    Open in Maps
                  </AppLink>
                </div>
              </div>

              <div className="w-full overflow-hidden rounded-xl md:rounded-2xl bg-white shadow-sm">
                <iframe
    title="Natural Focus Dental, Esthetics & Wellness Location Map"
    src="https://maps.google.com/maps?q=3535%20Victory%20Group%20Way%20%23100%2C%20Frisco%2C%20TX%2075034&t=m&z=13&output=embed&iwloc=near"
    loading="lazy"
    className="h-[340px] md:h-[420px] w-full border-0 block"
    referrerPolicy="no-referrer-when-downgrade"
  />
              </div>
            </div>
          </ScrollPopCard>
        </div>
      </section>
    </div>;
};
export {
  ContactPage
};

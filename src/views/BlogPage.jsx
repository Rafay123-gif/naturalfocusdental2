'use client';

import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { SamaHero } from "../components/SiteChrome";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../data/blogPosts";
const wellnessBotanicalBg = "/assets/images/wellness_botanical_bg_1795452542725.jpg";
import {
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard
} from "../components/ScrollPopCard";
const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const leadPost = BLOG_POSTS[0];
  const filteredPosts = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch = !trimmed || post.title.toLowerCase().includes(trimmed) || post.excerpt.toLowerCase().includes(trimmed) || post.category.toLowerCase().includes(trimmed);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);
  const showLeadSplit = selectedCategory === "All" && searchQuery.trim() === "";
  const gridPosts = showLeadSplit ? filteredPosts.slice(1) : filteredPosts;
  return <div>
      {
    /* 1. Hero Section — Main Section Image & Heading from naturalfocus.health/blog/ */
  }
      <SamaHero
    kicker="NATURAL FOCUS JOURNAL"
    title="Blog"
    subtitle="Integrated Dental • Airway • Face • Wellness"
    body="Explore articles from Natural Focus Dental, Esthetics & Wellness covering biologic dentistry, sleep & airway health, facial fitness, skin renewal, and whole-body care."
    backgroundImage="https://naturalfocus.health/wp-content/uploads/2026/08/pexels-photo-39144834-39144834-scaled.jpg"
    imageClassName="object-center"
  >
        <AppLink to={FLEXBOOK_URL} className="btn-sama-pulse">
          Book My Visit
        </AppLink>
        <AppLink to="/services" className="btn-sama-pulse">
          Explore Services
        </AppLink>
      </SamaHero>

      {
    /* 2. Overlapping Crisp White Curtain — Blog Section Heading + Featured Article */
  }
      <section className="relative z-20 -mt-8 rounded-t-2xl bg-[#FAF7EF] py-16 md:py-24 shadow-[0_-18px_45px_rgba(14,60,44,0.14)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mx-auto max-w-[780px] text-center space-y-4 mb-14 md:mb-16">
            <OralSystemicEmblem className="mx-auto h-11 w-32" />
            <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
              Whole-Person Education
            </p>
            <h2
    className="font-editorial font-medium text-[#283618] leading-[1.14] text-balance"
    style={{ fontSize: "clamp(1.95rem, 3vw, 2.85rem)" }}
  >
              Blog
            </h2>
            <p className="text-sm md:text-base leading-[1.8] text-[#424E2D]">
              Thoughtful perspectives on oral health, breathing, restorative sleep, and natural esthetics from our Frisco care team.
            </p>
            <div className="mx-auto flex items-center justify-center gap-1.5">
              <span className="h-[2px] w-12 bg-[#606C38]" />
              <span className="h-[2px] w-3 bg-[#BC6C25]" />
            </div>
          </div>

          {
    /* Featured Lead Article Split */
  }
          <ScrollPopCard
    verticalStack
    className={`grid grid-cols-1 lg:grid-cols-12 items-stretch ${PEACEFUL_CARD_SURFACE}`}
  >
            <AppLink
    to={`/blog/${leadPost.slug}`}
    className="relative z-10 lg:col-span-7 block overflow-hidden bg-[#283618] aspect-[16/10] lg:aspect-auto lg:min-h-[380px]"
  >
              <img
    src={leadPost.featuredImage}
    alt={leadPost.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
  />
            </AppLink>

            <div className="relative z-10 lg:col-span-5 flex flex-col justify-between p-8 md:p-11">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-subheading text-[11px] font-medium tracking-[0.14em] uppercase text-[#606C38]">
                  <span className="text-[#BC6C25] font-semibold">Featured</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadPost.readTime}</span>
                </div>

                <h3
    className="mt-4 font-editorial font-medium text-[#283618] leading-[1.18]"
    style={{ fontSize: "clamp(1.55rem, 2.3vw, 2.15rem)" }}
  >
                  <AppLink
    to={`/blog/${leadPost.slug}`}
    className="hover:text-[#0E3C2C] transition-colors"
  >
                    {leadPost.title}
                  </AppLink>
                </h3>

                <p className="mt-4 text-sm leading-[1.8] text-[#424E2D]">
                  {leadPost.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#283618]/10 flex items-center justify-between gap-4">
                <span className="text-xs text-[#606C38]">{leadPost.date}</span>
                <AppLink to={`/blog/${leadPost.slug}`} className="btn-sama-pulse">
                  <span>Read Article</span>
                  <ArrowRight className="ml-2 h-3.5 w-3.5" aria-hidden="true" />
                </AppLink>
              </div>
            </div>
          </ScrollPopCard>
        </div>
      </section>

      {
    /* 3. Filter Bar + Warm Ivory Journal Archive Grid */
  }
      <section className="relative overflow-hidden bg-[#FEFAE0] py-16 md:py-24 border-b border-[#283618]/12">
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
    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FEFAE0]/94 via-[#FEFAE0]/84 to-[#FEFAE0]/95"
  />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 md:px-10">
          {
    /* Controls Header */
  }
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-12 border-b border-[#283618]/16">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
                  Browse Articles
                </p>
                <BotanicalBalanceMark className="h-4 w-14 opacity-75" />
              </div>

              <div
    role="tablist"
    aria-label="Filter blog articles by topic"
    className="flex flex-wrap items-center gap-2"
  >
                {BLOG_CATEGORIES.map((category) => {
    const active = selectedCategory === category;
    return <button
      key={category}
      type="button"
      role="tab"
      aria-selected={active}
      onClick={() => setSelectedCategory(category)}
      className={`font-subheading rounded-xl px-4 py-2 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${active ? "bg-[#0E3C2C] text-[#FEFAE0]" : "bg-white text-[#283618] hover:text-[#0E3C2C]"}`}
    >
                      {category}
                    </button>;
  })}
              </div>
            </div>

            {
    /* Search Input */
  }
            <div className="w-full lg:w-80">
              <label htmlFor="blog-search" className="sr-only">
                Search blog articles
              </label>
              <div className="flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 shadow-[0_8px_22px_-8px_rgba(14,60,44,0.08)]">
                <Search className="h-4 w-4 text-[#606C38] shrink-0" aria-hidden="true" />
                <input
    id="blog-search"
    type="search"
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    placeholder="Search dental, airway, esthetics..."
    className="w-full bg-transparent text-xs md:text-sm text-[#283618] placeholder:text-[#606C38]/70 focus:outline-none"
  />
                {searchQuery && <button
    type="button"
    aria-label="Clear search"
    onClick={() => setSearchQuery("")}
    className="text-[#606C38] hover:text-[#283618] cursor-pointer"
  >
                    <X className="h-3.5 w-3.5" />
                  </button>}
              </div>
            </div>
          </div>

          {
    /* Grid Results */
  }
          {gridPosts.length === 0 ? <div className={`p-12 text-center space-y-4 ${PEACEFUL_CARD_SURFACE}`}>
              <p className="font-editorial text-2xl text-[#283618]">
                No matching articles found
              </p>
              <p className="text-sm text-[#424E2D]">
                Try choosing another topic or clearing your search filter.
              </p>
              <div className="pt-2">
                <button
    type="button"
    onClick={() => {
      setSelectedCategory("All");
      setSearchQuery("");
    }}
    className="btn-sama-pulse"
  >
                  Show All Articles
                </button>
              </div>
            </div> : <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post, idx) => <ScrollPopCard
    key={post.slug}
    staggerIndex={idx % 3}
    className={`flex flex-col ${PEACEFUL_CARD_SURFACE}`}
  >
                  <AppLink
    to={`/blog/${post.slug}`}
    className="relative z-10 block aspect-[16/10] w-full overflow-hidden bg-[#FEFAE0]"
  >
                    <img
    src={post.featuredImage}
    alt={post.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
  />
                  </AppLink>

                  <div className="relative z-10 flex flex-1 flex-col justify-between p-7">
                    <div>
                      <p className="font-subheading text-[10px] font-medium tracking-[0.14em] uppercase text-[#606C38]">
                        <span className="text-[#BC6C25] font-semibold">{post.category}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{post.date}</span>
                        <span aria-hidden="true" className="mx-1.5">·</span>
                        <span>{post.readTime}</span>
                      </p>

                      <h3 className="mt-3 font-editorial text-xl md:text-[22px] font-medium text-[#283618] leading-snug">
                        <AppLink
    to={`/blog/${post.slug}`}
    className="hover:text-[#0E3C2C] transition-colors"
  >
                          {post.title}
                        </AppLink>
                      </h3>

                      <p className="mt-3 text-xs md:text-sm leading-[1.75] text-[#424E2D] line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#283618]/10 flex items-center justify-between">
                      <AppLink
    to={`/blog/${post.slug}`}
    className="inline-flex items-center gap-1.5 font-subheading text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0E3C2C] hover:text-[#BC6C25] transition-colors"
  >
                        <span>Read More</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </AppLink>
                    </div>
                  </div>
                </ScrollPopCard>)}
            </div>}
        </div>
      </section>

      {
    /* 4. Bottom Evergreen Sanctuary Callout */
  }
      <section className="bg-[#0E3C2C] py-20 md:py-24 text-[#FEFAE0]">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <ScrollPopCard
    verticalStack
    darkSection
    className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 rounded-2xl md:rounded-3xl bg-[#283618]/55 p-8 md:p-12 shadow-[0_18px_46px_-12px_rgba(7,26,18,0.3)] hover:shadow-[0_26px_64px_-8px_rgba(221,161,94,0.36),0_20px_48px_-10px_rgba(7,26,18,0.4)] transition-shadow duration-500 overflow-hidden"
  >
            <div className="relative z-10 lg:col-span-8 space-y-3">
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DDA15E]">
                Personalized Guidance
              </p>
              <h2
    className="font-editorial font-medium text-[#FEFAE0] leading-[1.15] text-balance"
    style={{ fontSize: "clamp(1.75rem, 2.8vw, 2.5rem)" }}
  >
                Have Questions About What You Read?
              </h2>
              <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/88 max-w-[650px]">
                Every smile, airway, and skin journey is personal. Schedule a visit at our Frisco sanctuary and our team will gladly walk through options tailored to you.
              </p>
            </div>
            <div className="relative z-10 lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <AppLink to={FLEXBOOK_URL} className="btn-sama-pulse">
                <span>Book Consultation</span>
                <ArrowUpRight className="ml-1.5 h-3.5 w-3.5 text-[#DDA15E]" aria-hidden="true" />
              </AppLink>
              <AppLink
    to="/contact"
    className="inline-flex items-center justify-center rounded-full border border-[#DDA15E]/50 px-5 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#FEFAE0] hover:bg-[#DDA15E] hover:text-[#0E3C2C] transition-colors"
  >
                Contact Us
              </AppLink>
            </div>
          </ScrollPopCard>
        </div>
      </section>
    </div>;
};
export {
  BlogPage
};

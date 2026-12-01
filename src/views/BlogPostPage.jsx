'use client';

import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
import { AppLink, FLEXBOOK_URL } from "../components/RouterContext";
import { BotanicalBalanceMark, OralSystemicEmblem } from "../components/BiologicGraphics";
import {
  getAdjacentPosts,
  getPostBySlug,
  getRelatedPosts
} from "../data/blogPosts";
import {
  PEACEFUL_CARD_SURFACE,
  ScrollPopCard
} from "../components/ScrollPopCard";
const renderBlock = (block, index) => {
  switch (block.type) {
    case "heading":
      return <div key={index} className="pt-6 pb-1">
          <div className="mb-3 h-[2px] w-10 bg-[#BC6C25]" />
          <h2
        className="font-editorial font-medium text-[#283618] leading-[1.2]"
        style={{ fontSize: "clamp(1.45rem, 2.2vw, 1.95rem)" }}
      >
            {block.text}
          </h2>
        </div>;
    case "subheading":
      return <h3
        key={index}
        className="font-editorial text-xl md:text-[22px] font-medium text-[#0E3C2C] pt-3"
      >
          {block.text}
        </h3>;
    case "paragraph":
      return <p key={index} className="text-[15.5px] md:text-base leading-[1.88] text-[#424E2D]">
          {block.text}
        </p>;
    case "list":
      return <ul
        key={index}
        className="my-2 space-y-3 rounded-2xl bg-[#FEFAE0]/85 p-6 md:p-7"
      >
          {block.items.map((item) => <li key={item} className="flex items-start gap-3 text-sm md:text-[15.5px] leading-[1.7] text-[#283618]">
              <CheckCircle2
        className="mt-1 h-4 w-4 text-[#606C38] shrink-0"
        aria-hidden="true"
      />
              <span>{item}</span>
            </li>)}
        </ul>;
    case "callout":
      return <blockquote
        key={index}
        className="my-4 rounded-2xl border-l-4 border-[#0E3C2C] bg-[#FEFAE0] px-6 py-5 md:px-8 md:py-6"
      >
          {block.title && <p className="font-subheading text-[11px] font-semibold tracking-[0.16em] uppercase text-[#BC6C25] mb-2">
              {block.title}
            </p>}
          <p className="font-editorial italic text-lg md:text-xl leading-[1.6] text-[#0E3C2C]">
            {block.text}
          </p>
        </blockquote>;
    case "note":
      return <p
        key={index}
        className="pt-6 mt-6 border-t border-[#283618]/12 text-xs leading-[1.7] italic text-[#606C38]"
      >
          {block.text}
        </p>;
    default:
      return null;
  }
};
const BlogPostPage = ({ slug }) => {
  const post = getPostBySlug(slug);
  if (!post) {
    return <section className="bg-[#0E3C2C] pt-44 pb-28 px-6 text-center">
        <div className="mx-auto max-w-[680px] rounded-2xl md:rounded-3xl bg-[#FAF7EF] p-10 md:p-14 shadow-[0_18px_45px_rgba(14,60,44,0.22)] space-y-5">
          <OralSystemicEmblem className="mx-auto h-10 w-28" />
          <h1 className="font-editorial text-3xl font-medium text-[#283618]">
            Article Not Found
          </h1>
          <p className="text-sm md:text-base text-[#424E2D] leading-[1.8]">
            We could not find the article you were looking for. Browse our complete Natural Focus Journal below.
          </p>
          <div className="pt-2">
            <AppLink to="/blog" className="btn-sama-pulse">
              <ArrowLeft className="mr-2 h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Blog</span>
            </AppLink>
          </div>
        </div>
      </section>;
  }
  const relatedPosts = getRelatedPosts(post, 3);
  const { previous, next } = getAdjacentPosts(post.slug);
  return <div>
      {
    /* 1. Editorial Article Header Band */
  }
      <section className="bg-[#0E3C2C] text-[#FEFAE0] pt-40 sm:pt-44 md:pt-52 pb-24 md:pb-28">
        <div className="mx-auto max-w-[960px] px-6 md:px-10">
          <div className="mb-8">
            <AppLink
    to="/blog"
    className="inline-flex items-center gap-2 font-subheading text-[11px] font-medium tracking-[0.16em] uppercase text-[#DDA15E] hover:text-[#FEFAE0] transition-colors"
  >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Journal Articles</span>
            </AppLink>
          </div>

          <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    className="space-y-5"
  >
            <p className="font-subheading text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DDA15E]">
              <span>{post.category}</span>
              <span aria-hidden="true" className="mx-2 text-[#FEFAE0]/45">·</span>
              <span className="text-[#FEFAE0]/90">{post.date}</span>
              <span aria-hidden="true" className="mx-2 text-[#FEFAE0]/45">·</span>
              <span className="text-[#FEFAE0]/90">{post.readTime}</span>
            </p>

            <h1
    className="font-editorial font-medium leading-[1.12] text-[#FEFAE0] text-balance"
    style={{ fontSize: "clamp(2rem, 3.8vw, 3.25rem)" }}
  >
              {post.title}
            </h1>

            <p className="text-sm md:text-base leading-[1.8] text-[#FEFAE0]/88 max-w-[740px]">
              {post.excerpt}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs text-[#FEFAE0]/80">
              <span className="font-medium text-[#FEFAE0]">{post.author}</span>
              <span aria-hidden="true" className="text-[#DDA15E]">·</span>
              <span>{post.authorRole}</span>
              <span aria-hidden="true" className="text-[#DDA15E]">·</span>
              <span>Frisco, TX</span>
            </div>
          </motion.div>
        </div>
      </section>

      {
    /* 2. Overlapping White Reading Curtain: Hero Photo + Structured Prose */
  }
      <article className="relative z-20 -mt-10 rounded-t-2xl bg-[#FAF7EF] pb-20 md:pb-24 shadow-[0_-18px_45px_rgba(14,60,44,0.16)] border-b border-[#283618]/12">
        <div className="mx-auto max-w-[960px] px-6 md:px-10 pt-10 md:pt-14">
          {
    /* Featured Article Photograph */
  }
          <div className="overflow-hidden rounded-2xl md:rounded-3xl bg-[#FEFAE0] shadow-[0_20px_55px_rgba(14,60,44,0.12)] aspect-[16/9]">
            <img
    src={post.featuredImage}
    alt={post.title}
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center"
  />
          </div>
        </div>

        {
    /* Single-Column Reading Body */
  }
        <div className="mx-auto max-w-[740px] px-6 md:px-10 pt-12 md:pt-14 space-y-5">
          {post.blocks.map((block, index) => renderBlock(block, index))}

          {
    /* Article Appointment CTA Card */
  }
          <ScrollPopCard
    verticalStack
    wrapperClassName="mt-12"
    className={`${PEACEFUL_CARD_SURFACE} p-7 md:p-9 space-y-4`}
  >
            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <p className="font-subheading text-[11px] font-semibold tracking-[0.16em] uppercase text-[#BC6C25]">
                  Natural Focus Dental, Esthetics &amp; Wellness
                </p>
                <BotanicalBalanceMark className="h-4 w-14 opacity-75 shrink-0" />
              </div>
              <h3 className="font-editorial text-2xl font-medium text-[#283618]">
                Take the Next Step With Our Team
              </h3>
              <p className="text-sm leading-[1.78] text-[#424E2D]">
                Whether you are interested in biocompatible restorative dentistry, sleep and airway evaluations, or needle-free esthetic care, we welcome your questions at 3535 Victory Group Way, Suite 100 in Frisco.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <AppLink to={post.ctaHref || FLEXBOOK_URL} className="btn-sama-pulse">
                  <span>{post.ctaLabel}</span>
                  <ArrowUpRight className="ml-1.5 h-3.5 w-3.5 text-[#DDA15E]" aria-hidden="true" />
                </AppLink>
                <AppLink
    to="/contact"
    className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-[11px] font-semibold tracking-[0.12em] uppercase text-[#283618] shadow-sm hover:text-[#0E3C2C] transition-colors"
  >
                  Contact Our Team
                </AppLink>
              </div>
            </div>
          </ScrollPopCard>

          {
    /* Previous / Next Article Navigator */
  }
          {(previous || next) && <nav
    aria-label="Article navigation"
    className="mt-12 pt-8 border-t border-[#283618]/12 grid grid-cols-1 sm:grid-cols-2 gap-6"
  >
              <div>
                {previous && <ScrollPopCard
    staggerIndex={0}
    className={`${PEACEFUL_CARD_SURFACE} h-full`}
  >
                    <AppLink
    to={`/blog/${previous.slug}`}
    className="relative z-10 block p-5 h-full"
  >
                      <span className="inline-flex items-center gap-1.5 font-subheading text-[10px] font-semibold tracking-[0.16em] uppercase text-[#606C38]">
                        <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                        <span>Previous Article</span>
                      </span>
                      <p className="mt-2 font-editorial text-lg text-[#283618] group-hover:text-[#0E3C2C] leading-snug">
                        {previous.title}
                      </p>
                    </AppLink>
                  </ScrollPopCard>}
              </div>
              <div>
                {next && <ScrollPopCard
    staggerIndex={1}
    className={`${PEACEFUL_CARD_SURFACE} h-full`}
  >
                    <AppLink
    to={`/blog/${next.slug}`}
    className="relative z-10 block p-5 sm:text-right h-full"
  >
                      <span className="inline-flex items-center gap-1.5 font-subheading text-[10px] font-semibold tracking-[0.16em] uppercase text-[#606C38]">
                        <span>Next Article</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                      <p className="mt-2 font-editorial text-lg text-[#283618] group-hover:text-[#0E3C2C] leading-snug">
                        {next.title}
                      </p>
                    </AppLink>
                  </ScrollPopCard>}
              </div>
            </nav>}
        </div>
      </article>

      {
    /* 3. Related Reading Strip */
  }
      <section className="bg-[#FEFAE0] py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-subheading text-[11px] font-semibold tracking-[0.18em] uppercase text-[#606C38]">
                Continue Reading
              </p>
              <h2
    className="mt-1.5 font-editorial font-medium text-[#283618] leading-[1.15]"
    style={{ fontSize: "clamp(1.75rem, 2.6vw, 2.35rem)" }}
  >
                Related Articles From Our Journal
              </h2>
            </div>
            <AppLink
    to="/blog"
    className="inline-flex items-center gap-1.5 font-subheading text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0E3C2C] hover:text-[#BC6C25] transition-colors"
  >
              <span>View All Posts</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </AppLink>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPosts.map((rel, idx) => <ScrollPopCard
    key={rel.slug}
    staggerIndex={idx % 3}
    className={`flex flex-col ${PEACEFUL_CARD_SURFACE}`}
  >
                <AppLink
    to={`/blog/${rel.slug}`}
    className="relative z-10 block aspect-[16/10] w-full overflow-hidden bg-[#FEFAE0]"
  >
                  <img
    src={rel.featuredImage}
    alt={rel.title}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
  />
                </AppLink>
                <div className="relative z-10 flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="font-subheading text-[10px] font-medium tracking-[0.14em] uppercase text-[#606C38]">
                      <span className="text-[#BC6C25] font-semibold">{rel.category}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{rel.readTime}</span>
                    </p>
                    <h3 className="mt-2.5 font-editorial text-xl font-medium text-[#283618] leading-snug">
                      <AppLink
    to={`/blog/${rel.slug}`}
    className="hover:text-[#0E3C2C] transition-colors"
  >
                        {rel.title}
                      </AppLink>
                    </h3>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#283618]/10">
                    <AppLink
    to={`/blog/${rel.slug}`}
    className="inline-flex items-center gap-1.5 font-subheading text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0E3C2C] hover:text-[#BC6C25] transition-colors"
  >
                      <span>Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
  BlogPostPage
};

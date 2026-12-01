'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useLayoutEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { RouterProvider, useRouter } from './components/RouterContext';
import { SharedFooter, SharedHeader } from './components/SiteChrome';
import { HomePage } from './views/HomePage';
import { DentalPage } from './views/DentalPage';
import { SleepTmjPage } from './views/SleepTmjPage';
import { OurStoryPage } from './views/OurStoryPage';
import { MeetOurTeamPage } from './views/MeetOurTeamPage';
import { SmileGalleryPage } from './views/SmileGalleryPage';
import { NewPatientJourneyPage } from './views/NewPatientJourneyPage';
import { TestimonialPage } from './views/TestimonialPage';
import { ContactPage } from './views/ContactPage';
import { ServicesPage } from './views/ServicesPage';
import { BlogPage } from './views/BlogPage';
import { BlogPostPage } from './views/BlogPostPage';
import { EstheticsWellnessPage } from './views/EstheticsWellnessPage';
import { DentalServiceDetailPage } from './views/DentalServiceDetailPage';
import { DENTAL_SERVICE_BY_SLUG } from './data/dentalServices';
import { EstheticsServiceDetailPage } from './views/EstheticsServiceDetailPage';
import { ESTHETICS_SERVICE_BY_SLUG } from './data/estheticsServices';

const scrollPageTop = () => {
  if (typeof window === 'undefined') return;
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const PageRouterView = () => {
  const { currentPath } = useRouter();
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    setHasNavigated(true);
  }, []);

  useIsomorphicLayoutEffect(() => {
    scrollPageTop();
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/blog') {
      return <BlogPage />;
    }
    if (currentPath.startsWith('/blog/')) {
      return <BlogPostPage slug={currentPath.slice('/blog/'.length)} />;
    }

    const cleanSlug = currentPath.startsWith('/') ? currentPath.slice(1) : currentPath;
    if (DENTAL_SERVICE_BY_SLUG[cleanSlug]) {
      return <DentalServiceDetailPage service={DENTAL_SERVICE_BY_SLUG[cleanSlug]} />;
    }
    if (ESTHETICS_SERVICE_BY_SLUG[cleanSlug]) {
      return <EstheticsServiceDetailPage service={ESTHETICS_SERVICE_BY_SLUG[cleanSlug]} />;
    }

    switch (currentPath) {
      case '/dental':
        return <DentalPage />;
      case '/esthetics-wellness':
        return <EstheticsWellnessPage />;
      case '/sleep-tmj':
        return <SleepTmjPage />;
      case '/our-story':
        return <OurStoryPage />;
      case '/meet-our-team':
        return <MeetOurTeamPage />;
      case '/smile-gallery':
        return <SmileGalleryPage />;
      case '/new-patient-journey':
        return <NewPatientJourneyPage />;
      case '/testimonial':
        return <TestimonialPage />;
      case '/contact':
        return <ContactPage />;
      case '/services':
        return <ServicesPage />;
      case '/':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip bg-[#FEFAE0] text-[#283618]">
      <SharedHeader />
      <main className="flex-1">
        <AnimatePresence
          mode="wait"
          onExitComplete={scrollPageTop}
        >
          <motion.div
            key={currentPath}
            initial={hasNavigated ? { opacity: 0 } : { opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <SharedFooter />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
    >
      <RouterProvider>
        <PageRouterView />
      </RouterProvider>
    </MotionConfig>
  );
}

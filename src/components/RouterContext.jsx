'use client';

import React, { createContext, useContext, useEffect } from 'react';
import { usePathname, useRouter as useNextRouter } from 'next/navigation';

export const FLEXBOOK_URL = 'https://www.flexbook.me/nfdental/1';

const RouterContext = createContext({
  currentPath: '/',
  navigate: () => {},
});

const normalizePath = (path) => {
  if (!path || path === '/') return '/';
  const cleaned = path.split('?')[0].split('#')[0].replace(/\/+$/, '');
  return cleaned || '/';
};

const scrollToTopInstant = () => {
  if (typeof window === 'undefined') return;
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
};

export const RouterProvider = ({ children }) => {
  const pathname = usePathname();
  const nextRouter = useNextRouter();
  const currentPath = normalizePath(pathname || '/');

  useEffect(() => {
    scrollToTopInstant();
  }, [currentPath]);

  const navigate = (to) => {
    if (to === '#') return;
    if (to.startsWith('http://') || to.startsWith('https://') || to.startsWith('tel:') || to.startsWith('mailto:')) {
      return;
    }
    const next = normalizePath(to);
    if (next !== currentPath) {
      nextRouter.push(next, { scroll: false });
      scrollToTopInstant();
      if (typeof window !== 'undefined') {
        requestAnimationFrame(scrollToTopInstant);
      }
    } else if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  };

  return (
    <RouterContext.Provider value={{ currentPath, navigate }}>
      {children}
    </RouterContext.Provider>
  );
};

export const useRouter = () => useContext(RouterContext);

export const AppLink = ({ to, onClick, children, ...rest }) => {
  const { navigate } = useRouter();
  const isExternal =
    to.startsWith('http://') ||
    to.startsWith('https://') ||
    to.startsWith('tel:') ||
    to.startsWith('mailto:');

  const handleClick = (e) => {
    if (onClick) onClick(e);
    if (to === '#') {
      e.preventDefault();
      return;
    }
    if (!isExternal && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      navigate(to);
    }
  };

  return (
    <a
      href={to}
      onClick={handleClick}
      target={to.startsWith('http') ? '_blank' : undefined}
      rel={to.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...rest}
    >
      {children}
    </a>
  );
};

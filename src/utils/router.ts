import { useEffect, useState, useCallback } from 'react';
import { ADMIN_ROUTE, LEGAL_ROUTES, ROUTES, type RoutePath } from '../data/siteContent';

const ALL_ROUTES = [...ROUTES, ...LEGAL_ROUTES, ADMIN_ROUTE];
const VALID_PATHS = new Set<string>(ALL_ROUTES.map((r) => r.path));

export function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return VALID_PATHS.has(cleaned) ? (cleaned as RoutePath) : '/';
}

export interface NavigationState {
  path: RoutePath;
  hash: string;
  search: string;
}

export function useRouter() {
  const [navState, setNavState] = useState<NavigationState>(() => ({
    path: normalizePath(window.location.pathname),
    hash: window.location.hash,
    search: window.location.search,
  }));

  useEffect(() => {
    const handlePopState = () => {
      setNavState({
        path: normalizePath(window.location.pathname),
        hash: window.location.hash,
        search: window.location.search,
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document title and meta description per route
  useEffect(() => {
    const meta = ALL_ROUTES.find((r) => r.path === navState.path) || ROUTES[0];
    document.title = meta.title;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', content);
      }
    };

    updateMeta('meta[name="description"]', meta.description);
    updateMeta('meta[property="og:title"]', meta.title);
    updateMeta('meta[property="og:description"]', meta.description);
  }, [navState.path]);

  // Handle scroll on route/hash change, respecting prefers-reduced-motion
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (navState.hash) {
      const targetId = navState.hash.replace(/^#/, '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        return;
      }
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'instant',
    });
  }, [navState.path, navState.hash]);

  const navigate = useCallback((to: string) => {
    const url = new URL(to, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const nextSearch = url.search;
    const nextHash = url.hash;
    const fullTarget = `${nextPath}${nextSearch}${nextHash}`;

    if (
      window.location.pathname + window.location.search + window.location.hash !==
      fullTarget
    ) {
      window.history.pushState({}, '', fullTarget);
    }

    setNavState({
      path: nextPath,
      hash: nextHash,
      search: nextSearch,
    });
  }, []);

  return {
    path: navState.path,
    hash: navState.hash,
    search: navState.search,
    navigate,
  };
}

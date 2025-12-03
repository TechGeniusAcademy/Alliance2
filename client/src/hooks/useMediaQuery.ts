import { useState, useEffect } from 'react';
import { BREAKPOINTS } from '../constants';

type Breakpoint = keyof typeof BREAKPOINTS;

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }
    
    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener('change', listener);
    
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}

export function useBreakpoint(breakpoint: Breakpoint): boolean {
  return useMediaQuery(`(min-width: ${BREAKPOINTS[breakpoint]}px)`);
}

export function useIsMobile(): boolean {
  return !useBreakpoint('tablet');
}

export function useIsTablet(): boolean {
  const isTablet = useBreakpoint('tablet');
  const isLaptop = useBreakpoint('laptop');
  return isTablet && !isLaptop;
}

export function useIsDesktop(): boolean {
  return useBreakpoint('laptop');
}

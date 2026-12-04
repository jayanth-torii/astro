'use client';

import { useEffect, useRef } from 'react';

/**
 * Android/phone Back closes an open overlay instead of leaving the page.
 *
 * While `open`, one same-URL history entry is pushed (tagged with a marker).
 * Back pops it and we call `onClose`. If the overlay closes some other way,
 * our entry is popped so Back needs only one press afterwards.
 * Phones only; desktop keeps normal history.
 */
export function useBackClose(open: boolean, onClose: () => void) {
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open || typeof window === 'undefined') return;
    if (!window.matchMedia('(max-width: 767.98px)').matches) return;

    const marker = Math.random().toString(36).slice(2);
    // Keep Next's router state on the entry, or the App Router treats the pop as unknown.
    window.history.pushState({ ...(window.history.state ?? {}), __overlay: marker }, '');

    let poppedByBack = false;
    const onPop = () => {
      poppedByBack = true;
      onCloseRef.current();
    };
    window.addEventListener('popstate', onPop);

    return () => {
      window.removeEventListener('popstate', onPop);
      if (!poppedByBack && window.history.state?.__overlay === marker) {
        window.history.back();
      }
    };
  }, [open]);
}

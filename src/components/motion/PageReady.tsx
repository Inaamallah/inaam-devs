"use client";

import { useEffect } from "react";

export const PAGE_READY = "page:ready";

declare global {
  interface Window {
    __pageReady?: string;
  }
}

/**
 * Render as the LAST child of every page. Its effect runs only after the whole page segment has
 * hydrated, so the motion system can safely split and style server-rendered elements without
 * causing a hydration mismatch.
 */
export function PageReady() {
  useEffect(() => {
    window.__pageReady = window.location.pathname;
    window.dispatchEvent(new Event(PAGE_READY));
    return () => {
      window.__pageReady = undefined;
    };
  }, []);
  return null;
}

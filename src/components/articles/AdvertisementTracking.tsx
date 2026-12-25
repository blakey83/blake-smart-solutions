"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { trackArticleAdvertisement } from "@/lib/analytics";

/** Keep presentation server-rendered; observe only the small advertising boundary. */
export function AdvertisementTracking({ campaign, placement, creativeId, children }: { campaign: string; placement: string; creativeId: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const sent = useRef(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (timer) clearTimeout(timer);
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5 && !sent.current) {
        timer = setTimeout(() => {
          trackArticleAdvertisement("impression", campaign, placement, creativeId);
          sent.current = true;
          observer.disconnect();
        }, 1000);
      }
    }, { threshold: [0, 0.5] });
    observer.observe(element);
    return () => { observer.disconnect(); if (timer) clearTimeout(timer); };
  }, [campaign, placement, creativeId]);
  return <div ref={ref} onClickCapture={event => {
    if (event.target instanceof Element && event.target.closest("a")) trackArticleAdvertisement("click", campaign, placement, creativeId);
  }}>{children}</div>;
}

export type EnquiryOpenTrackingParams = {
  source?: string;
  default_message?: string;
};

export function trackStarlinkReferralClick(ctaPosition: "top" | "cost" | "bottom") {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "starlink_referral_click", {
    event_category: "engagement",
    event_label: "Starlink referral CTA clicked",
    cta_position: ctaPosition,
  });
}

export function trackEnquiryOpen(params: EnquiryOpenTrackingParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "enquiry_open", {
    event_category: "engagement",
    event_label: "Enquiry modal opened",
    ...params,
  });
}

export function trackEnquirySubmit() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "enquiry_submit", {
    event_category: "lead",
    event_label: "Enquiry form submitted",
  });
}

export function trackHandshakeTrigger() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "handshake_trig", {
    event_category: "lead",
    event_label: "Handshake popup triggered",
  });
}

export function trackHandshakeDecline() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "handshake_dec", {
    event_category: "lead",
    event_label: "Handshake popup declined",
  });
}

export function trackPhoneClick() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }

  window.gtag("event", "phone_click", {
    event_category: "lead",
    event_label: "Phone call CTA clicked",
  });
}

export function trackArticleAdvertisement(action: "impression" | "click", campaign: string, placement: string, creativeId = "default") {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", `article_ad_${action}`, {
    event_category: "internal_promotion",
    event_label: `Article advertisement ${action}`,
    campaign_id: campaign,
    ad_placement: placement,
    creative_id: creativeId,
    article_path: window.location.pathname,
  });
}

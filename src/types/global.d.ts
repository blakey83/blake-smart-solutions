export {};

declare global {
  interface Window {
    bssForwardingNumber?: { formatted: string; mobile: string };
    gtag?: (
      command: "event",
      eventName:
        | "enquiry_open"
        | "enquiry_submit"
        | "handshake_trig"
        | "handshake_dec"
        | "phone_click"
        | "starlink_referral_click"
        | "article_ad_impression"
        | "article_ad_click",
      params: {
        event_category: "engagement" | "lead" | "internal_promotion";
        event_label: string;
        campaign_id?: string;
        creative_id?: string;
        ad_placement?: string;
        article_path?: string;
        source?: string;
        default_message?: string;
        page_path?: string;
        phone_number?: string;
        cta_position?: "top" | "cost" | "bottom";
      },
    ) => void;
  }
}

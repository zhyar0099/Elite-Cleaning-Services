import { createContext, useContext, useEffect, useState } from "react";

export type SiteContent = Record<string, string>;

export const DEFAULTS: SiteContent = {
  // ── Announcement bar ──
  announcement: "CALL US TODAY! (403) 671-7175 \u00a0|\u00a0 Serving Calgary, AB, Canada Only",

  // ── Hero ──
  hero_badge:    "Serving Calgary, Alberta, Canada Only",
  hero_title:    "S&J Elite Cleaning Services for Every Need",
  hero_subtitle: "Professional Cleaning for Move-in / Move-out, Post-Construction, Commercial, Residential / Office, Event Cleaning.",
  hero_btn:      "BOOK NOW!",

  // ── Services section ──
  services_title: "Cleaning Services Offered",
  services_intro: "Proudly Serving Calgary and Surrounding Areas — Residential, Commercial, and Medical Cleaning Services Tailored to Your Needs.",
  services_list_1: "✅️ Residential Cleaning — Homes, Condos, Apartments",
  services_list_2: "✅ Commercial Cleaning — Offices, Retail, Warehouses",
  services_list_3: "✅ Medical Cleaning — Clinics, Dental Offices, Healthcare Facilities",
  services_list_4: "✅ Move In/Move Out Cleaning",
  services_list_5: "✅ Deep Cleaning",
  services_list_6: "✅ Post Construction Cleaning",
  services_list_7: "✅️ Airbnb Cleaning",
  services_name_residential:  "Residential Cleaning Services",
  services_name_commercial:   "Commercial Cleaning Services",
  services_name_moveinout:    "Move-In/Move-Out Cleaning",
  services_name_construction: "Post-Construction Cleaning",
  services_name_event:        "Event Cleaning Services",
  services_name_pub:          "Pub/Restaurant Cleaning",
  services_residential_img: "",
  services_commercial_img:  "",
  services_moveinout_img:   "",
  services_construction_img:"",
  services_event_img:       "",
  services_pub_img:         "",

  // ── Why Choose Us ──
  whychoose_title:        "Why choose S&J Cleaning Service?",
  why_reliable_title:     "Reliable Cleaning",
  why_reliable_desc:      "At S&J Elite Cleaning Services, We Understand That Inviting Someone Into Your Home Or Business Requires Complete Trust. That's Why Reliability Is At The Heart Of Everything We Do. We Arrive On Time, We Communicate Clearly, And We Never Cut Corners — Because Your Peace Of Mind Matters To Us.",
  why_staff_title:        "Fully Employed Staff",
  why_staff_desc:         "Your home is in safe hands with our team of fully employed, uniformed, and professionally trained staff. Insured, background-checked.",
  why_health_title:       "Health. Safety. Sparkling Results.",
  why_health_desc:        "We follow our Safe Cleaning System - designed to prioritize the health and safety of our customers and team.",
  why_reliable_img: "",
  why_staff_img:    "",
  why_health_img:   "",

  // ── About / Join Us ──
  aboutus_title: "Be Part of Something Great. Join Us!",
  aboutus_btn:   "Learn more",

  // ── Contact ──
  contact_title:    "Get In Touch",
  contact_subtitle: "Contact us today for a free, no-obligation quote. Our team is ready to transform your space.",
  contact_phone:    "(403) 671-7175",
  contact_email:    "sj.elitecleaning@gmail.com",
  contact_location: "We only serve Calgary, Alberta, Canada — No out-of-city bookings",

  // ── Footer ──
  footer_phone:    "(403) 671-7175",
  footer_email:    "sj.elitecleaning@gmail.com",
  footer_location: "Calgary, Alberta, Canada — Service area only",
};

interface ContentContextType {
  content: SiteContent;
  get: (key: string, fallback?: string) => string;
  reload: () => Promise<void>;
}

const ContentContext = createContext<ContentContextType>({
  content: DEFAULTS,
  get: (key, fallback) => DEFAULTS[key] ?? fallback ?? "",
  reload: async () => {},
});

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULTS);

  const reload = async () => {
    try {
      const res = await fetch("/api/content");
      if (res.ok) {
        const data: SiteContent = await res.json();
        setContent({ ...DEFAULTS, ...data });
      }
    } catch {}
  };

  useEffect(() => { reload(); }, []);

  const get = (key: string, fallback?: string): string => {
    const val = content[key];
    if (!val || val.trim() === "") return fallback ?? DEFAULTS[key] ?? "";
    return val;
  };

  return (
    <ContentContext.Provider value={{ content, get, reload }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}

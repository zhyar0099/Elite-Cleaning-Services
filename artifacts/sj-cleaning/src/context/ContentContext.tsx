import { createContext, useContext, useEffect, useState } from "react";

export type SiteContent = Record<string, string>;

const DEFAULTS: SiteContent = {
  hero_title: "S&J Elite Cleaning Services for Every Need",
  hero_subtitle: "Professional Cleaning for Move-in / Move-out, Post-Construction, Commercial, Residential / Office, Event Cleaning.",
  hero_badge: "Serving Calgary, Alberta, Canada Only",
  announcement: "CALL US TODAY! (403) 671-7175 \u00a0|\u00a0 Serving Calgary, AB, Canada Only",
  services_residential_img: "",
  services_commercial_img: "",
  services_moveinout_img: "",
  services_construction_img: "",
  services_event_img: "",
  services_pub_img: "",
  why_reliable_img: "",
  why_staff_img: "",
  why_health_img: "",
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

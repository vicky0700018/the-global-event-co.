import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getSiteOverrides } from "./site.functions";
import { SITE_DEFAULTS } from "./site-defaults";
import type { ContentKey, SiteContent, SiteData } from "./site-types";

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

// Saved rows replace the built-in defaults; objects are merged so new fields keep a default.
export function buildSite(overrides: Record<string, unknown>): SiteContent {
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(SITE_DEFAULTS) as ContentKey[]) {
    const fallback: unknown = SITE_DEFAULTS[key];
    const saved = overrides[key];
    if (saved === undefined || saved === null) out[key] = fallback;
    else if (isPlainObject(fallback) && isPlainObject(saved)) out[key] = { ...fallback, ...saved };
    else if (Array.isArray(fallback) === Array.isArray(saved)) out[key] = saved;
    else out[key] = fallback;
  }
  return out as SiteContent;
}

export const siteQueryOptions = queryOptions({
  queryKey: ["site"],
  queryFn: async (): Promise<SiteData> => {
    const raw = await getSiteOverrides();
    const overrides = JSON.parse(raw.contentJson) as Record<string, unknown>;
    return { ...buildSite(overrides), testimonials: raw.testimonials };
  },
  staleTime: 30_000,
});

export const useSite = () => useSuspenseQuery(siteQueryOptions).data;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;
export const waHref = (whatsapp: string, message?: string) =>
  `https://wa.me/${whatsapp.replace(/\D/g, "")}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

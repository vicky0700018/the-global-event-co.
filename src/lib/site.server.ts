import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { PublicTestimonial } from "./site-types";

function publicClient() {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    // Opaque sb_ keys aren't JWTs; send only apikey, not the default Authorization bearer.
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`)
          h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

const TESTIMONIAL_COLUMNS =
  "id,name,partner_name,relationship,location,event_date,category,rating,review,image,video_url,featured,created_at";

export async function loadSiteOverrides(): Promise<{
  contentJson: string;
  testimonials: PublicTestimonial[];
}> {
  const supabase = publicClient();
  const [content, testimonials] = await Promise.all([
    supabase.from("site_content").select("key,data"),
    supabase
      .from("testimonials")
      .select(TESTIMONIAL_COLUMNS)
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(200),
  ]);
  if (content.error) console.error("site_content read failed", content.error.message);
  if (testimonials.error) console.error("testimonials read failed", testimonials.error.message);
  const map: Record<string, unknown> = {};
  for (const row of content.data ?? []) map[row.key] = row.data;
  return {
    contentJson: JSON.stringify(map),
    testimonials: (testimonials.data ?? []) as PublicTestimonial[],
  };
}

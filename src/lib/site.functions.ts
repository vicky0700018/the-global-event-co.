import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { loadSiteOverrides } from "./site.server";

// Public: saved content overrides plus approved testimonials.
export const getSiteOverrides = createServerFn({ method: "GET" }).handler(async () =>
  loadSiteOverrides(),
);

// Public: whether the first admin account still needs to be created.
export const getAdminExists = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { count, error } = await supabaseAdmin
    .from("user_roles")
    .select("id", { count: "exact", head: true })
    .eq("role", "admin");
  if (error) throw new Error("Could not check admin setup");
  return { exists: (count ?? 0) > 0 };
});

const setupSchema = z.object({
  email: z.string().trim().email().max(255),
  password: z.string().min(10).max(72),
});

// One-time setup: creates the first admin account. Refuses once any admin exists.
export const createFirstAdmin = createServerFn({ method: "POST" })
  .inputValidator((d) => setupSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { count, error: countError } = await supabaseAdmin
      .from("user_roles")
      .select("id", { count: "exact", head: true })
      .eq("role", "admin");
    if (countError) return { ok: false as const, error: "Could not check admin setup." };
    if ((count ?? 0) > 0)
      return { ok: false as const, error: "An admin account already exists. Please sign in." };
    const created = await supabaseAdmin.auth.admin.createUser({
      email: data.email,
      password: data.password,
      email_confirm: true,
    });
    if (created.error || !created.data.user) {
      console.error("admin setup failed", created.error?.message);
      return { ok: false as const, error: "Could not create the admin account." };
    }
    const { error: roleError } = await supabaseAdmin
      .from("user_roles")
      .insert({ user_id: created.data.user.id, role: "admin" });
    if (roleError) {
      console.error("admin role failed", roleError.message);
      return { ok: false as const, error: "Account created but admin access could not be set." };
    }
    return { ok: true as const };
  });

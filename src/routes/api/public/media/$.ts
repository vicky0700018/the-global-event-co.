import { createFileRoute } from "@tanstack/react-router";

// Public, read-only image delivery for the admin-managed media library.
// Serves files from the private "media" bucket only; nothing private is stored there.
export const Route = createFileRoute("/api/public/media/$")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const path = params._splat ?? "";
        if (!/^[a-zA-Z0-9/_.-]{1,200}$/.test(path) || path.includes("..")) {
          return new Response("Not found", { status: 404 });
        }
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.storage.from("media").download(path);
        if (error || !data) return new Response("Not found", { status: 404 });
        if (
          !["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"].includes(data.type)
        )
          return new Response("Not found", { status: 404 });
        return new Response(data, {
          headers: {
            "Content-Type": data.type,
            "Cache-Control": "public, max-age=31536000, immutable",
            "X-Content-Type-Options": "nosniff",
          },
        });
      },
    },
  },
});

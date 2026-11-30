import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Portal — The Global Event Management Company" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

// The admin console (login and content management) is not built yet.
function AdminPage() {
  return (
    <div className="grid min-h-screen place-items-center bg-cream px-4">
      <div className="max-w-md rounded-3xl border border-border bg-card p-8 text-center shadow-soft">
        <h1 className="text-2xl text-noir">The Global Admin Portal</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The admin console is still being set up and is not available yet.
        </p>
        <Link to="/" className="mt-6 inline-block text-sm font-semibold text-gold-ink">
          ← Return to Public Website
        </Link>
      </div>
    </div>
  );
}

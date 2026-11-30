import { useState, type FormEvent } from "react";
import { Calendar, MapPin, Quote, Star } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { useSite } from "@/lib/site-query";
import type { PublicTestimonial } from "@/lib/site-types";

export function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          className={`h-4 w-4 ${n <= rating ? "fill-gold text-gold" : "text-border"}`}
        />
      ))}
    </span>
  );
}

export function TestimonialCard({ item }: { item: PublicTestimonial }) {
  const names = item.partner_name ? `${item.name} & ${item.partner_name}` : item.name;
  return (
    <article className="card-luxe flex h-full flex-col p-5">
      <div className="flex items-center justify-between">
        <Stars rating={item.rating} />
        <Quote className="h-6 w-6 text-gold/50" aria-hidden="true" />
      </div>
      <blockquote className="mt-4 flex-1 text-sm italic leading-relaxed text-muted-foreground">
        “{item.review}”
      </blockquote>
      {item.video_url && (
        <a
          href={item.video_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 text-xs font-semibold text-gold-ink underline-offset-4 hover:underline"
        >
          Watch video
        </a>
      )}
      <footer className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border-t border-border pt-4">
        {item.image ? (
          <img
            src={item.image}
            alt=""
            width={44}
            height={44}
            loading="lazy"
            className="h-11 w-11 rounded-full object-cover"
          />
        ) : (
          <span className="grid h-11 w-11 place-items-center rounded-full bg-primary font-display text-base text-gold">
            {item.name.charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-noir">{names}</p>
          {item.location && (
            <p className="mt-0.5 flex items-center gap-1 truncate text-[0.7rem] text-muted-foreground">
              <MapPin className="h-3 w-3 shrink-0 text-gold-deep" aria-hidden="true" />
              {item.location}
            </p>
          )}
          {item.event_date && (
            <p className="mt-0.5 flex items-center gap-1 truncate text-[0.7rem] text-muted-foreground">
              <Calendar className="h-3 w-3 shrink-0 text-gold-deep" aria-hidden="true" />
              {item.event_date}
            </p>
          )}
        </div>
      </footer>
    </article>
  );
}

const optionalUrl = z
  .string()
  .trim()
  .max(600)
  .refine(
    (v) => v === "" || /^https?:\/\//i.test(v),
    "Enter a link starting with http:// or https://",
  );

export const reviewSchema = z.object({
  name: z.string().trim().min(1, "Enter your name").max(120),
  partner_name: z.string().trim().max(120),
  email: z.string().trim().email("Enter a valid email").max(255),
  relationship: z.string().trim().max(80),
  location: z.string().trim().max(160),
  event_date: z.string().trim().max(40),
  category: z.string().trim().max(80),
  rating: z.number().int().min(1).max(5),
  review: z.string().trim().min(10, "Write at least 10 characters").max(2000),
  image: optionalUrl,
  video_url: optionalUrl,
});

export function ReviewDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { testimonialCategories } = useSite();
  const [rating, setRating] = useState(5);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const get = (k: string) => String(fd.get(k) ?? "");
    const parsed = reviewSchema.safeParse({
      name: get("name"),
      partner_name: get("partner_name"),
      email: get("email"),
      relationship: get("relationship"),
      location: get("location"),
      event_date: get("event_date"),
      category: get("category"),
      rating,
      review: get("review"),
      image: get("image"),
      video_url: get("video_url"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    setError("");
    setBusy(true);
    const v = parsed.data;
    const { error: dbError } = await supabase.from("testimonials").insert({
      name: v.name,
      partner_name: v.partner_name || null,
      email: v.email,
      relationship: v.relationship || null,
      location: v.location || null,
      event_date: v.event_date || null,
      category: v.category || null,
      rating: v.rating,
      review: v.review,
      image: v.image || null,
      video_url: v.video_url || null,
    });
    setBusy(false);
    if (dbError) {
      setError("We could not send your review. Please try again.");
      return;
    }
    setDone(true);
    toast.success("Thank you! Your review is waiting for approval.");
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) setDone(false);
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-noir">Share Your Story</DialogTitle>
          <DialogDescription>
            Your review appears on the website once our team approves it.
          </DialogDescription>
        </DialogHeader>
        {done ? (
          <p role="status" className="rounded-2xl bg-cream p-5 text-sm text-foreground">
            Thank you! Your review has been received and is <strong>waiting for approval</strong>.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label htmlFor="rv-name">Your Name *</Label>
                <Input id="rv-name" name="name" maxLength={120} required autoComplete="name" />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="rv-partner">Partner / Co-host Name</Label>
                <Input id="rv-partner" name="partner_name" maxLength={120} />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="rv-email">Email (not shown publicly) *</Label>
                <Input
                  id="rv-email"
                  name="email"
                  type="email"
                  maxLength={255}
                  required
                  autoComplete="email"
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="rv-rel">You are the…</Label>
                <Input
                  id="rv-rel"
                  name="relationship"
                  maxLength={80}
                  placeholder="Bride, groom, guest, client"
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="rv-loc">Event & Location</Label>
                <Input id="rv-loc" name="location" maxLength={160} />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="rv-date">Event Month & Year</Label>
                <Input
                  id="rv-date"
                  name="event_date"
                  maxLength={40}
                  placeholder="e.g. December 2026"
                />
              </div>
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="rv-cat">Category</Label>
              <select
                id="rv-cat"
                name="category"
                className="h-10 rounded-md border border-input bg-background px-3 text-sm"
                defaultValue=""
              >
                <option value="">Select a category</option>
                {testimonialCategories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <fieldset className="grid gap-1.5">
              <legend className="text-sm font-medium">Your Rating *</legend>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    aria-label={`${n} star${n > 1 ? "s" : ""}`}
                    aria-pressed={n === rating}
                    className="rounded p-1"
                  >
                    <Star
                      className={`h-6 w-6 ${n <= rating ? "fill-gold text-gold" : "text-border"}`}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-1.5">
              <Label htmlFor="rv-text">Your Review *</Label>
              <Textarea id="rv-text" name="review" rows={4} maxLength={2000} required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5">
                <Label htmlFor="rv-img">Photo Link</Label>
                <Input id="rv-img" name="image" type="url" maxLength={600} placeholder="https://" />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="rv-video">Video / Reel Link</Label>
                <Input
                  id="rv-video"
                  name="video_url"
                  type="url"
                  maxLength={600}
                  placeholder="https://"
                />
              </div>
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="gradient-gold rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-widest text-noir disabled:opacity-60"
            >
              {busy ? "Sending…" : "Submit Your Review"}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}

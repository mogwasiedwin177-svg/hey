import { useEffect, useState } from "react";
import Turnstile from "@/components/Turnstile";
import {
  fetchApprovedReviews,
  submitReview,
  reviewsApiConfigured,
  type Review,
} from "@/lib/reviews";
import { Star } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/Animations";

const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as
  | string
  | undefined;

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`w-4 h-4 ${n <= rating ? "fill-primary text-primary" : "fill-muted text-muted"}`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-card border border-border rounded-xl p-8 flex flex-col gap-6 h-full transition-all hover:border-primary/30">
      <Stars rating={review.rating} />
      <p className="text-sm text-muted-foreground leading-relaxed flex-1">
        "{review.comment}"
      </p>
      <div className="pt-6 border-t border-border flex flex-col">
        <span className="text-sm font-semibold text-foreground">
          {review.client_name}
        </span>
        {review.client_company && (
          <span className="text-xs text-muted-foreground mt-1">
            {review.client_company}
          </span>
        )}
      </div>
    </div>
  );
}

function ReviewForm({ onSubmitted }: { onSubmitted: () => void }) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!token) {
      setError("Please complete the verification check.");
      return;
    }
    setState("submitting");
    setError("");
    try {
      await submitReview({
        client_name: name,
        client_company: company || undefined,
        rating,
        comment,
        turnstileToken: token,
      });
      setState("success");
      onSubmitted();
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "success") {
    return (
      <div className="bg-card border border-border rounded-xl p-10 text-center">
        <h4 className="text-lg font-semibold text-foreground mb-2">
          Review Submitted
        </h4>
        <p className="text-sm text-muted-foreground">
          Thank you. Your review will appear here once it's been approved.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-xl p-8 flex flex-col gap-5"
    >
      <div>
        <h3 className="text-lg font-semibold text-foreground font-display mb-1">
          Leave a review
        </h3>
        <p className="text-xs text-muted-foreground">
          For clients we've worked with directly.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          maxLength={100}
          className="bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
        />
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Company (optional)"
          maxLength={150}
          className="bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50"
        />
      </div>

      <div className="flex items-center gap-3 py-1">
        <span className="text-sm text-muted-foreground font-medium">Rating</span>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              type="button"
              key={n}
              onClick={() => setRating(n)}
              aria-label={`Rate ${n} stars`}
              className="p-1 hover:scale-110 transition-transform"
            >
              <Star
                className={`w-5 h-5 ${n <= rating ? "fill-primary text-primary" : "fill-muted text-muted"}`}
              />
            </button>
          ))}
        </div>
      </div>

      <textarea
        required
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Your experience working with us..."
        maxLength={2000}
        rows={4}
        className="bg-background border border-border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 resize-none"
      />

      {TURNSTILE_SITE_KEY && (
        <Turnstile siteKey={TURNSTILE_SITE_KEY} onVerify={setToken} />
      )}

      {error && <p className="text-sm text-destructive">{error}</p>}

      <button
        type="submit"
        disabled={state === "submitting"}
        className="mt-2 h-12 w-full sm:w-auto sm:self-start inline-flex items-center justify-center px-8 rounded-lg bg-primary text-primary-foreground text-sm font-medium transition-all hover:bg-primary/90 disabled:opacity-50"
      >
        {state === "submitting" ? "Submitting…" : "Submit Review"}
      </button>
    </form>
  );
}

export default function Reviews({ showForm = true }: { showForm?: boolean }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  async function load() {
    setLoading(true);
    setLoadError(false);
    try {
      const data = await fetchApprovedReviews();
      setReviews(data);
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  if (!reviewsApiConfigured()) {
    return null;
  }

  return (
    <div className="flex flex-col gap-16">
      {loading && (
        <div className="text-center text-muted-foreground text-sm py-12">
          Loading reviews…
        </div>
      )}
      {loadError && (
        <div className="text-center text-muted-foreground text-sm py-12">
          Couldn't load reviews right now.
        </div>
      )}
      {!loading && !loadError && reviews.length === 0 && null}
      {reviews.length > 0 && (
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <StaggerItem key={r.id}>
              <ReviewCard review={r} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}
      {showForm && (
        <FadeIn delay={0.2} className="max-w-2xl mx-auto w-full">
          <ReviewForm onSubmitted={load} />
        </FadeIn>
      )}
    </div>
  );
}

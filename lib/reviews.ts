export interface Review {
  id: number;
  client_name: string;
  client_company: string | null;
  rating: number;
  comment: string;
  created_at: string;
}

const API_BASE = import.meta.env.VITE_REVIEWS_API_URL as string | undefined;

export function reviewsApiConfigured(): boolean {
  return Boolean(API_BASE);
}

export async function fetchApprovedReviews(): Promise<Review[]> {
  if (!API_BASE) return [];
  const res = await fetch(`${API_BASE}/api/reviews`);
  if (!res.ok) throw new Error(`Failed to load reviews (${res.status})`);
  const data = (await res.json()) as { reviews: Review[] };
  return data.reviews ?? [];
}

export interface SubmitReviewInput {
  client_name: string;
  client_company?: string;
  rating: number;
  comment: string;
  turnstileToken: string;
}

export async function submitReview(
  input: SubmitReviewInput,
): Promise<{ message: string }> {
  if (!API_BASE) {
    throw new Error("Reviews API is not configured yet.");
  }
  const res = await fetch(`${API_BASE}/api/reviews`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error || "Something went wrong submitting your review.");
  }
  return data;
}

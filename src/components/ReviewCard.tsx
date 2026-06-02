import { REVIEW } from '../constants';

const Star = () => (
  <svg viewBox="0 0 20 20" className="h-5 w-5 fill-star" aria-hidden="true">
    <path d="M10 1.6l2.47 5 5.53.8-4 3.9.94 5.5L10 14.9 5.06 16.8l.94-5.5-4-3.9 5.53-.8z" />
  </svg>
);

/**
 * Testimonial card shown at the bottom of the loading screen: a row of stars,
 * the reviewer's name, and their quote on a soft-green background.
 */
export const ReviewCard = () => (
  <figure className="rounded-2xl bg-review px-5 py-4">
    <div className="flex items-start justify-between gap-4">
      <div className="flex gap-1" aria-label={`${REVIEW.rating} out of 5 stars`}>
        {Array.from({ length: REVIEW.rating }, (_, i) => (
          <Star key={i} />
        ))}
      </div>
      <figcaption className="text-sm font-semibold text-ink">{REVIEW.name}</figcaption>
    </div>
    <blockquote className="mt-2 text-sm text-ink/80">“{REVIEW.text}”</blockquote>
  </figure>
);

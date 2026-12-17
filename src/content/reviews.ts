import type { BranchId } from "./slugs";

/**
 * Only CONFIRMED reviews (with the author's consent and a link to the source).
 * Never invent reviews. Empty list → the reviews list is hidden, only the Google rating block is shown.
 */
export type Review = { author: string; text: string; date: string; sourceUrl: string; branch: BranchId; rating: number };

export const reviews: Review[] = [];

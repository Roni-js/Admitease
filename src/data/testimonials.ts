/**
 * Student Success Stories — Authentic Testimonials Only.
 *
 * Leave this array empty until genuine, consented student testimonials are
 * provided by the AdmitEase team. The UI automatically hides the testimonials
 * section when empty (or when SITE_CONFIG.showTestimonialsSection is false).
 */
export interface TestimonialItem {
  id: string;
  studentName: string;
  course: string;
  institution: string;
  quote: string;
  photoUrl?: string;
}

export const AUTHENTIC_TESTIMONIALS: TestimonialItem[] = [];

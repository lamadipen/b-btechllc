import content from "./testimonials.json";

// Editor note: Replace with verified client testimonials before launch.
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};
export const testimonials = content as Testimonial[];

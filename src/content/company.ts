export const company = {
  name: "B&BTech LLC",
  tagline: "Talent that delivers. Technology that scales.",
  description:
    "Technology staffing, recruitment, resource augmentation, and digital product development for organizations ready to move forward.",
  email: "hello@your-domain.example",
  phone: "+1 (000) 000-0000",
  address: "Add business address before launch",
  hours: "Add business hours before launch",
  linkedIn: "https://www.linkedin.com/company/replace-before-launch",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { label: "Staffing Solutions", href: "/staffing-solutions" },
    { label: "Software Development", href: "/software-development" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  ctas: {
    hire: { label: "Hire Talent", href: "/contact?path=staffing" },
    project: { label: "Start a Project", href: "/contact?path=project" },
    careers: { label: "Explore Careers", href: "/careers" },
  },
} as const;

export const ownerChecklist = [
  "Business email, phone, address, hours, and LinkedIn URL",
  "Verified leadership names, biographies, and photos",
  "Approved client work and case studies",
  "Verified client testimonials",
  "Real open roles and employment details",
  "Production form integration and privacy review",
] as const;

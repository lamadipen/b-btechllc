export const staffingModels = [
  {
    title: "Staff augmentation",
    description:
      "Add specialized professionals to an existing team for a defined need or evolving roadmap.",
  },
  {
    title: "Contract staffing",
    description:
      "Engage technology talent for short- or long-term assignments with a clear working model.",
  },
  {
    title: "Contract-to-hire",
    description:
      "Create a structured path to evaluate mutual fit before a potential direct hire.",
  },
  {
    title: "Direct placement",
    description:
      "Recruit for permanent technology roles based on capabilities, context, and team fit.",
  },
  {
    title: "Dedicated technical teams",
    description:
      "Assemble a coordinated group around a project, platform, or delivery objective.",
  },
] as const;

export const developmentServices = [
  {
    slug: "websites",
    title: "Website Development",
    icon: "Monitor",
    description:
      "Fast, accessible websites built around clear business goals and manageable content.",
  },
  {
    slug: "web-apps",
    title: "Web Applications",
    icon: "PanelsTopLeft",
    description:
      "Purpose-built browser applications for customers, operations, and internal teams.",
  },
  {
    slug: "mobile",
    title: "Mobile Applications",
    icon: "Smartphone",
    description:
      "Thoughtful mobile experiences for iOS, Android, or cross-platform delivery.",
  },
  {
    slug: "custom-software",
    title: "Custom Enterprise Software",
    icon: "Blocks",
    description:
      "Secure, maintainable systems designed around real workflows and integration needs.",
  },
  {
    slug: "product-design",
    title: "UI/UX and Product Design",
    icon: "PenTool",
    description:
      "Research, product definition, prototyping, and interface systems that reduce ambiguity.",
  },
  {
    slug: "cloud-devops",
    title: "Cloud and DevOps",
    icon: "CloudCog",
    description:
      "Cloud architecture, delivery automation, observability, and operational improvements.",
  },
  {
    slug: "qa",
    title: "QA and Test Automation",
    icon: "BadgeCheck",
    description:
      "Practical quality strategies and automation that strengthen release confidence.",
  },
  {
    slug: "support",
    title: "Application Support",
    icon: "LifeBuoy",
    description:
      "Modernization, maintenance, monitoring, and measured continuous improvement.",
  },
] as const;

export const deliveryLifecycle = [
  "Discovery",
  "Product definition",
  "UX and interface design",
  "Architecture",
  "Iterative development",
  "Testing",
  "Deployment",
  "Continuous improvement",
] as const;

export const engagementModels = [
  "Fixed-scope project",
  "Dedicated development team",
  "Time and materials",
  "Product discovery engagement",
  "Maintenance and support",
] as const;

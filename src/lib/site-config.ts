export const siteConfig = {
  brandName: "Vedaant Software Technology",
  shortName: "Vedaant Software",
  tagline: "Technology That Moves Your Business Forward.",
  supportingTagline: "Innovative Software. Intelligent Solutions. Digital Growth.",
  description:
    "Vedaant Software Technology is a founder-led software development brand in India delivering custom software, websites, scalable web applications, e-commerce systems, and Baniya Book business software.",
  founder: {
    name: "Vedaant Gupta",
    role: "Founder / Software Engineer & Full-Stack Developer",
    bio: "Vedaant Gupta founded Vedaant Software Technology to bring structured full-stack engineering, reliable backend architecture, and intuitive user interfaces directly to growing businesses. With hands-on experience delivering applications across healthcare, e-learning, marketplaces, enterprise workflows, and team-built platforms, the brand pairs practical software craftsmanship with product-oriented thinking.",
  },
  contact: {
    email: "vedaantgupta1303@gmail.com",
    emailHref: "mailto:vedaantgupta1303@gmail.com",
    phoneDisplay: "+91 8839098459",
    phoneHref: "tel:+918839098459",
    whatsappHref: "https://wa.me/918839098459",
    country: "India",
  },
  featuredProduct: {
    name: "Baniya Book",
    url: "https://baniyabuk.com",
  },
  /**
   * Optional third-party form submission endpoint (e.g., Formspree).
   * When unset, the Contact page cleanly uses direct email & WhatsApp brief dispatch
   * without faking server persistence.
   */
  contactFormEndpoint: process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ?? "",
  /**
   * Configurable canonical site URL. Set NEXT_PUBLIC_SITE_URL in Vercel / .env.local
   * once the production domain is finalized.
   */
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ).replace(/\/$/, ""),
} as const;

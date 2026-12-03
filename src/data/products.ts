import type { ProductItem } from "@/types";

export const products: ProductItem[] = [
  {
    id: "baniya-book",
    name: "Baniya Book",
    tagline: "Smarter Business Management, GST Billing & Digital Khata",
    category: "All-in-One Business Software",
    status: "Live Flagship Product",
    officialUrl: "https://baniyabuk.com",
    shortDescription:
      "Baniya Book is a business software product developed under Vedaant Software Technology, designed to help merchants, retailers, and SMEs manage billing, inventory, and party ledgers through a unified digital platform.",
    overview:
      "Built for Indian retail and SME workflows, Baniya Book brings together fast GST invoicing, barcode inventory tracking, and party khata ledger management with offline-first synchronization so businesses can keep operating smoothly even when internet connectivity is intermittent.",
    ownershipNote:
      "Developed under the Vedaant Software Technology brand and hosted independently at baniyabuk.com.",
    verifiedFeatures: [
      {
        title: "GST Billing & Invoicing",
        description:
          "Generate tax-compliant GST invoices rapidly with a streamlined billing flow built for quick bill printing and sharing.",
        icon: "receipt",
      },
      {
        title: "Barcode Inventory Management",
        description:
          "Track stock items using barcode inventory workflows so stock counts stay updated accurately across sales and purchases.",
        icon: "barcode",
      },
      {
        title: "Party Khata Ledger",
        description:
          "Maintain digital customer and supplier khata ledgers to monitor balances, receivables, and payables in one place.",
        icon: "book-open",
      },
      {
        title: "Offline Sync & Multi-Device Access",
        description:
          "Continue billing without uninterrupted internet access using offline synchronization that reconciles data when connected.",
        icon: "wifi-off",
      },
      {
        title: "Security & Data Protection",
        description:
          "Engineered with 256-bit encryption and ISO 27001-aligned security practices tailored for Indian business operations.",
        icon: "lock",
      },
    ],
    benefits: [
      "Speeds up daily counter billing and GST invoice preparation",
      "Reduces manual stock and ledger errors across busy retail operations",
      "Keeps billing operational during connectivity drops with offline sync",
      "Unifies invoicing, inventory, and khata balances in one platform",
    ],
  },
];

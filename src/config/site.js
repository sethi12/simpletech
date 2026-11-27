/**
 * Central site configuration for SimpleTech Payments.
 * Update verified company contact details and social URLs here.
 */

export const siteConfig = {
  name: "SimpleTech Payments",
  shortName: "SimpleTech",
  tagline: "Powering Businesses. Simplifying Payments.",
  headline: "Payment Technology Built for Business.",
  description:
    "SimpleTech Payments provides payment terminals, POS systems, merchant services, and payment technology solutions for businesses across Canada.",
  url: "https://www.simpletechpayments.ca",
  locale: "en_CA",
  country: "Canada",

  contact: {
    email: "",
    salesEmail: "",
    supportEmail: "",
    phone: "",
    phoneHref: "",
    hours: "",
    addressLine1: "",
    addressLine2: "Canada",
  },

  social: [],

  navigation: [
    { label: "Home", href: "/" },
    {
      label: "Products",
      href: "/products/",
      dropdown: [
        {
          label: "All Products",
          href: "/products/",
          description: "Browse our full lineup of payment hardware and POS solutions.",
        },
        {
          label: "Payment Terminals",
          href: "/products/?category=Portable%20Terminals",
          description: "Portable and countertop terminals for flexible checkout.",
        },
        {
          label: "POS Systems",
          href: "/products/?category=Complete%20POS%20Systems",
          description: "Smart POS terminals and complete workstation setups.",
        },
      ],
    },
    { label: "Solutions", href: "/solutions/" },
    { label: "Services", href: "/services/" },
    { label: "About Us", href: "/about/" },
    { label: "Contact Us", href: "/contact/" },
  ],

  provinces: [
    "Alberta",
    "British Columbia",
    "Manitoba",
    "New Brunswick",
    "Newfoundland and Labrador",
    "Northwest Territories",
    "Nova Scotia",
    "Nunavut",
    "Ontario",
    "Prince Edward Island",
    "Quebec",
    "Saskatchewan",
    "Yukon",
  ],

  businessTypes: [
    "Restaurant / Café",
    "Retail Store",
    "Hospitality / Hotel",
    "Concerts & Events",
    "Service Business",
    "Other",
  ],

  inquiryTypes: [
    { value: "Sales Inquiry", label: "Sales Inquiry — Terminals & POS" },
    { value: "Merchant Services", label: "Merchant Services Inquiry" },
    { value: "Technical Support", label: "Technical Support Inquiry" },
    { value: "General Inquiry", label: "General Inquiry" },
  ],
};

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, CheckCircle2, AlertCircle, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  businessName: z.string().min(2, "Please enter your business name."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .min(7, "Please enter a valid phone number.")
    .max(25, "Phone number is too long."),
  province: z.string().min(1, "Please select a province or territory."),
  businessType: z.string().min(1, "Please select your business type."),
  inquiryType: z.string().min(1, "Please select an inquiry type."),
  message: z
    .string()
    .min(10, "Please provide a brief message (at least 10 characters)."),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you agree to be contacted regarding your inquiry.",
    }),
  }),
});

export default function ContactForm() {
  const [mailtoUrl, setMailtoUrl] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      businessName: "",
      email: "",
      phone: "",
      province: "",
      businessType: "",
      inquiryType: "Sales Inquiry",
      message: "",
      consent: false,
    },
  });

  const onSubmit = (data) => {
    const recipient =
      data.inquiryType === "Technical Support"
        ? siteConfig.contact.supportEmail
        : data.inquiryType === "Sales Inquiry"
          ? siteConfig.contact.salesEmail
          : siteConfig.contact.email;

    const subject = encodeURIComponent(
      `[${data.inquiryType}] ${data.businessName} — ${data.fullName}`
    );

    const body = encodeURIComponent(
      [
        `Name: ${data.fullName}`,
        `Business Name: ${data.businessName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Province / Territory: ${data.province}`,
        `Business Type: ${data.businessType}`,
        `Inquiry Type: ${data.inquiryType}`,
        "",
        "Message:",
        data.message,
      ].join("\n")
    );

    const url = `mailto:${recipient}?subject=${subject}&body=${body}`;
    setMailtoUrl(url);
    window.location.href = url;
  };

  const inputBase =
    "mt-1.5 min-h-[48px] w-full rounded-xl border bg-white px-4 py-3 text-base text-[#101C32] placeholder:text-slate-400 transition-colors focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20 sm:text-sm";

  return (
    <div className="rounded-2xl border border-[#E5EAF1] bg-white p-5 shadow-sm sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-[#101C32]">Send Us an Inquiry</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#536176]">
          Complete the form below to prepare an email to our team in your default
          email client. No data is stored on this static website.
        </p>
      </div>

      {mailtoUrl && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-[#2878E5]/30 bg-[#F4F6FA] p-4 text-sm text-[#101C32]"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#2878E5]"
              aria-hidden="true"
            />
            <div className="flex-1">
              <p className="font-semibold">Your email draft is ready</p>
              <p className="mt-1 text-xs leading-relaxed text-[#536176]">
                Your browser should open your default mail application with your
                inquiry details pre-filled. If it did not open automatically, click
                the link below or email us directly at{" "}
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="font-medium text-[#2878E5] underline"
                >
                  {siteConfig.contact.email}
                </a>
                .
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoUrl}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#2878E5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3B82F6]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMailtoUrl(null);
                    reset();
                  }}
                  className="min-h-[44px] px-2 text-xs font-medium text-[#536176] hover:text-[#101C32]"
                >
                  Clear Form
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-[#101C32]">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Alex Tremblay"
              {...register("fullName")}
              className={cn(inputBase, errors.fullName ? "border-red-400" : "border-[#E5EAF1]")}
            />
            {errors.fullName && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="businessName" className="block text-sm font-medium text-[#101C32]">
              Business Name <span className="text-red-500">*</span>
            </label>
            <input
              id="businessName"
              type="text"
              autoComplete="organization"
              placeholder="Maple Bistro & Café"
              {...register("businessName")}
              className={cn(
                inputBase,
                errors.businessName ? "border-red-400" : "border-[#E5EAF1]"
              )}
            />
            {errors.businessName && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.businessName.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#101C32]">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@yourbusiness.ca"
              {...register("email")}
              className={cn(inputBase, errors.email ? "border-red-400" : "border-[#E5EAF1]")}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-[#101C32]">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(416) 555-0140"
              {...register("phone")}
              className={cn(inputBase, errors.phone ? "border-red-400" : "border-[#E5EAF1]")}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div>
            <label htmlFor="province" className="block text-sm font-medium text-[#101C32]">
              Province / Territory <span className="text-red-500">*</span>
            </label>
            <select
              id="province"
              {...register("province")}
              className={cn(inputBase, errors.province ? "border-red-400" : "border-[#E5EAF1]")}
            >
              <option value="">Select province</option>
              {siteConfig.provinces.map((prov) => (
                <option key={prov} value={prov}>
                  {prov}
                </option>
              ))}
            </select>
            {errors.province && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.province.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="businessType" className="block text-sm font-medium text-[#101C32]">
              Business Type <span className="text-red-500">*</span>
            </label>
            <select
              id="businessType"
              {...register("businessType")}
              className={cn(
                inputBase,
                errors.businessType ? "border-red-400" : "border-[#E5EAF1]"
              )}
            >
              <option value="">Select type</option>
              {siteConfig.businessTypes.map((bt) => (
                <option key={bt} value={bt}>
                  {bt}
                </option>
              ))}
            </select>
            {errors.businessType && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.businessType.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="inquiryType" className="block text-sm font-medium text-[#101C32]">
              Inquiry Type <span className="text-red-500">*</span>
            </label>
            <select
              id="inquiryType"
              {...register("inquiryType")}
              className={cn(
                inputBase,
                errors.inquiryType ? "border-red-400" : "border-[#E5EAF1]"
              )}
            >
              {siteConfig.inquiryTypes.map((it) => (
                <option key={it.value} value={it.value}>
                  {it.label}
                </option>
              ))}
            </select>
            {errors.inquiryType && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.inquiryType.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-[#101C32]">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Tell us about your business, the number of terminals or POS stations you are considering, and how we can help..."
            {...register("message")}
            className={cn(
              "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-base text-[#101C32] placeholder:text-slate-400 transition-colors focus:border-[#2878E5] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20 sm:text-sm",
              errors.message ? "border-red-400" : "border-[#E5EAF1]"
            )}
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.message.message}
            </p>
          )}
        </div>

        <div>
          <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-1 text-xs leading-relaxed text-[#536176]">
            <input
              type="checkbox"
              {...register("consent")}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#E5EAF1] text-[#2878E5] focus:ring-[#3B82F6]"
            />
            <span>
              I agree that SimpleTech Payments may use the contact information I
              provide via email to respond to this inquiry in accordance with the{" "}
              <a href="/privacy" className="font-medium text-[#2878E5] underline">
                Privacy Policy
              </a>
              .
            </span>
          </label>
          {errors.consent && (
            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.consent.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#2878E5] px-6 py-3.5 text-base font-semibold text-white shadow-sm shadow-[#2878E5]/20 transition-all hover:bg-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 sm:w-auto sm:text-sm"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>Compose Inquiry Email</span>
        </button>
      </form>
    </div>
  );
}

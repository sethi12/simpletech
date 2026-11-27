"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, CheckCircle2, AlertCircle } from "lucide-react";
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
  _gotcha: z.string().optional(),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm you agree to be contacted regarding your inquiry.",
    }),
  }),
});

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | success | error
  const [errorMsg, setErrorMsg] = useState("");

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
      _gotcha: "",
      consent: false,
    },
  });

  const onSubmit = async (data) => {
    // Honeypot check
    if (data._gotcha) {
      setStatus("success");
      reset();
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (!endpoint) {
      setStatus("error");
      setErrorMsg(
        "Form submission endpoint is not configured yet. Please set NEXT_PUBLIC_FORM_ENDPOINT."
      );
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          fullName: data.fullName,
          businessName: data.businessName,
          email: data.email,
          phone: data.phone,
          province: data.province,
          businessType: data.businessType,
          inquiryType: data.inquiryType,
          message: data.message,
        }),
      });

      if (!res.ok) {
        throw new Error("Unable to send inquiry right now. Please try again.");
      }

      setStatus("success");
      setErrorMsg("");
      reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong while sending your inquiry."
      );
    }
  };

  const inputBase =
    "mt-1.5 min-h-[48px] w-full rounded-2xl border bg-white px-4 py-3 text-base text-[#0A0A0A] placeholder:text-slate-400 transition-colors focus:border-[#1565E8] focus:outline-none focus:ring-2 focus:ring-[#1565E8]/20 sm:text-sm";

  return (
    <div className="glass-card p-5 sm:p-8">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-bold text-[#0A0A0A]">
          Send Us an Inquiry
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">
          Complete the form below and our team will follow up with you.
        </p>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Thank you for contacting SimpleTech Payments.</p>
            <p className="mt-1 text-xs text-emerald-800">
              Your inquiry has been submitted and our team will respond shortly.
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-950"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-semibold">Could not submit form</p>
            <p className="mt-1 text-xs text-red-800">{errorMsg}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {/* Honeypot field for spam protection */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="_gotcha">Leave this field empty</label>
          <input id="_gotcha" type="text" tabIndex={-1} autoComplete="off" {...register("_gotcha")} />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-[#0A0A0A]">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Alex Tremblay"
              {...register("fullName")}
              className={cn(inputBase, errors.fullName ? "border-red-400" : "border-[#BFDFFF]")}
            />
            {errors.fullName && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="businessName" className="block text-sm font-medium text-[#0A0A0A]">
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
                errors.businessName ? "border-red-400" : "border-[#BFDFFF]"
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
            <label htmlFor="email" className="block text-sm font-medium text-[#0A0A0A]">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="you@yourbusiness.ca"
              {...register("email")}
              className={cn(inputBase, errors.email ? "border-red-400" : "border-[#BFDFFF]")}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-[#0A0A0A]">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="(416) 555-0140"
              {...register("phone")}
              className={cn(inputBase, errors.phone ? "border-red-400" : "border-[#BFDFFF]")}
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
            <label htmlFor="province" className="block text-sm font-medium text-[#0A0A0A]">
              Province / Territory <span className="text-red-500">*</span>
            </label>
            <select
              id="province"
              {...register("province")}
              className={cn(inputBase, errors.province ? "border-red-400" : "border-[#BFDFFF]")}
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
            <label htmlFor="businessType" className="block text-sm font-medium text-[#0A0A0A]">
              Business Type <span className="text-red-500">*</span>
            </label>
            <select
              id="businessType"
              {...register("businessType")}
              className={cn(
                inputBase,
                errors.businessType ? "border-red-400" : "border-[#BFDFFF]"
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
            <label htmlFor="inquiryType" className="block text-sm font-medium text-[#0A0A0A]">
              Inquiry Type <span className="text-red-500">*</span>
            </label>
            <select
              id="inquiryType"
              {...register("inquiryType")}
              className={cn(
                inputBase,
                errors.inquiryType ? "border-red-400" : "border-[#BFDFFF]"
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
          <label htmlFor="message" className="block text-sm font-medium text-[#0A0A0A]">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Tell us about your business, the number of terminals or POS stations you are considering, and how we can help..."
            {...register("message")}
            className={cn(
              "mt-1.5 w-full rounded-2xl border bg-white px-4 py-3 text-base text-[#0A0A0A] placeholder:text-slate-400 transition-colors focus:border-[#1565E8] focus:outline-none focus:ring-2 focus:ring-[#1565E8]/20 sm:text-sm",
              errors.message ? "border-red-400" : "border-[#BFDFFF]"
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
          <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-1 text-xs leading-relaxed text-[#4A5568]">
            <input
              type="checkbox"
              {...register("consent")}
              className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#BFDFFF] text-[#1565E8] focus:ring-[#1565E8]"
            />
            <span>
              I agree that SimpleTech Payments may use the contact information I
              provide to respond to this inquiry in accordance with the{" "}
              <a href="/privacy/" className="font-medium text-[#1565E8] underline">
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
          className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#1565E8] px-7 py-3.5 text-base font-semibold text-white shadow-[0_12px_30px_rgba(21,101,232,0.28)] transition-all hover:bg-[#0B3D91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1565E8] focus-visible:ring-offset-2 disabled:opacity-60 sm:w-auto sm:text-sm"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>{isSubmitting ? "Sending..." : "Submit Inquiry"}</span>
        </button>
      </form>
    </div>
  );
}

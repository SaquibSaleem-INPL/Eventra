"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

interface SoftwareInquiryFormProps {
  idPrefix: string;
  title?: string;
  subtitle?: string;
  submitLabel?: string;
}

export function SoftwareInquiryForm({
  idPrefix,
  title = "Get Eventra Software for Your Banquet",
  subtitle = "Software setup inquiry • Tailored onboarding in 48 hours",
  submitLabel = "Request Eventra Software",
}: SoftwareInquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [city, setCity] = useState("");
  const [hallsManaged, setHallsManaged] = useState("2-4 Halls / Marquees");
  const [requirement, setRequirement] = useState(
    "Complete BMS (Booking, Catering & Accounts)"
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !workEmail.trim() ||
      !phone.trim() ||
      !businessName.trim() ||
      !city.trim()
    ) {
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFullName("");
    setWorkEmail("");
    setPhone("");
    setBusinessName("");
    setCity("");
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-8 text-center space-y-4"
      >
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-extrabold text-ink">
          Software Inquiry Received!
        </h3>
        <p className="text-sm text-slate-body max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-semibold text-ink">{fullName}</span>.
          Our Eventra software specialist will contact{" "}
          <span className="font-semibold text-ink">{businessName}</span> ({city}{" "}
          • {hallsManaged}) regarding{" "}
          <span className="font-semibold text-ink">{requirement}</span> at{" "}
          <span className="font-mono font-semibold text-ink">{phone}</span> and{" "}
          <span className="font-semibold text-ink">{workEmail}</span>.
        </p>
        <AnimatedButton
          type="button"
          variant="outline"
          size="sm"
          onClick={resetForm}
        >
          Submit Another Software Inquiry
        </AnimatedButton>
      </motion.div>
    );
  }

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-cool-border text-sm text-ink placeholder:text-slate-muted focus:outline-none focus:border-brand transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <h3 className="text-lg sm:text-xl font-extrabold text-ink tracking-tight">
          {title}
        </h3>
        <p className="text-xs text-slate-muted mt-0.5">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor={`${idPrefix}-name`}
            className="block text-xs font-bold text-ink mb-1.5"
          >
            Full Name
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Enter your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-bold text-ink mb-1.5"
          >
            Business Email
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="name@yourbanquet.com"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor={`${idPrefix}-business`}
            className="block text-xs font-bold text-ink mb-1.5"
          >
            Banquet / Marquee Business Name
          </label>
          <input
            id={`${idPrefix}-business`}
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Enter venue or company name"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-phone`}
            className="block text-xs font-bold text-ink mb-1.5"
          >
            Phone / WhatsApp Number
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+92 300 000 0000"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor={`${idPrefix}-city`}
            className="block text-xs font-bold text-ink mb-1.5"
          >
            City / Location
          </label>
          <input
            id={`${idPrefix}-city`}
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Lahore, Karachi, Islamabad"
            className={inputClass}
          />
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-halls`}
            className="block text-xs font-bold text-ink mb-1.5"
          >
            Halls You Manage
          </label>
          <select
            id={`${idPrefix}-halls`}
            value={hallsManaged}
            onChange={(e) => setHallsManaged(e.target.value)}
            className={inputClass}
          >
            <option value="1 Hall / Lawn">1 Hall / Lawn</option>
            <option value="2-4 Halls / Marquees">2–4 Halls / Marquees</option>
            <option value="5+ Halls / Multi-Branch">
              5+ Halls / Multi-Branch
            </option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-requirement`}
          className="block text-xs font-bold text-ink mb-1.5"
        >
          Primary Software Requirement
        </label>
        <select
          id={`${idPrefix}-requirement`}
          value={requirement}
          onChange={(e) => setRequirement(e.target.value)}
          className={inputClass}
        >
          <option value="Complete BMS (Booking, Catering & Accounts)">
            Complete BMS (Booking, Catering &amp; Accounts)
          </option>
          <option value="Multi-Hall Calendar & Slot Control">
            Multi-Hall Calendar &amp; Slot Control
          </option>
          <option value="Per-Head Menu & Invoicing Automation">
            Per-Head Menu &amp; Invoicing Automation
          </option>
          <option value="Replacing Manual Registers / Spreadsheets">
            Replacing Manual Registers / Spreadsheets
          </option>
        </select>
      </div>

      <AnimatedButton
        type="submit"
        variant="primary"
        size="lg"
        showArrow
        className="w-full mt-2"
      >
        {submitLabel}
      </AnimatedButton>
    </form>
  );
}

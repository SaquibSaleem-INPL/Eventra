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
  title = "Request a Demo",
  subtitle = "Enter your details below for a quick personalized walkthrough",
  submitLabel = "Request a Demo",
}: SoftwareInquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState("");
  const [banquetName, setBanquetName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !banquetName.trim() ||
      !email.trim() ||
      !phone.trim()
    ) {
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFullName("");
    setBanquetName("");
    setEmail("");
    setPhone("");
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-7 text-center space-y-4"
      >
        <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-extrabold text-ink">
          Demo Request Received!
        </h3>
        <p className="text-sm text-slate-body max-w-md mx-auto leading-relaxed">
          Thank you, <span className="font-semibold text-ink">{fullName}</span>.
          Our team will contact you for{" "}
          <span className="font-semibold text-ink">{banquetName}</span> at{" "}
          <span className="font-mono font-semibold text-ink">{phone}</span> and{" "}
          <span className="font-semibold text-ink">{email}</span>.
        </p>
        <AnimatedButton
          type="button"
          variant="outline"
          size="sm"
          onClick={resetForm}
        >
          Submit Another Request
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
            Your Name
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
            htmlFor={`${idPrefix}-banquet`}
            className="block text-xs font-bold text-ink mb-1.5"
          >
            Banquet Name
          </label>
          <input
            id={`${idPrefix}-banquet`}
            type="text"
            required
            value={banquetName}
            onChange={(e) => setBanquetName(e.target.value)}
            placeholder="Enter banquet / marquee name"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div>
          <label
            htmlFor={`${idPrefix}-email`}
            className="block text-xs font-bold text-ink mb-1.5"
          >
            Email Address
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@yourbanquet.com"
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

"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2 } from "lucide-react";
import { CATEGORIES, DESTINATIONS, COMPANY } from "@/lib/data";

type Fields = {
  name: string;
  email: string;
  company: string;
  country: string;
  product: string;
  message: string;
};

const initial: Fields = {
  name: "",
  email: "",
  company: "",
  country: "",
  product: "",
  message: "",
};

export default function EnquiryForm() {
  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const set = (k: keyof Fields) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  function validate(): boolean {
    const er: Partial<Fields> = {};
    if (fields.name.trim().length < 2) er.name = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
      er.email = "Enter a valid email address";
    if (!fields.country) er.country = "Select your destination market";
    if (!fields.product) er.product = "Select a product category";
    if (fields.message.trim().length < 10)
      er.message = "Tell us a little about your requirement (min 10 chars)";
    setErrors(er);
    return Object.keys(er).length === 0;
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSending(true);
    // Front-end only: compose a mailto with the enquiry and show success
    const subject = `Export enquiry — ${fields.product} to ${fields.country}`;
    const body = [
      `Name: ${fields.name}`,
      `Company: ${fields.company || "—"}`,
      `Email: ${fields.email}`,
      `Destination: ${fields.country}`,
      `Product category: ${CATEGORIES.find((c) => c.id === fields.product)?.name}`,
      "",
      fields.message,
    ].join("\n");
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 600);
  }

  const inputCls = (hasErr?: string) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 outline-none transition focus:ring-2 focus:ring-brand-500/40 min-h-[44px] ${
      hasErr ? "border-red-400" : "border-ink-200 focus:border-brand-500"
    }`;

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center rounded-2xl border border-green-200 bg-green-50 p-10 text-center"
          >
            <CheckCircle2 className="h-12 w-12 text-green-600" />
            <h3 className="mt-4 font-display text-xl font-bold text-ink-900">
              Enquiry ready to send
            </h3>
            <p className="mt-2 max-w-md text-sm text-ink-600">
              Your email app should have opened with the enquiry pre-filled to{" "}
              <span className="font-semibold">{COMPANY.email}</span>. Didn&apos;t see
              it?{" "}
              <a
                href={`mailto:${COMPANY.email}`}
                className="font-semibold text-brand-600 underline"
              >
                Email us directly
              </a>{" "}
              or tap the WhatsApp button.
            </p>
            <button
              onClick={() => {
                setSent(false);
                setFields(initial);
              }}
              className="mt-6 rounded-full border border-ink-300 px-6 py-2.5 text-sm font-medium text-ink-700 hover:border-brand-500 hover:text-brand-600 transition"
            >
              Send another enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={onSubmit}
            noValidate
            className="grid gap-5 rounded-2xl border border-ink-100 bg-white p-6 sm:p-8 shadow-sm"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="f-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                  Your name *
                </label>
                <input
                  id="f-name"
                  type="text"
                  value={fields.name}
                  onChange={set("name")}
                  placeholder="e.g. Priya Sharma"
                  className={inputCls(errors.name)}
                />
                {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="f-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                  Email *
                </label>
                <input
                  id="f-email"
                  type="email"
                  value={fields.email}
                  onChange={set("email")}
                  placeholder="you@company.com"
                  className={inputCls(errors.email)}
                />
                {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="f-company" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                  Company
                </label>
                <input
                  id="f-company"
                  type="text"
                  value={fields.company}
                  onChange={set("company")}
                  placeholder="Company / trading name"
                  className={inputCls()}
                />
              </div>
              <div>
                <label htmlFor="f-country" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                  Destination market *
                </label>
                <select
                  id="f-country"
                  value={fields.country}
                  onChange={set("country")}
                  className={inputCls(errors.country)}
                >
                  <option value="">Select a market</option>
                  {DESTINATIONS.map((d) => (
                    <option key={d.id} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
                {errors.country && <p className="mt-1 text-xs text-red-500">{errors.country}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="f-product" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                Product category *
              </label>
              <select
                id="f-product"
                value={fields.product}
                onChange={set("product")}
                className={inputCls(errors.product)}
              >
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
                <option value="other">Something else / custom sourcing</option>
              </select>
              {errors.product && <p className="mt-1 text-xs text-red-500">{errors.product}</p>}
            </div>

            <div>
              <label htmlFor="f-msg" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-600">
                Your requirement *
              </label>
              <textarea
                id="f-msg"
                rows={4}
                value={fields.message}
                onChange={set("message")}
                placeholder="Product, quantity, packaging, target price — anything that helps us quote faster."
                className={`${inputCls(errors.message)} resize-y`}
              />
              {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={sending}
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-500/25 transition hover:bg-brand-600 disabled:opacity-60 min-h-[48px]"
            >
              {sending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Preparing…
                </>
              ) : (
                <>
                  Send Enquiry
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>
            <p className="text-center text-xs text-ink-400">
              We respond within one business day. Your details stay private.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setErrorMessage(
          data.error || "Unable to send your message. Please try again."
        );
        return;
      }

      setSuccessMessage(
        data.message ||
          "Thank you! Your inquiry has been submitted successfully. A confirmation email has been sent to you, and our team will contact you shortly."
      );
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch {
      setErrorMessage(
        "Network error while sending your message. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF2E2] text-[#1F1F1F] flex flex-col">
      {/* Top Bar */}
      <header className="w-full px-5 sm:px-[7.3%] py-3.5 flex items-center justify-between border-b border-[#0D3E62]/10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#0D3E62] hover:text-[#E2762B] font-semibold text-sm sm:text-base transition-colors"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Home</span>
        </Link>

        <Link
          href="/about"
          className="rounded-full bg-[#0D3E62] hover:bg-[#E2762B] px-5 py-1.5 text-xs sm:text-sm font-semibold text-white transition-colors"
        >
          About
        </Link>
      </header>

      {/* Content */}
      <section className="mx-auto w-full max-w-[1240px] px-5 sm:px-[7.3%] py-4 sm:py-5 lg:py-6 flex-1 flex flex-col justify-center">
        <div className="text-center mb-5 lg:mb-6">
          <p className="text-[#E2762B] font-bold uppercase tracking-[0.14em] text-xs mb-1">
            GET IN TOUCH
          </p>
          <h1 className="text-[#0D3E62] font-extrabold uppercase tracking-[-0.02em] leading-none text-[1.9rem] sm:text-[2.4rem] lg:text-[2.75rem]">
            CONTACT US
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Contact Form */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-[#0D3E62]/12 shadow-[0_14px_38px_rgba(13,62,98,0.07)] p-5 sm:p-6 flex flex-col justify-between">
            <h2 className="text-[#0D3E62] font-bold text-lg sm:text-xl mb-3.5">
              Send Us a Message
            </h2>

            {successMessage && (
              <div
                role="status"
                className="mb-3 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-xs sm:text-sm text-emerald-900 font-medium"
              >
                {successMessage}
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="mb-3 rounded-xl bg-red-50 border border-red-200 px-4 py-2.5 text-xs sm:text-sm text-red-800 font-medium"
              >
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs sm:text-sm font-semibold text-[#0D3E62] mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-[#0D3E62]/20 bg-[#FFFBF7] px-3.5 py-2.5 text-sm text-[#1F1F1F] placeholder:text-[#8A94A0] focus:border-[#E2762B] focus:outline-none focus:ring-2 focus:ring-[#E2762B]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs sm:text-sm font-semibold text-[#0D3E62] mb-1"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, phone: e.target.value }))
                    }
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-[#0D3E62]/20 bg-[#FFFBF7] px-3.5 py-2.5 text-sm text-[#1F1F1F] placeholder:text-[#8A94A0] focus:border-[#E2762B] focus:outline-none focus:ring-2 focus:ring-[#E2762B]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs sm:text-sm font-semibold text-[#0D3E62] mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#0D3E62]/20 bg-[#FFFBF7] px-3.5 py-2.5 text-sm text-[#1F1F1F] placeholder:text-[#8A94A0] focus:border-[#E2762B] focus:outline-none focus:ring-2 focus:ring-[#E2762B]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs sm:text-sm font-semibold text-[#0D3E62] mb-1"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, subject: e.target.value }))
                    }
                    placeholder="Product enquiry or bulk order"
                    className="w-full rounded-xl border border-[#0D3E62]/20 bg-[#FFFBF7] px-3.5 py-2.5 text-sm text-[#1F1F1F] placeholder:text-[#8A94A0] focus:border-[#E2762B] focus:outline-none focus:ring-2 focus:ring-[#E2762B]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs sm:text-sm font-semibold text-[#0D3E62] mb-1"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  placeholder="Tell us about your requirements..."
                  className="w-full resize-none rounded-xl border border-[#0D3E62]/20 bg-[#FFFBF7] px-3.5 py-2.5 text-sm text-[#1F1F1F] placeholder:text-[#8A94A0] focus:border-[#E2762B] focus:outline-none focus:ring-2 focus:ring-[#E2762B]/20"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-[#E2762B] hover:bg-[#cc6420] disabled:opacity-60 disabled:cursor-not-allowed px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_10px_24px_rgba(226,118,43,0.28)] transition-all duration-300 cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Google Map Location Card */}
          <div className="lg:col-span-6 flex">
            <div className="w-full bg-white rounded-2xl border border-[#0D3E62]/12 shadow-[0_14px_38px_rgba(13,62,98,0.07)] p-4 sm:p-5 flex flex-col">
              <div className="flex items-center justify-between mb-2.5 px-1">
                <h2 className="text-[#0D3E62] font-bold text-lg sm:text-xl">
                  Our Location
                </h2>
                <span className="text-xs font-medium text-[#E2762B] bg-[#E2762B]/10 px-3 py-1 rounded-full">
                  Google Maps
                </span>
              </div>

              <div className="w-full flex-1 min-h-[280px] lg:min-h-[320px] rounded-xl overflow-hidden border border-[#0D3E62]/10 bg-[#F5EAE0]">
                <iframe
                  title="Harish Sanitations Location Map"
                  src="https://maps.google.com/maps?q=Harish+Sanitations&ll=22.7749351,75.8936901&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="mt-2.5 px-1 flex items-center justify-between gap-3 text-xs text-[#5A6775]">
                <span>Harish Sanitations</span>
                <a
                  href="https://maps.app.goo.gl/yEEL55kVHV4u3CDXA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#D66A15] hover:underline whitespace-nowrap"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactFormUI() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setStatusMessage("ERR_REQUIRED_FIELDS: Please fill in name, email, and message.");
      return;
    }

    setStatus("submitting");

    // In Phase 1: Frontend simulation with real feedback.
    // In Phase 2: Connects to POST /api/contact
    setTimeout(() => {
      setStatus("success");
      setStatusMessage("TRANSMISSION_ACKNOWLEDGED: Message recorded. I will respond within 24 hours.");
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-mono">
      {/* Name Field */}
      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs font-semibold text-[#d1fae5] uppercase mb-1"
        >
          // SENDER_NAME *
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Alex Morgan"
          required
          className="w-full px-3.5 py-2.5 bg-[#090d0b] border border-[#1d3c2e] focus:border-[#00ff66] text-sm text-[#f3f4f6] placeholder-[#4b5563] outline-none transition-colors"
        />
      </div>

      {/* Email Field */}
      <div>
        <label
          htmlFor="contact-email"
          className="block text-xs font-semibold text-[#d1fae5] uppercase mb-1"
        >
          // SENDER_EMAIL *
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="e.g. alex@example.com"
          required
          className="w-full px-3.5 py-2.5 bg-[#090d0b] border border-[#1d3c2e] focus:border-[#00ff66] text-sm text-[#f3f4f6] placeholder-[#4b5563] outline-none transition-colors"
        />
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold text-[#d1fae5] uppercase mb-1"
        >
          // TOPIC / SUBJECT
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder="e.g. AI Engineering Collaboration / Job Opportunity"
          className="w-full px-3.5 py-2.5 bg-[#090d0b] border border-[#1d3c2e] focus:border-[#00ff66] text-sm text-[#f3f4f6] placeholder-[#4b5563] outline-none transition-colors"
        />
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[#d1fae5] uppercase mb-1"
        >
          // MESSAGE_PAYLOAD *
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Write your technical query or project details..."
          required
          className="w-full px-3.5 py-2.5 bg-[#090d0b] border border-[#1d3c2e] focus:border-[#00ff66] text-sm text-[#f3f4f6] placeholder-[#4b5563] outline-none transition-colors resize-none"
        />
      </div>

      {/* Status Feedback */}
      {status === "success" && (
        <div className="p-3 bg-[#062e1e] border border-[#00ff66] text-xs text-[#00ff66] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {status === "error" && (
        <div className="p-3 bg-[#2e0606] border border-[#ef4444] text-xs text-[#fca5a5] flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="md"
        disabled={status === "submitting"}
        icon={<Send className="w-4 h-4" />}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? "TRANSMITTING..." : "DISPATCH_MESSAGE"}
      </Button>
    </form>
  );
}

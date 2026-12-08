
"use client";

import { FormEvent, useState } from "react";
import { getCsrfHeaders } from "@/src/lib/csrf";

type ContactEnquiryFormProps = {
  variant?: "home" | "contact";
};

export default function ContactEnquiryForm({
  variant = "contact",
}: ContactEnquiryFormProps) {
  const isHome = variant === "home";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setLoading(true);
  setFeedback("");
  setIsError(false);

  try {
    // Obtain CSRF token before submitting.
    const csrfHeaders = await getCsrfHeaders();

    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/admission-enquiries`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...csrfHeaders,
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject: formData.subject.trim() || "General Enquiry",
          message: formData.message.trim(),
        }),
      }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.message || data.error || "Unable to submit your enquiry."
      );
    }

    setFeedback(
      data.message || "Your enquiry has been submitted successfully!"
    );

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  } catch (error) {
    setIsError(true);
    setFeedback(
      error instanceof Error
        ? error.message
        : "Something went wrong. Please try again."
    );
  } finally {
    setLoading(false);
  }
}
  
const inputClass =
  "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 !text-black placeholder:!text-gray-500 caret-black outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

const labelClass =
  "mb-2 block text-sm font-semibold text-gray-800";
    

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <div>
        <label htmlFor={`fullName-${variant}`} className={labelClass}>
          Full Name
        </label>
        <input
          id={`fullName-${variant}`}
          name="fullName"
          type="text"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Enter your full name"
          maxLength={100}
          autoComplete="name"
          className={inputClass}
          required
        />
      </div>

      <div>
        <label htmlFor={`email-${variant}`} className={labelClass}>
          Email Address
        </label>
        <input
          id={`email-${variant}`}
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email address"
          maxLength={150}
          autoComplete="email"
          className={inputClass}
          required
        />
      </div>

      {!isHome && (
        <div>
          <label htmlFor={`phone-${variant}`} className={labelClass}>
            Phone Number <span className="font-normal text-gray-500">(optional)</span>
          </label>
          <input
            id={`phone-${variant}`}
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="10-digit mobile number"
            maxLength={10}
            pattern="[6-9][0-9]{9}"
            autoComplete="tel"
            className={inputClass}
          />
        </div>
      )}

      {!isHome && (
        <div>
          <label htmlFor={`subject-${variant}`} className={labelClass}>
            Enquiry Subject
          </label>
          <select
            id={`subject-${variant}`}
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className={inputClass}
            required
          >
            <option value="">Select a subject</option>
            <option value="Admissions">Admissions</option>
            <option value="Courses">Courses</option>
            <option value="Fees">Fees</option>
            <option value="Facilities">Facilities</option>
            <option value="Other">Other</option>
          </select>
        </div>
      )}

      <div>
        <label htmlFor={`message-${variant}`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`message-${variant}`}
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="How can we help you?"
          rows={isHome ? 4 : 5}
          maxLength={1000}
          className={inputClass}
          required
        />
      </div>

      {feedback && (
        <p
          role="status"
          aria-live="polite"
          className={`text-sm ${
            isError ? "text-red-600" : "text-green-700"
          }`}
        >
          {feedback}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading
          ? "Submitting..."
          : isHome
          ? "Send Message"
          : "Submit Enquiry →"}
      </button>
    </form>
  );
}

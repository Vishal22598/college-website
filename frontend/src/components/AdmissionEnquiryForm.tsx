"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { getCsrfHeaders } from "@/src/lib/csrf";

type EnquiryFormData = {
  fullName: string;
  phone: string;
  email: string;
  course: string;
  message: string;
};

const initialFormData: EnquiryFormData = {
  fullName: "",
  phone: "",
  email: "",
  course: "",
  message: "",
};

const courses = [
  "Electrician",
  "Fitter",
  "Computer Operator and Programming Assistant (COPA)",
  "Welder",
  "Other",
];

export default function AdmissionEnquiryForm() {
  const [formData, setFormData] = useState<EnquiryFormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitted(false);
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      // Get a fresh CSRF token.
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
            ...formData,
            fullName: formData.fullName.trim(),
            phone: formData.phone.trim(),
            email: formData.email.trim(),
            course: formData.course.trim(),
            message: formData.message.trim(),
          }),
        },
      );

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          result?.message ||
          (response.status === 400
            ? "Please check your details and try again."
            : "Unable to submit your enquiry. Please try again.");

        throw new Error(message);
      }

      setSubmitted(true);
      setFormData(initialFormData);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to connect to the server. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="admission-enquiry"
      className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2 lg:items-start">
        <div className="pt-2">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-700">
            Take the next step
          </p>

          <h2 className="mb-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            Start Your Admission Journey
          </h2>

          <p className="mb-6 leading-7 text-slate-600">
            Interested in joining our institution? Fill out the enquiry form,
            and take the first step toward your educational goals.
          </p>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-lg text-blue-700">
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Choose your course
                </h3>
                <p className="text-sm leading-6 text-slate-600">
                  Select the programme you are interested in.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-lg text-blue-700">
                ✓
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">
                  Share your details
                </h3>
                <p className="text-sm leading-6 text-slate-600">
                  Provide your contact information and enquiry.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
          <h3 className="mb-2 text-2xl font-bold text-slate-900">
            Admission Enquiry
          </h3>
          <p className="mb-6 text-sm text-slate-500">
            Fields marked with * are required.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="fullName"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Student Name *
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                maxLength={100}
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="numeric"
                  required
                  pattern="[6-9][0-9]{9}"
                  title="Enter a valid 10-digit Indian mobile number."
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit mobile"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={150}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="course"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Interested Course *
              </label>
              <select
                id="course"
                name="course"
                required
                value={formData.course}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select a course</option>
                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-slate-700"
              >
                Your Message (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                maxLength={1000}
                value={formData.message}
                onChange={handleChange}
                placeholder="Ask us anything about admission..."
                className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-blue-700 px-6 py-3.5 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Submit Enquiry"}
            </button>

            {submitted && (
              <p
                role="status"
                aria-live="polite"
                className="rounded-lg bg-green-50 p-4 text-sm leading-6 text-green-800"
              >
                Your enquiry has been submitted successfully!
              </p>
            )}
            {errorMessage && (
              <p
                role="alert"
                className="rounded-lg bg-red-50 p-4 text-sm leading-6 text-red-700"
              >
                {errorMessage}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

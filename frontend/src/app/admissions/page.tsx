
import AdmissionEnquiryForm from "@/src/components/AdmissionEnquiryForm";
import Image from "next/image";
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Explore Programs",
    description:
      "Review the available courses and choose a program that matches your interests and goals.",
  },
  {
    number: "02",
    title: "Check Eligibility",
    description:
      "Confirm the academic qualifications and any other requirements for your chosen program.",
  },
  {
    number: "03",
    title: "Submit Application",
    description:
      "Complete the official application process and submit the requested information and documents.",
  },
  {
    number: "04",
    title: "Confirmation",
    description:
      "Follow the college's instructions for application review, admission confirmation, and fee payment.",
  },
];

const documents = [
  "Academic marksheets and certificates",
  "Transfer certificate, if required",
  "Identity proof",
  "Recent passport-size photographs",
  "Category or migration certificate, if applicable",
];

export default function AdmissionsPage() {
  return (
    <main className="bg-white text-gray-800">
      {/* Hero */}
      <section className="relative flex min-h-[300px] items-center overflow-hidden bg-slate-900">
        <Image
          src="/images/campus-hero.jpg"
          alt="College campus"
          fill
          priority
          className="object-cover opacity-40"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
            Start your journey
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Admissions
          </h1>

          <div className="mt-5 flex items-center gap-2 text-sm text-gray-200">
            <Link href="/" className="transition hover:text-amber-400">
              Home
            </Link>
            <span>/</span>
            <span className="text-amber-400">Admissions</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
          Your Future Starts Here
        </p>

        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Begin Your Admission Journey
        </h2>

        <p className="mt-5 leading-8 text-gray-600">
          Take the first step toward your academic goals. Explore the available
          programs, review the eligibility criteria, and contact the college
          for the latest admission dates, fees, and application instructions.
        </p>

        <Link
          href="/contact"
          className="mt-7 inline-flex rounded-lg bg-amber-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
        >
          Enquire About Admissions
        </Link>
      </section>

      {/* Process */}
      <section className="bg-slate-50 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
              How It Works
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Admission Process
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-3xl font-bold text-amber-500">
                  {step.number}
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility and Documents */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
            Before You Apply
          </p>
          <h2 className="text-3xl font-bold text-slate-900">
            Eligibility Criteria
          </h2>
          <p className="mt-5 leading-8 text-gray-600">
            Eligibility depends on the selected course and the applicable
            admission rules. Applicants should check the required previous
            qualifications, minimum marks, entrance examinations, and age
            criteria, if any, with the college.
          </p>

          <div className="mt-7 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-5">
            <p className="font-semibold text-slate-900">
              Important
            </p>
            <p className="mt-2 text-sm leading-7 text-gray-700">
              Please confirm course-specific eligibility and current admission
              deadlines with the college before applying.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-gray-100 p-7 shadow-sm sm:p-9">
          <h2 className="text-2xl font-bold text-slate-900">
            Documents Checklist
          </h2>
          <p className="mt-3 text-sm leading-7 text-gray-600">
            The following documents may be requested, depending on the
            program and admission rules.
          </p>

          <ul className="mt-6 space-y-4">
            {documents.map((document) => (
              <li key={document} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-700"
                >
                  ✓
                </span>
                <span className="leading-6 text-gray-700">{document}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 px-6 py-16 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Have Questions About Admission?
          </h2>
          <p className="mt-5 leading-7 text-gray-300">
            Get in touch with the college to clarify your questions about
            programs, eligibility, fees, and application procedures.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/courses"
              className="rounded-lg border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
            >
              Explore Courses
            </Link>
            <Link
              href="/contact"
              className="rounded-lg bg-amber-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
      <AdmissionEnquiryForm />
    </main>
  );
}

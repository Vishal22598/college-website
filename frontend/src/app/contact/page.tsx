
import Image from "next/image";
import Link from "next/link";
import ContactEnquiryForm from "../../components/ContactEnquiryForm";

const contactDetails = [
  {
    icon: "📍",
    title: "Visit Our Campus",
    description: "Add the college's complete postal address here.",
  },
  {
    icon: "📞",
    title: "Call Us",
    description: "Add the official college phone number here.",
  },
  {
    icon: "✉️",
    title: "Email Us",
    description: "Add the official college email address here.",
  },
  {
    icon: "🕒",
    title: "Office Hours",
    description: "Add the college's official office hours here.",
  },
];

export default function ContactPage() {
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
            We are here to help
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Contact Us
          </h1>

          <div className="mt-5 flex items-center gap-2 text-sm text-gray-200">
            <Link href="/" className="transition hover:text-amber-400">
              Home
            </Link>
            <span>/</span>
            <span className="text-amber-400">Contact</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
          Get in Touch
        </p>

        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          We&apos;d Love to Hear From You
        </h2>

        <p className="mt-5 leading-8 text-gray-600">
          Have questions about courses, admissions, or campus facilities?
          Contact our team for information and assistance.
        </p>
      </section>

      {/* Contact Details and Form */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-16 md:grid-cols-2 md:pb-24">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Contact Information
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            Use the official contact details below to get in touch with
            the college. Replace the sample information before publishing.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {contactDetails.map((item) => (
              <article
                key={item.title}
                className="rounded-xl border border-gray-100 p-5 transition hover:border-amber-300 hover:shadow-md"
              >
                <span className="text-2xl" aria-hidden="true">
                  {item.icon}
                </span>

                <h3 className="mt-3 font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="rounded-2xl border border-gray-100 p-6 shadow-lg sm:p-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Send an Enquiry
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-600">
            Fill out the form below to prepare your enquiry.
          </p>

            <ContactEnquiryForm variant="contact" />
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-slate-50 px-6 py-14 text-center">
        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Explore Our College
        </h2>

        <p className="mt-4 text-gray-600">
          Learn more about our programs and campus.
        </p>

        <Link
          href="/courses"
          className="mt-6 inline-flex rounded-lg bg-amber-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
        >
          Explore Courses
        </Link>
      </section>
    </main>
  );
}

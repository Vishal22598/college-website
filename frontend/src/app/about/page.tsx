
import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    number: "01",
    title: "Quality Education",
    description:
      "Build strong academic foundations through structured learning and practical experience.",
  },
  {
    number: "02",
    title: "Experienced Faculty",
    description:
      "Learn with guidance from dedicated educators who support students throughout their journey.",
  },
  {
    number: "03",
    title: "Practical Learning",
    description:
      "Develop useful skills through hands-on activities, projects, and collaborative learning.",
  },
  {
    number: "04",
    title: "Career Development",
    description:
      "Prepare for future opportunities by developing communication, technical, and professional skills.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-gray-800">
      {/* Page Hero */}
      <section className="relative flex min-h-[320px] items-center overflow-hidden bg-slate-900">
        <Image
          src="/images/campus-hero.jpg"
          alt="College campus"
          fill
          priority
          className="object-cover opacity-40"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-amber-400">
            Get to know us
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            About Our College
          </h1>

          <div className="mt-5 flex items-center gap-2 text-sm text-gray-200">
            <Link href="/" className="transition hover:text-amber-400">
              Home
            </Link>
            <span>/</span>
            <span className="text-amber-400">About</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24">
        <div className="relative min-h-[320px] overflow-hidden rounded-2xl sm:min-h-[440px]">
          <Image
            src="/images/campus-about.jpg"
            alt="College campus and learning environment"
            fill
            className="object-cover transition duration-700 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
            Who We Are
          </p>

          <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            Learning Today,
            <span className="block text-amber-600">
              Leading Tomorrow
            </span>
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Our college aims to provide a supportive learning environment
            where students can develop their knowledge, confidence, and
            practical abilities. We believe education should help learners
            grow academically, personally, and professionally.
          </p>

          <p className="mt-4 leading-8 text-gray-600">
            Through classroom learning, practical activities, and
            collaborative experiences, we encourage students to explore
            their interests, strengthen their skills, and prepare for
            future opportunities.
          </p>

          <Link
            href="/courses"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-amber-600"
          >
            Explore Our Courses <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-slate-50 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
              Our Purpose
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Mission &amp; Vision
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              Our commitment is to create an environment that encourages
              learning, curiosity, and continuous improvement.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <article className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100 text-2xl">
                🎯
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Our Mission
              </h3>
              <p className="mt-4 leading-8 text-gray-600">
                To provide accessible, meaningful education that builds
                knowledge, encourages critical thinking, develops practical
                skills, and helps students become responsible professionals.
              </p>
            </article>

            <article className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-10">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                🌟
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Our Vision
              </h3>
              <p className="mt-4 leading-8 text-gray-600">
                To nurture capable, confident, and socially responsible
                individuals who contribute positively to their communities
                and adapt to a changing world.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
            What Makes Us Different
          </p>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Why Choose Our College?
          </h2>
          <p className="mt-4 leading-7 text-gray-600">
            We strive to help every student build a strong foundation for
            lifelong learning and professional growth.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <article
              key={item.number}
              className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
            >
              <span className="text-sm font-bold tracking-widest text-amber-600">
                {item.number}
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-gray-600">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-slate-900 px-6 py-16 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Take the Next Step in Your Journey
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-300">
            Explore our programs and learn more about the opportunities
            available to prospective students.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/courses"
              className="rounded-lg bg-amber-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              View Courses
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

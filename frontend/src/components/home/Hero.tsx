
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-140 items-center overflow-hidden bg-slate-900 md:min-h-162.5">
      <Image
        src="/images/campus-hero.jpg"
        alt="Students learning technical skills"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      {/* <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-blue-950 to-slate-800" /> */}

      <div className="absolute inset-0 bg-slate-950/65" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20">
        <div className="max-w-3xl text-white">
          <p className="mb-5 inline-block rounded-full border border-white/40 px-4 py-2 text-sm font-semibold">
            SKILL-BASED TECHNICAL EDUCATION
          </p>

          <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl md:text-6xl">
            Build Your Skills.
            <span className="block text-amber-400">
              Shape Your Future.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
            Discover practical learning, career-focused training, and
            opportunities to prepare for your professional journey.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/courses"
              className="rounded-md bg-amber-400 px-7 py-4 text-center font-bold text-slate-950 hover:bg-amber-300"
            >
              Explore Courses
            </Link>

            <Link
              href="/admissions"
              className="rounded-md border border-white px-7 py-4 text-center font-bold text-white hover:bg-white hover:text-slate-950"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

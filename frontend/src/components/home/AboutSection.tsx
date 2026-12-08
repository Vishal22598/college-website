
import Image from "next/image";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">

        {/* Institute image */}
        <div className="relative min-h-80 overflow-hidden rounded-2xl bg-slate-100 sm:min-h-105">
          <Image
            src="/images/campus-about.jpg"
            alt="College campus and learning facilities"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Institute information */}
        <div>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-blue-700">
            About Our Institute
          </p>

          <h2 className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
            Education That Builds Your Future
          </h2>

          <p className="mt-6 leading-7 text-slate-600">
            We believe in combining knowledge with practical learning.
            Our aim is to help students develop technical skills,
            confidence, and the foundation needed for their careers.
          </p>

          <p className="mt-4 leading-7 text-slate-600">
            Through structured learning, practical activities, and
            guidance from experienced educators, students can prepare
            for future opportunities.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-lg bg-slate-50 p-4">
              <h3 className="font-bold text-slate-900">
                Practical Learning
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Learn through hands-on experience.
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <h3 className="font-bold text-slate-900">
                Career Focus
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Develop useful professional skills.
              </p>
            </div>
          </div>

          <Link
            href="/about"
            className="mt-8 inline-flex rounded-md bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            Discover Our Institute
          </Link>
        </div>
      </div>
    </section>
  );
}

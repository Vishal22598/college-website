
import Image from "next/image";
import Link from "next/link";

const facilities = [
  {
    title: "Modern Classrooms",
    category: "LEARNING",
    image: "/images/campus-about.jpg",
    description:
      "A learning environment designed to support classroom teaching, student interaction, and academic development.",
  },
  {
    title: "Computer Laboratory",
    category: "TECHNOLOGY",
    image: "/images/course-computer-science.jpg",
    description:
      "A space for students to develop computer skills and gain practical experience with technology.",
  },
  {
    title: "Engineering Workshops",
    category: "PRACTICAL LEARNING",
    image: "/images/course-mechanical.jpg",
    description:
      "Practical learning opportunities that help students understand technical concepts and applications.",
  },
  {
    title: "Electronics Laboratory",
    category: "TECHNICAL FACILITIES",
    image: "/images/course-electronics.jpg",
    description:
      "An environment for exploring electronic components, circuits, and technical principles.",
  },
  {
    title: "Campus Environment",
    category: "CAMPUS LIFE",
    image: "/images/campus-hero.jpg",
    description:
      "A campus setting where students can learn, interact, and participate in college activities.",
  },
  {
    title: "IT Learning Resources",
    category: "DIGITAL LEARNING",
    image: "/images/course-it-applications.jpg",
    description:
      "Learning resources that support computer applications and the development of digital skills.",
  },
];

export default function FacilitiesPage() {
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
            Learn and grow
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Campus Facilities
          </h1>

          <div className="mt-5 flex items-center gap-2 text-sm text-gray-200">
            <Link href="/" className="hover:text-amber-400">
              Home
            </Link>
            <span>/</span>
            <span className="text-amber-400">Facilities</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center md:py-20">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
          Campus Experience
        </p>

        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Spaces That Support Learning
        </h2>

        <p className="mt-5 leading-8 text-gray-600">
          Explore the learning spaces and resources that can contribute to
          academic development and practical education. The facilities shown
          here are sample categories; please confirm which are available at
          your college.
        </p>
      </section>

      {/* Facility Cards */}
      <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility, index) => (
            <article
              key={facility.title}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-60 overflow-hidden bg-slate-100">
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-slate-800">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="p-6">
                <p className="text-xs font-bold tracking-wider text-amber-600">
                  {facility.category}
                </p>

                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {facility.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {facility.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 px-6 py-16 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Experience Campus Life
          </h2>

          <p className="mt-5 leading-7 text-gray-300">
            Contact the college to learn more about its facilities, academic
            environment, and student opportunities.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/about"
              className="rounded-lg border border-white/40 px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-slate-900"
            >
              About Our College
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
    </main>
  );
}

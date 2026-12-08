
import Image from "next/image";
import Link from "next/link";

const courses = [
  {
    title: "Computer Science",
    category: "COMPUTER & TECHNOLOGY",
    image: "/images/course-computer-science.jpg",
    description:
      "Develop programming, problem-solving, and software development skills through theoretical and practical learning.",
    duration: "Update with actual duration",
  },
  {
    title: "Mechanical Engineering",
    category: "ENGINEERING",
    image: "/images/course-mechanical.jpg",
    description:
      "Explore engineering principles, mechanical systems, manufacturing, and practical technical applications.",
    duration: "Update with actual duration",
  },
  {
    title: "Electronics",
    category: "ENGINEERING & TECHNOLOGY",
    image: "/images/course-electronics.jpg",
    description:
      "Learn about electronic circuits, devices, systems, and the fundamentals of modern technology.",
    duration: "Update with actual duration",
  },
  {
    title: "IT Applications",
    category: "INFORMATION TECHNOLOGY",
    image: "/images/course-it-applications.jpg",
    description:
      "Build digital skills and explore information systems, computer applications, and technology tools.",
    duration: "Update with actual duration",
  },
];

export default function CoursesPage() {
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
            Discover your future
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Our Courses
          </h1>

          <div className="mt-5 flex items-center gap-2 text-sm text-gray-200">
            <Link href="/" className="hover:text-amber-400">
              Home
            </Link>
            <span>/</span>
            <span className="text-amber-400">Courses</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-3xl px-6 pb-4 pt-16 text-center md:pt-20">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
          Learn. Practice. Grow.
        </p>

        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Explore Our Programs
        </h2>

        <p className="mt-5 leading-8 text-gray-600">
          Explore our academic and technical programs to find a learning
          pathway that matches your interests and future goals. Contact the
          college for confirmed program names, eligibility, duration, and
          admission details.
        </p>
      </section>

      {/* Course Cards */}
      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <article
              key={course.title}
              className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <p className="text-xs font-bold tracking-wider text-amber-600">
                  {course.category}
                </p>

                <h3 className="mt-3 text-xl font-bold text-slate-900">
                  {course.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {course.description}
                </p>

                <p className="mt-4 border-t border-gray-100 pt-4 text-sm text-gray-500">
                  Duration: {course.duration}
                </p>

                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-slate-900 transition hover:text-amber-600"
                >
                  Enquire Now <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Admission CTA */}
      <section className="bg-slate-50 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Need Help Choosing a Course?
          </h2>

          <p className="mt-5 leading-8 text-gray-600">
            Contact our team to learn about available programs, eligibility
            criteria, fees, and the admission process.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/admissions"
              className="rounded-lg bg-amber-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
            >
              Admission Process
            </Link>

            <Link
              href="/contact"
              className="rounded-lg border border-slate-300 px-7 py-3 font-semibold text-slate-900 transition hover:border-slate-900"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

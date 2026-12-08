
import Image from "next/image";
import Link from "next/link";

const courses = [
  {
    title: "Computer Science",
    duration: "3 Years",
    qualification: "Degree / Diploma",
    image: "/images/course-computer-science.jpg",
    slug: "computer-science",
    color: "bg-blue-600",
  },
  {
    title: "Mechanical Engineering",
    duration: "3 Years",
    qualification: "Degree / Diploma",
    image: "/images/course-mechanical.jpg",
    slug: "mechanical-engineering",
    color: "bg-amber-500",
  },
  {
    title: "Electronics & Communication",
    duration: "3 Years",
    qualification: "Degree / Diploma",
    image: "/images/course-electronics.jpg",
    slug: "electronics-communication",
    color: "bg-emerald-600",
  },
  {
    title: "Information Technology",
    duration: "3 Years",
    qualification: "Degree / Diploma",
    image: "/images/course-it-applications.jpg",
    slug: "information-technology",
    color: "bg-violet-600",
  },
];

export default function CoursesSection() {
  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section heading */}
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            Popular Courses
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Build Your Career With Our Courses
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Explore learning opportunities designed to develop
            practical knowledge and skills for your future.
          </p>
        </div>

        {/* Course cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <article
              key={course.slug}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Course image */}
              <div className="relative h-48 overflow-hidden bg-slate-200">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              {/* Course details */}
              <div className="p-5">
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-full ${course.color} text-lg font-bold text-white`}
                  aria-hidden="true"
                >
                  {course.title.charAt(0)}
                </div>

                <h3 className="min-h-12 text-lg font-bold text-slate-900">
                  {course.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600">
                  Duration: {course.duration}
                </p>

                <p className="mt-1 text-sm text-slate-600">
                  Qualification: {course.qualification}
                </p>

                <Link
                  href={`/courses/${course.slug}`}
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-900"
                >
                  View Details <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* View all courses */}
        <div className="mt-12 text-center">
          <Link
            href="/courses"
            className="inline-flex rounded-md bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            View All Courses
          </Link>
        </div>
      </div>
    </section>
  );
}

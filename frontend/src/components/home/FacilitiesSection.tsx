
import Image from "next/image";
import Link from "next/link";

const facilities = [
  {
    title: "Computer Laboratory",
    description: "A learning space for computer and software practice.",
    image: "/images/course-computer-science.jpg",
  },
  {
    title: "Technical Workshop",
    description: "Practical activities for developing technical skills.",
    image: "/images/course-mechanical.jpg",
  },
  {
    title: "Electronics Laboratory",
    description: "Explore circuits, components, and electronic systems.",
    image: "/images/course-electronics.jpg",
  },
];

export default function FacilitiesSection() {
  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
              Campus Facilities
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Spaces Designed for Learning
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-600">
              Explore the spaces that support practical learning
              and student development.
            </p>
          </div>

          <Link
            href="/facilities"
            className="font-semibold text-blue-700 hover:text-blue-900"
          >
            Explore Facilities →
          </Link>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {facilities.map((facility) => (
            <article
              key={facility.title}
              className="group overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-xl"
            >
              <div className="relative h-60 overflow-hidden bg-slate-200">
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900">
                  {facility.title}
                </h3>

                <p className="mt-3 leading-6 text-slate-600">
                  {facility.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

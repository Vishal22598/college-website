
import Image from "next/image";
import Link from "next/link";

const galleryImages = [
  {
    src: "/images/campus-hero.jpg",
    title: "Campus View",
    category: "Campus",
  },
  {
    src: "/images/campus-about.jpg",
    title: "Learning Environment",
    category: "Campus",
  },
  {
    src: "/images/course-computer-science.jpg",
    title: "Computer Science",
    category: "Academics",
  },
  {
    src: "/images/course-mechanical.jpg",
    title: "Mechanical Engineering",
    category: "Academics",
  },
  {
    src: "/images/course-electronics.jpg",
    title: "Electronics",
    category: "Laboratories",
  },
  {
    src: "/images/course-it-applications.jpg",
    title: "IT Applications",
    category: "Academics",
  },
];

export default function GalleryPage() {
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
            Moments and memories
          </p>

          <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Photo Gallery
          </h1>

          <div className="mt-5 flex items-center gap-2 text-sm text-gray-200">
            <Link href="/" className="transition hover:text-amber-400">
              Home
            </Link>
            <span>/</span>
            <span className="text-amber-400">Gallery</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-3xl px-6 py-16 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-600">
          Life on Campus
        </p>

        <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
          Explore Our College
        </h2>

        <p className="mt-5 leading-8 text-gray-600">
          Explore a selection of campus and academic photographs. These
          images are illustrative placeholders; replace them with authentic
          photographs of your college, students, events, and facilities.
        </p>
      </section>

      {/* Gallery Grid */}
      <section className="mx-auto max-w-7xl px-6 pb-16 md:pb-24">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="group overflow-hidden rounded-2xl bg-slate-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-64 overflow-hidden sm:h-72">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-90" />

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-slate-950">
                    {item.category}
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 px-6 py-16 text-center md:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Want to Know More About Our Campus?
          </h2>

          <p className="mt-5 leading-7 text-gray-300">
            Contact us to learn more about our college, academic programs,
            and campus environment.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-lg bg-amber-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-400"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </main>
  );
}

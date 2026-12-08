
import Image from "next/image";
import Link from "next/link";

const galleryItems = [
  {
    title: "Computer Laboratory",
    image: "/images/course-computer-science.jpg",
  },
  {
    title: "Technical Workshop",
    image: "/images/course-mechanical.jpg",
  },
  {
    title: "Electronics Practice",
    image: "/images/course-electronics.jpg",
  },
  {
    title: "Information Technology",
    image: "/images/course-it-applications.jpg",
  },
  {
    title: "Campus Life",
    image: "/images/campus-hero.jpg",
  },
  {
    title: "Our Institute",
    image: "/images/campus-about.jpg",
  },
];

export default function GallerySection() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            Photo Gallery
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            A Glimpse of Campus Life
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Explore our learning spaces, practical activities, and
            educational environment.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item) => (
            <article
              key={item.title}
              className="group relative h-64 overflow-hidden rounded-xl bg-slate-200"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

              <h3 className="absolute bottom-5 left-5 text-lg font-bold text-white">
                {item.title}
              </h3>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex rounded-md bg-blue-700 px-7 py-3 font-semibold text-white transition hover:bg-blue-800"
          >
            View Full Gallery →
          </Link>
        </div>
      </div>
    </section>
  );
}

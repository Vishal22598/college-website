
import {
  GraduationCap,
  BookOpen,
  Users,
  BriefcaseBusiness,
} from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Experienced Faculty",
    description:
      "Learn from educators who guide students through academic and practical learning.",
  },
  {
    icon: BookOpen,
    title: "Practical Learning",
    description:
      "Build knowledge through hands-on exercises, projects, and technical practice.",
  },
  {
    icon: Users,
    title: "Student Support",
    description:
      "Encouragement and guidance to help students progress in their learning journey.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Career Preparation",
    description:
      "Develop useful skills and prepare for future professional opportunities.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-amber-600">
            Why Choose Us
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Supporting Your Learning Journey
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Discover an environment focused on learning, practical skills,
            and personal development.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon size={30} />
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

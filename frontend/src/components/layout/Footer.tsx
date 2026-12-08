
import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Courses", href: "/courses" },
  { name: "Admissions", href: "/admissions" },
  { name: "Facilities", href: "/facilities" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="text-xl font-bold text-white">
            College Institute
          </Link>

          <p className="mt-4 text-sm leading-7">
            Education, practical learning, and opportunities
            for future growth.
          </p>
        </div>

        <div>
          <h2 className="font-bold text-white">Quick Links</h2>

          <ul className="mt-5 space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm hover:text-amber-400"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-white">Contact Us</h2>

          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-amber-400" />
              <span>Enter the college address</span>
            </li>

            <li className="flex gap-3">
              <Phone size={18} className="shrink-0 text-amber-400" />
              <a href="tel:+919999999999">+91 99999 99999</a>
            </li>

            <li className="flex gap-3">
              <Mail size={18} className="shrink-0 text-amber-400" />
              <a href="mailto:info@college.com">info@college.com</a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-white">Admissions</h2>

          <p className="mt-4 text-sm leading-7">
            Explore our courses and learn about the admission process.
          </p>

          <Link
            href="/admissions"
            className="mt-5 inline-flex rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Apply Now →
          </Link>
        </div>
      </div>

      <div className="border-t border-slate-800 px-6 py-6 text-center text-sm">
        © {new Date().getFullYear()} College Institute. All rights reserved.
      </div>
    </footer>
  );
}

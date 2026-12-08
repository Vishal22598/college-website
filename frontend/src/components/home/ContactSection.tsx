
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ContactEnquiryForm from "../ContactEnquiryForm";

const contactDetails = [
  {
    icon: MapPin,
    title: "Our Location",
    detail: "Enter the college address",
  },
  {
    icon: Phone,
    title: "Phone Number",
    detail: "+91 99999 99999",
  },
  {
    icon: Mail,
    title: "Email Address",
    detail: "info@college.com",
  },
  {
    icon: Clock,
    title: "Office Hours",
    detail: "Monday – Saturday, 9 AM – 5 PM",
  },
];

export default function ContactSection() {
  return (
    <section className="bg-slate-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-600">
            Get In Touch
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Contact Our Institute
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Have questions about courses or admissions?
            We are here to help.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="grid gap-5 sm:grid-cols-2">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                    <Icon size={24} />
                  </div>

                  <h3 className="font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 break-words text-sm leading-6 text-slate-600">
                    {item.detail}
                  </p>
                </article>
              );
            })}
          </div>

          <div className="rounded-xl bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-2xl font-bold text-slate-900">
              Send Us a Message
            </h3>

            <ContactEnquiryForm variant="home" />
          </div>
        </div>
      </div>
    </section>
  );
}

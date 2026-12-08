"use client";

import { useState } from "react";

const facultyMembers = [
  {
    name: "Dr. Amit Sharma",
    designation: "Principal",
    department: "Administration",
    qualification: "Ph.D.",
    initials: "AS",
  },
  {
    name: "Ms. Priya Singh",
    designation: "Assistant Professor",
    department: "Computer Science",
    qualification: "M.Tech",
    initials: "PS",
  },
  {
    name: "Mr. Rahul Verma",
    designation: "Assistant Professor",
    department: "Mathematics",
    qualification: "M.Sc.",
    initials: "RV",
  },
  {
    name: "Ms. Neha Gupta",
    designation: "Assistant Professor",
    department: "English",
    qualification: "M.A., B.Ed.",
    initials: "NG",
  },
];

const departments = [
  "All Departments",
  ...new Set(facultyMembers.map((member) => member.department)),
];

export default function FacultyPage() {
  const [selectedDepartment, setSelectedDepartment] =
    useState("All Departments");

    const [searchQuery, setSearchQuery] = useState("");

//   const filteredFaculty = facultyMembers.filter((member) => {
//     return (
//       selectedDepartment === "All Departments" ||
//       member.department === selectedDepartment
//     );
//   });

const filteredFaculty = facultyMembers.filter((member) => {
  const matchesDepartment =
    selectedDepartment === "All Departments" ||
    member.department === selectedDepartment;

  const query = searchQuery.trim().toLowerCase();

  const matchesSearch =
    member.name.toLowerCase().includes(query) ||
    member.designation.toLowerCase().includes(query) ||
    member.department.toLowerCase().includes(query) ||
    member.qualification.toLowerCase().includes(query);

  return matchesDepartment && matchesSearch;
});

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Page banner */}
      <section className="bg-blue-900 px-4 py-16 text-center text-white sm:py-20">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-amber-300">
          Meet Our Educators
        </p>

        <h1 className="text-3xl font-bold sm:text-5xl">
          Our Faculty
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-blue-100 sm:text-base">
          Meet the educators who support our students through
          quality teaching, guidance, and academic development.
        </p>
      </section>

      {/* Faculty section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Dedicated to Excellence
          </h2>

          <p className="mt-4 leading-7 text-slate-600">
            Explore our faculty members by department and learn
            about their qualifications.
          </p>
        </div>

        {/* Department filter */}
        {/* <div className="mb-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <label
            htmlFor="department"
            className="font-semibold text-slate-800"
          >
            Filter by department
          </label>

          <select
            id="department"
            value={selectedDepartment}
            onChange={(event) =>
              setSelectedDepartment(event.target.value)
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100 sm:w-72"
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div> */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2">
  {/* Search field */}
  <div>
    <label
      htmlFor="faculty-search"
      className="mb-2 block font-semibold text-slate-800"
    >
      Search faculty
    </label>

    <input
      id="faculty-search"
      type="search"
      value={searchQuery}
      onChange={(event) => setSearchQuery(event.target.value)}
      placeholder="Name, designation, department..."
      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
    />
  </div>

  {/* Department filter */}
  <div>
    <label
      htmlFor="department"
      className="mb-2 block font-semibold text-slate-800"
    >
      Filter by department
    </label>

    <select
      id="department"
      value={selectedDepartment}
      onChange={(event) =>
        setSelectedDepartment(event.target.value)
      }
      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
    >
      {departments.map((department) => (
        <option key={department} value={department}>
          {department}
        </option>
      ))}
    </select>
  </div>
</div>

        {/* Result count */}
        <p
          className="mb-5 text-sm text-slate-600"
          aria-live="polite"
        >
          Showing {filteredFaculty.length}{" "}
          {filteredFaculty.length === 1
            ? "faculty member"
            : "faculty members"}
        </p>

        {/* Faculty cards */}
        {filteredFaculty.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredFaculty.map((member) => (
              <article
                key={member.name}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-blue-100 to-slate-200">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-blue-800 text-2xl font-bold text-white shadow-md">
                    {member.initials}
                  </div>
                </div>

                <div className="p-5 text-center">
                  <h3 className="text-lg font-bold text-slate-900">
                    {member.name}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-amber-600">
                    {member.designation}
                  </p>

                  <div className="mt-4 border-t border-slate-100 pt-4 text-sm text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">
                        Department:
                      </span>{" "}
                      {member.department}
                    </p>

                    <p className="mt-2">
                      <span className="font-semibold text-slate-800">
                        Qualification:
                      </span>{" "}
                      {member.qualification}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-slate-600">
            No faculty members found in this department.
          </p>
        )}
      </section>
    </main>
  );
}
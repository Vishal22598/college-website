"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCsrfHeaders } from "@/src/lib/csrf";
import * as XLSX from "xlsx";
import { FileSpreadsheet } from "lucide-react";

type Enquiry = {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  course: string | null;
  subject: string | null;
  message: string | null;
  status: string;
  createdAt: string | null;
};

type PaginatedResponse = {
  content: Enquiry[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
};

const statusStyles: Record<string, string> = {
  NEW: "bg-blue-100 text-blue-800",
  CONTACTED: "bg-amber-100 text-amber-800",
  ADMITTED: "bg-green-100 text-green-800",
  REJECTED: "bg-red-100 text-red-800",
};

export default function AdminDashboard() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [pageEnquiries, setPageEnquiries] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const [dateFilter, setDateFilter] = useState("ALL");
  const [authChecking, setAuthChecking] = useState(true);
  const router = useRouter();

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);
  const [backendTotalPages, setBackendTotalPages] = useState(1);
  const [pageRefreshKey, setPageRefreshKey] = useState(0);

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deleteConfirmationId, setDeleteConfirmationId] = useState<
    number | null
  >(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchEnquiries() {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/admission-enquiries`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          },
        );

        if (response.status === 401 || response.status === 403) {
          router.push("/admin/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch admission enquiries.");
        }

        const data: Enquiry[] = await response.json();

        if (!cancelled) {
          setEnquiries(data);
          setAuthChecking(false);
        }
      } catch {
        if (!cancelled) {
          setError(
            "Could not load enquiries. Check that the Spring Boot backend is running.",
          );
          setAuthChecking(false);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchEnquiries();
    return () => {
      cancelled = true;
    };
  }, [router]);

  useEffect(() => {
    let cancelled = false;

    async function fetchPagedEnquiries() {
      try {
        setPageLoading(true);
        const endpoint =
          `/api/admission-enquiries/filter?keyword=${encodeURIComponent(search.trim())}` +
          `&status=${encodeURIComponent(filter)}` +
          `&dateFilter=${encodeURIComponent(dateFilter)}` +
          `&page=${currentPage - 1}&size=${itemsPerPage}`;

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}${endpoint}`,
          {
            method: "GET",
            credentials: "include",
            cache: "no-store",
          },
        );

        if (response.status === 401 || response.status === 403) {
          router.push("/admin/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to fetch enquiries.");
        }

        const data: PaginatedResponse = await response.json();

        if (!cancelled) {
          setPageEnquiries(data.content);
          setTotalElements(data.totalElements);
          setBackendTotalPages(data.totalPages);
        }
      } catch {
        if (!cancelled) {
          setError("Could not load enquiries.");
        }
      } finally {
        if (!cancelled) {
          setPageLoading(false);
        }
      }
    }

    fetchPagedEnquiries();

    return () => {
      cancelled = true;
    };
  }, [
    currentPage,
    itemsPerPage,
    search,
    filter,
    dateFilter,
    pageRefreshKey,
    router,
  ]);

  useEffect(() => {
    if (!toast) return;

    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [toast]);

  async function updateEnquiryStatus(id: number, status: string) {
    try {
      const csrfHeaders = await getCsrfHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/admission-enquiries/${id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            ...csrfHeaders,
          },
          body: JSON.stringify({ status }),
        },
      );

      if (response.status === 401 || response.status === 403) {
        router.replace("/admin/login");
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to update enquiry status.");
      }

      const updatedEnquiry: Enquiry = await response.json();

      setEnquiries((previous) =>
        previous.map((enquiry) =>
          enquiry.id === id
            ? { ...enquiry, status: updatedEnquiry.status }
            : enquiry,
        ),
      );
      setPageRefreshKey((previous) => previous + 1);
      setToast({
        message: "Enquiry status updated successfully.",
        type: "success",
      });
    } catch (error) {
      setToast({
        message:
          error instanceof Error
            ? error.message
            : "Unable to update enquiry status.",
        type: "error",
      });
    }
  }

  async function deleteEnquiry(id: number) {
    // const confirmed = window.confirm(
    //   "Are you sure you want to permanently delete this admission enquiry? This action cannot be undone.",
    // );

    // if (!confirmed) return;
    if (deletingId !== null) return;

    setDeletingId(id);

    try {
      const csrfHeaders = await getCsrfHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/admission-enquiries/${id}`,
        {
          method: "DELETE",
          credentials: "include",
          headers: {
            ...csrfHeaders,
          },
        },
      );

      if (response.status === 401 || response.status === 403) {
        router.replace("/admin/login");
        return;
      }

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.message || "Failed to delete admission enquiry.",
        );
      }

      // Remove the deleted enquiry from the dashboard immediately.
      setEnquiries((previous) =>
        previous.filter((enquiry) => enquiry.id !== id),
      );

      setPageRefreshKey((previous) => previous + 1);

      // Close the details modal if it displays the deleted enquiry.
      setSelectedEnquiry((previous) => (previous?.id === id ? null : previous));
      setDeleteConfirmationId(null);

      setToast({
        message: "Admission enquiry deleted successfully.",
        type: "success",
      });
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to delete admission enquiry.",
      );
    } finally {
      setDeletingId(null);
    }
  }

  function exportToExcel() {
    if (filteredEnquiries.length === 0) {
      setToast({
        message: "No enquiries available to export.",
        type: "error",
      });
      return;
    }

    const exportData = filteredEnquiries.map((enquiry, index) => ({
      "S.No.": index + 1,
      "Student Name": enquiry.fullName,
      Email: enquiry.email,
      Phone: enquiry.phone || "",
      Course: enquiry.course || "",
      Subject: enquiry.subject || "",
      Message: enquiry.message || "",
      Status: enquiry.status,
      "Submission Date": enquiry.createdAt
        ? new Date(enquiry.createdAt).toLocaleString("en-IN")
        : "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Admission Enquiries");

    worksheet["!cols"] = [
      { wch: 8 },
      { wch: 25 },
      { wch: 30 },
      { wch: 16 },
      { wch: 22 },
      { wch: 25 },
      { wch: 40 },
      { wch: 15 },
      { wch: 22 },
    ];

    XLSX.writeFile(workbook, "admission-enquiries.xlsx");

    setToast({
      message: "Enquiries exported to Excel successfully.",
      type: "success",
    });
  }

  const dateFilteredEnquiries = enquiries.filter((enquiry) => {
    if (dateFilter === "ALL") return true;
    if (!enquiry.createdAt) return false;

    const enquiryDate = new Date(enquiry.createdAt);
    const now = new Date();

    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );

    if (dateFilter === "TODAY") {
      return enquiryDate >= startOfToday && enquiryDate <= now;
    }

    const days = dateFilter === "7_DAYS" ? 7 : 30;
    const startDate = new Date(now);
    startDate.setDate(now.getDate() - days);

    return enquiryDate >= startDate && enquiryDate <= now;
  });

  const filteredEnquiries = dateFilteredEnquiries.filter((enquiry) => {
    const query = search.toLowerCase();

    const matchesSearch =
      (enquiry.fullName ?? "").toLowerCase().includes(query) ||
      (enquiry.email ?? "").toLowerCase().includes(query) ||
      (enquiry.course ?? "").toLowerCase().includes(query) ||
      (enquiry.subject ?? "").toLowerCase().includes(query);

    const matchesStatus = filter === "ALL" || enquiry.status === filter;

    return matchesSearch && matchesStatus;
  });

  // const totalPages = Math.max(
  //   1,
  //   Math.ceil(filteredEnquiries.length / itemsPerPage),
  // );

  // const startIndex = (currentPage - 1) * itemsPerPage;

  // Total pages received from Spring Boot
  const totalPages = Math.max(1, backendTotalPages);

  // Calculate a valid current page
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const startIndex = (safeCurrentPage - 1) * itemsPerPage;

  const firstItem = pageEnquiries.length === 0 ? 0 : startIndex + 1;

  const lastItem = Math.min(startIndex + pageEnquiries.length, totalElements);

  const newCount = enquiries.filter((item) => item.status === "NEW").length;

  const contactedCount = enquiries.filter(
    (item) => item.status === "CONTACTED",
  ).length;

  const admittedCount = enquiries.filter(
    (item) => item.status === "ADMITTED",
  ).length;

  const conversionRate =
    enquiries.length === 0
      ? 0
      : Math.round((admittedCount / enquiries.length) * 100);

  const rejectedCount = enquiries.filter(
    (enquiry) => enquiry.status?.toUpperCase() === "REJECTED",
  ).length;

  async function handleLogout() {
    try {
      const csrfHeaders = await getCsrfHeaders();

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/admin/logout`,
        {
          method: "POST",
          credentials: "include",
          headers: {
            ...csrfHeaders,
          },
        },
      );

      if (!response.ok) {
        throw new Error("Logout failed. Please try again.");
      }

      router.replace("/admin/login");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to log out. Please try again.",
      );
    }
  }

  if (authChecking) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-600">Checking admin session...</p>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 top-4 z-50 flex items-center gap-3 rounded-xl px-4 py-3 shadow-lg ${
            toast.type === "success"
              ? "bg-green-600 text-white"
              : "bg-red-600 text-white"
          }`}
        >
          <span>{toast.message}</span>

          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-2 text-white/90 hover:text-white"
          >
            ×
          </button>
        </div>
      )}

      {deleteConfirmationId !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v4m0 4h.01M10.3 3.86L1.82 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.86a2 2 0 00-3.4 0z"
                />
              </svg>
            </div>

            <h2 className="text-xl font-bold text-gray-900">
              Delete Admission Enquiry?
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Are you sure you want to permanently delete this admission
              enquiry? This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirmationId(null)}
                disabled={deletingId !== null}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => deleteEnquiry(deleteConfirmationId)}
                disabled={deletingId !== null}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {deletingId === deleteConfirmationId
                  ? "Deleting..."
                  : "Confirm Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 bg-slate-950 p-6 text-white md:block">
          <h1 className="text-2xl font-bold">College Admin</h1>
          <p className="mt-2 text-sm text-slate-400">Management Portal</p>

          <nav className="mt-10 space-y-2">
            <div className="rounded-lg bg-blue-600 px-4 py-3 font-medium">
              Dashboard
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-300">
              Admission Enquiries
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-300">
              Contact Messages
            </div>
            <div className="rounded-lg px-4 py-3 text-slate-300">Settings</div>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              Logout
            </button>
          </nav>

          <p className="mt-12 text-xs text-slate-500">Admin Portal v1.0</p>
        </aside>

        <main className="min-w-0 flex-1 p-5 sm:p-8">
          <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Dashboard</h2>
              <p className="mt-2 text-sm text-gray-600">
                Manage admission enquiries and student leads.
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "10px 20px",
                backgroundColor: "#dc2626",
                color: "#ffffff",
                border: "1px solid #dc2626",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
                whiteSpace: "nowrap",
                minWidth: "100px",
                transition: "background-color 0.2s ease",
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.backgroundColor = "#b91c1c";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.backgroundColor = "#dc2626";
              }}
            >
              Logout
            </button>

            <div className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium">
              Administrator
            </div>
          </header>

          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <SummaryCard
              title="Total Enquiries"
              value={enquiries.length}
              description="All submitted enquiries"
            />
            <SummaryCard
              title="New Enquiries"
              value={newCount}
              description="Awaiting follow-up"
            />
            <SummaryCard
              title="Contacted"
              value={contactedCount}
              description="Follow-up started"
            />
            <SummaryCard
              title="Admitted"
              value={admittedCount}
              description="Marked as admitted"
            />
            <SummaryCard
              title="Rejected"
              value={rejectedCount}
              description="Marked as rejected"
            />
            <SummaryCard
              title="Admission Conversion"
              value={conversionRate}
              description="Percentage of enquiries admitted"
              suffix="%"
            />
          </section>

          <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <h3 className="text-xl font-bold">Admission Enquiries</h3>
              <p className="mt-1 text-sm text-gray-500">
                Search and review submitted enquiries.
              </p>
            </div>

            <button
              type="button"
              onClick={exportToExcel}
              className="inline-flex items-center justify-center gap-2 mb-4 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-300"
            >
              <FileSpreadsheet size={18} />
              Export Excel
            </button>

            <div className="mb-5 flex flex-col gap-3 sm:flex-row">
              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search name, email, or course..."
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder:text-gray-500 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />

              <select
                value={filter}
                onChange={(event) => {
                  setFilter(event.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="ALL">All statuses</option>
                <option value="NEW">New</option>
                <option value="CONTACTED">Contacted</option>
                <option value="ADMITTED">Admitted</option>
                <option value="REJECTED">Rejected</option>
              </select>

              <select
                value={dateFilter}
                onChange={(event) => {
                  setDateFilter(event.target.value);
                  setCurrentPage(1);
                }}
                className="rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-blue-600 focus:outline-none"
              >
                <option value="ALL">All time</option>
                <option value="TODAY">Today</option>
                <option value="7_DAYS">Last 7 days</option>
                <option value="30_DAYS">Last 30 days</option>
              </select>
            </div>
            {loading && (
              <p className="py-6 text-center text-gray-600">
                Loading enquiries...
              </p>
            )}

            {error && (
              <p role="alert" className="py-4 text-center text-red-600">
                {error}
              </p>
            )}
            {!loading && !error && (
              // Put your existing table container here.
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 bg-gray-50 text-gray-600">
                      <th className="px-4 py-3 font-semibold">Student</th>
                      <th className="px-4 py-3 font-semibold">Phone</th>
                      <th className="px-4 py-3 font-semibold">Course</th>
                      <th className="px-4 py-3 font-semibold">Date</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {pageLoading ? (
                      <tr>
                        <td colSpan={6} className="px-4 py-10 text-center">
                          <div className="flex items-center justify-center gap-3 text-gray-500">
                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"></span>
                            Loading enquiries...
                          </div>
                        </td>
                      </tr>
                    ) : pageEnquiries.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 py-10 text-center text-gray-500"
                        >
                          No enquiries match your filters.
                        </td>
                      </tr>
                    ) : (
                      pageEnquiries.map((enquiry) => (
                        <tr
                          key={enquiry.id}
                          className="border-b border-gray-100 hover:bg-gray-50"
                        >
                          <td className="px-4 py-4">
                            <button
                              type="button"
                              onClick={() => setSelectedEnquiry(enquiry)}
                              className="text-left font-semibold text-blue-700 hover:text-blue-900 hover:underline"
                            >
                              {enquiry.fullName}
                            </button>
                            <p className="mt-1 text-gray-500">
                              {enquiry.email}
                            </p>
                          </td>

                          <td className="px-4 py-4 text-gray-700">
                            {enquiry.phone || "—"}
                          </td>

                          <td className="px-4 py-4 text-gray-700">
                            {enquiry.course ||
                              enquiry.subject ||
                              "General Enquiry"}
                          </td>

                          <td className="px-4 py-4 text-gray-700">
                            {enquiry.createdAt
                              ? new Date(enquiry.createdAt).toLocaleDateString(
                                  "en-IN",
                                )
                              : "—"}
                          </td>

                          <td className="px-4 py-4">
                            <select
                              value={enquiry.status}
                              onChange={(event) =>
                                updateEnquiryStatus(
                                  enquiry.id,
                                  event.target.value,
                                )
                              }
                              aria-label={`Update status for ${enquiry.fullName}`}
                              className={`rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-200 ${
                                statusStyles[enquiry.status] ??
                                "bg-gray-100 text-gray-800"
                              }`}
                            >
                              <option value="NEW">New</option>
                              <option value="CONTACTED">Contacted</option>
                              <option value="ADMITTED">Admitted</option>
                              <option value="REJECTED">Rejected</option>
                            </select>
                          </td>

                          <td className="px-4 py-4">
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteConfirmationId(enquiry.id)
                              }
                              disabled={deletingId !== null}
                              className="rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-300"
                            >
                              {deletingId === enquiry.id
                                ? "Deleting..."
                                : "Delete"}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
                <div className="mt-4 flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600">
                    <span>
                      Showing{" "}
                      <span className="font-semibold text-gray-900">
                        {firstItem}-{lastItem}
                      </span>{" "}
                      of{" "}
                      <span className="font-semibold text-gray-900">
                        {totalElements}
                      </span>{" "}
                      enquiries
                    </span>

                    <label className="flex items-center gap-2">
                      <span>Rows:</span>

                      <select
                        value={itemsPerPage}
                        onChange={(event) => {
                          setItemsPerPage(Number(event.target.value));
                          setCurrentPage(1);
                        }}
                        className="rounded-lg border border-gray-300 bg-white px-2 py-1.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                      </select>
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPage((page) => Math.max(1, page - 1))
                      }
                      disabled={currentPage === 1 || pageLoading}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    <span className="min-w-24 text-center text-sm text-gray-600">
                      Page {safeCurrentPage} of {totalPages}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setCurrentPage((page) => Math.min(totalPages, page + 1))
                      }
                      disabled={currentPage >= totalPages || pageLoading}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            )}

            <p className="mt-4 text-sm text-gray-500">
              Showing {pageEnquiries.length} records on this page out of{" "}
              {totalElements} enquiries
            </p>
          </section>

          {selectedEnquiry && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
              onClick={() => setSelectedEnquiry(null)}
            >
              <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="enquiry-modal-title"
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      id="enquiry-modal-title"
                      className="text-2xl font-bold text-gray-900"
                    >
                      Enquiry Details
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Enquiry ID: #{selectedEnquiry.id}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedEnquiry(null)}
                    aria-label="Close enquiry details"
                    className="rounded-lg px-3 py-2 text-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                  >
                    ×
                  </button>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <DetailItem
                    label="Full Name"
                    value={selectedEnquiry.fullName}
                  />
                  <DetailItem
                    label="Email Address"
                    value={selectedEnquiry.email}
                  />
                  <DetailItem
                    label="Phone Number"
                    value={selectedEnquiry.phone}
                  />
                  <DetailItem label="Course" value={selectedEnquiry.course} />
                  <DetailItem
                    label="Enquiry Subject"
                    value={selectedEnquiry.subject}
                  />
                  <DetailItem label="Status" value={selectedEnquiry.status} />
                  <DetailItem
                    label="Submitted On"
                    value={
                      selectedEnquiry.createdAt
                        ? new Date(selectedEnquiry.createdAt).toLocaleString(
                            "en-IN",
                          )
                        : null
                    }
                  />
                </div>

                <div className="mt-6">
                  <p className="text-sm font-semibold text-gray-700">Message</p>
                  <p className="mt-2 whitespace-pre-wrap break-words rounded-lg bg-gray-50 p-4 text-sm leading-6 text-gray-800">
                    {selectedEnquiry.message || "No message provided."}
                  </p>
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedEnquiry(null)}
                    className="rounded-lg bg-blue-700 px-5 py-2.5 font-semibold text-white hover:bg-blue-800"
                  >
                    Close
                  </button>
                </div>
              </section>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function DetailItem({
  label,
  value,
}: {
  label: string;
  value: string | null | undefined;
}) {
  return (
    <div>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold text-gray-900">
        {value || "Not provided"}
      </p>
    </div>
  );
}

function SummaryCard({
  title,
  value,
  description,
  suffix = "",
}: {
  title: string;
  value: number;
  description: string;
  suffix?: string;
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-gray-600">{title}</p>
      <p className="mt-3 text-3xl font-bold text-gray-900">
        {value}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-gray-500">{description}</p>
    </div>
  );
}

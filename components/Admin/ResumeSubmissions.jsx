"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  Download,
  Trash2,
  Filter,
  ChevronLeft,
  ChevronRight,
  Star,
  Eye,
} from "lucide-react";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import AdminModal from "@/components/ui/AdminModal";
import { formatDate } from "@/utils/dateUtils";
import { resumeExtension } from "@/lib/resumeFile";

const PDFModal = dynamic(() => import("@/components/ui/PDFModal"), {
  ssr: false,
});

const ITEMS_PER_PAGE = 10;

const ResumeSubmissions = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRole, setSelectedRole] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState("all");
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [modal, setModal] = useState({
    isOpen: false,
    id: null,
    isLoading: false,
  });

  const roles = [
    "UI/UX Designers",
    "Software Developers",
    "Graphics Designers",
    "Video Editors",
    "Branding Strategist",
    "Social Media Managers",
    "Content Strategists",
    "S.E.O Executives",
    "Wix Developers",
    "Shopify Developers",
  ];

  useEffect(() => {
    fetchApplications();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedRole, view]);

  const fetchApplications = async () => {
    try {
      const res = await fetch("/api/careers/apply");
      if (res.ok) {
        const data = await res.json();
        setApplications(data);
      }
    } catch (error) {
      console.error("Failed to fetch applications", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (url, fileName) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      const nameWithoutExt = fileName.replace(/\.[^/.]+$/, "");
      // fileName comes from the applicant: never save with any other extension
      link.download = `${nameWithoutExt}.${resumeExtension(fileName) || "pdf"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Download failed:", error);
      window.open(url, "_blank");
    }
  };

  const toggleShortlist = async (app) => {
    const shortlisted = !app.shortlisted;
    setError("");
    try {
      const res = await fetch(`/api/careers/apply/${app.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shortlisted }),
      });
      if (!res.ok) {
        setError(
          res.status === 401
            ? "Session expired. Log in again to change the shortlist."
            : "Could not update the shortlist.",
        );
        return;
      }
      setApplications((prev) =>
        prev.map((a) => (a.id === app.id ? { ...a, shortlisted } : a)),
      );
    } catch (error) {
      console.error("Shortlist failed", error);
      setError("Could not update the shortlist.");
    }
  };

  const handleDelete = async () => {
    setModal((prev) => ({ ...prev, isLoading: true }));
    try {
      const res = await fetch(`/api/careers/apply/${modal.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        await fetchApplications();
      }
    } catch (error) {
      console.error("Delete failed", error);
    } finally {
      setModal({ isOpen: false, id: null, isLoading: false });
    }
  };

  const shortlistedCount = applications.filter((a) => a.shortlisted).length;
  const filteredApplications = applications.filter(
    (app) =>
      (selectedRole === "all" || app.role === selectedRole) &&
      (view === "all" || app.shortlisted),
  );

  const totalPages = Math.ceil(filteredApplications.length / ITEMS_PER_PAGE);
  const page = Math.min(currentPage, Math.max(totalPages, 1));
  const paginatedApplications = filteredApplications.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  const renderPagination = () => {
    if (totalPages <= 1) return null;
    return (
      <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-lg p-4 mt-4">
        <p className="text-sm text-zinc-400">
          Page {page} of {totalPages}
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="p-2 rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter(
              (n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1,
            )
            .reduce((acc, page, idx, arr) => {
              if (idx > 0 && page - arr[idx - 1] > 1) acc.push("...");
              acc.push(page);
              return acc;
            }, [])
            .map((n, idx) =>
              n === "..." ? (
                <span key={`dots-${idx}`} className="text-zinc-500 px-1">
                  ...
                </span>
              ) : (
                <button
                  key={n}
                  onClick={() => setCurrentPage(n)}
                  className={`w-8 h-8 rounded-lg text-sm transition-colors ${
                    page === n
                      ? "bg-purple-600 text-white"
                      : "border border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                  }`}
                >
                  {n}
                </button>
              ),
            )}
          <button
            onClick={() => setCurrentPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-lg border border-zinc-700 text-zinc-300 hover:bg-zinc-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminModal
        isOpen={modal.isOpen}
        onClose={() => setModal({ isOpen: false, id: null, isLoading: false })}
        title="Delete Application"
        message="Are you sure you want to delete this resume submission? This action cannot be undone."
        type="danger"
        onConfirm={handleDelete}
        confirmText="Delete"
        isLoading={modal.isLoading}
      />
      <div>
        <h2 className="text-2xl lg:text-3xl font-bold text-white mb-2">
          Career Applications
        </h2>
        <p className="text-sm lg:text-base text-zinc-400">
          View and manage resume submissions ({applications.length} total)
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}

      <PDFModal
        isOpen={!!preview}
        onClose={() => setPreview(null)}
        pdfUrl={preview?.resumeUrl}
        title={preview && `${preview.firstName} ${preview.lastName}`}
      />

      <div className="flex gap-2">
        {[
          ["all", `All (${applications.length})`],
          ["shortlisted", `Shortlisted (${shortlistedCount})`],
        ].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setView(id)}
            aria-pressed={view === id}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${
              view === id
                ? "bg-purple-600 text-white"
                : "border border-zinc-700 text-zinc-300 hover:bg-zinc-800"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {applications.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 text-sm bg-zinc-900 border border-zinc-800 rounded-lg p-4">
          <Filter className="w-5 h-5 text-zinc-400" />
          <label className="text-sm font-medium text-zinc-300">
            Filter by Role:
          </label>
          <div className="relative">
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="bg-zinc-800 border border-zinc-700 rounded-lg pl-4 pr-10 py-2 text-white focus:outline-none focus:border-purple-500/50 transition-colors appearance-none cursor-pointer"
            >
              <option value="all">All Roles</option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg
                className="w-4 h-4 text-zinc-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
          <span className="ml-auto text-sm text-zinc-400">
            Showing {filteredApplications.length} of {applications.length}
          </span>
        </div>
      )}

      {filteredApplications.length === 0 ? (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-12 text-center">
          <p className="text-zinc-400">
            {applications.length === 0
              ? "No applications yet"
              : view === "shortlisted"
                ? "No shortlisted resumes. Use the star on a row to add one."
                : "No applications for this role"}
          </p>
        </div>
      ) : (
        <>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm xl:text-base">
                <thead className="bg-zinc-950 border-b border-zinc-800">
                  <tr>
                    <th className="text-left px-3 xl:px-6 py-4 font-semibold text-zinc-300">
                      Applicant
                    </th>
                    <th className="text-left px-3 xl:px-6 py-4 font-semibold text-zinc-300">
                      Role
                    </th>
                    <th className="text-left px-3 xl:px-6 py-4 font-semibold text-zinc-300">
                      Submitted
                    </th>
                    <th className="text-left px-3 xl:px-6 py-4 font-semibold text-zinc-300">
                      Resume
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {paginatedApplications.map((app) => (
                    <tr
                      key={app.id}
                      className="hover:bg-zinc-800/50 transition-colors"
                    >
                      <td className="px-3 xl:px-6 py-4">
                        <p className="min-w-44 text-white">
                          {app.firstName} {app.lastName}
                        </p>
                        <p className="text-xs xl:text-sm text-zinc-400 break-all">
                          {app.email}
                        </p>
                      </td>
                      <td className="px-3 xl:px-6 py-4 text-zinc-400">
                        {app.role ? (
                          <span className="inline-block whitespace-nowrap px-2 py-1 bg-indigo-500/20 text-indigo-400 rounded-lg text-xs">
                            {app.role}
                          </span>
                        ) : (
                          <span className="text-zinc-500">Not specified</span>
                        )}
                      </td>
                      <td className="px-3 xl:px-6 py-4 text-zinc-400 whitespace-nowrap">
                        {formatDate(app.submittedAt)}
                      </td>
                      <td className="px-3 xl:px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => toggleShortlist(app)}
                            aria-pressed={!!app.shortlisted}
                            aria-label="Shortlist"
                            title={
                              app.shortlisted
                                ? "Remove from shortlist"
                                : "Shortlist"
                            }
                            className={`p-2 rounded-lg transition-colors ${
                              app.shortlisted
                                ? "bg-amber-500/20 text-amber-400"
                                : "text-zinc-500 hover:bg-zinc-800 hover:text-amber-400"
                            }`}
                          >
                            <Star
                              className="w-4 h-4"
                              fill={app.shortlisted ? "currentColor" : "none"}
                            />
                          </button>
                          <button
                            onClick={() => setPreview(app)}
                            aria-label="View resume"
                            title="View"
                            className={`inline-flex items-center gap-2 p-2 xl:px-3 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg transition-colors text-sm ${
                              resumeExtension(app.fileName) === "pdf"
                                ? ""
                                : "invisible"
                            }`}
                          >
                            <Eye className="w-4 h-4" />
                            <span className="hidden xl:inline">View</span>
                          </button>
                          <button
                            onClick={() =>
                              handleDownload(app.resumeUrl, app.fileName)
                            }
                            aria-label="Download resume"
                            title="Download"
                            className="inline-flex items-center gap-2 p-2 xl:px-3 bg-purple-600/20 hover:bg-purple-600/30 text-purple-400 rounded-lg transition-colors text-sm"
                          >
                            <Download className="w-4 h-4" />
                            <span className="hidden xl:inline">Download</span>
                          </button>
                          <button
                            onClick={() =>
                              setModal({
                                isOpen: true,
                                id: app.id,
                                isLoading: false,
                              })
                            }
                            aria-label="Delete application"
                            className="inline-flex items-center p-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 rounded-lg transition-colors text-sm"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {renderPagination()}
        </>
      )}
    </div>
  );
};

export default ResumeSubmissions;

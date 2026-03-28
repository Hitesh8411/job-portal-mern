import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getJobById, applyForJob } from "../api/jobs";

const TYPE_COLORS = {
  "Full-time": "bg-emerald-100 text-emerald-700",
  "Remote": "bg-blue-100 text-blue-700",
  "Part-time": "bg-amber-100 text-amber-700",
};

function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [applied, setApplied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [applyLoading, setApplyLoading] = useState(false);
  const [error, setError] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    getJobById(id)
      .then(data => { setJob(data); setLoading(false); })
      .catch(() => { setLoading(false); });
  }, [id]);

  const handleApply = async () => {
    setApplyLoading(true);
    setError("");
    const token = localStorage.getItem("token");
    try {
      await applyForJob({ jobId: id, coverLetter }, token);
      setApplied(true);
    } catch (err) {
      setError(err.response?.data?.message || "Application failed");
    } finally {
      setApplyLoading(false);
    }
  };

  if (loading) return (
    <div className="max-w-3xl mx-auto px-4 py-10 animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-2/3 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/3 mb-8"></div>
      <div className="space-y-3">
        <div className="h-4 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded w-4/6"></div>
      </div>
    </div>
  );

  if (!job) return (
    <div className="text-center py-20 text-gray-500">
      <p className="text-xl font-semibold">Job not found</p>
      <Link to="/" className="text-primary-600 hover:underline text-sm mt-2 inline-block">← Back to listings</Link>
    </div>
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 mb-6 transition-colors">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        Back to all jobs
      </Link>

      {/* Job Header Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-emerald-400 flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
              {job.company?.charAt(0)}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{job.title}</h1>
              <p className="text-gray-500 mt-0.5">{job.company}</p>
            </div>
          </div>
          <span className={`text-sm font-medium px-3 py-1.5 rounded-full ${TYPE_COLORS[job.type] || "bg-gray-100 text-gray-600"}`}>
            {job.type}
          </span>
        </div>

        {/* Meta info */}
        <div className="flex flex-wrap gap-5 mt-6 text-sm text-gray-500">
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            {job.location}
          </span>
          {job.salary && (
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              ₹{job.salary}
            </span>
          )}
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            {new Date(job.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h2>
        <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{job.description}</p>
      </div>

      {/* Apply Section */}
      {!user && (
        <div className="bg-gradient-to-r from-primary-50 to-emerald-50 border border-primary-100 rounded-2xl p-6 text-center">
          <p className="text-gray-700 font-medium mb-3">Want to apply for this job?</p>
          <Link to="/login" className="btn-primary inline-block">Login to Apply</Link>
        </div>
      )}

      {user?.role === "employer" && (
        <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center text-gray-500">
          <p>You're logged in as an employer. Switch to a seeker account to apply.</p>
        </div>
      )}

      {user?.role === "seeker" && !applied && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Apply for this Position</h2>
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">{error}</div>
          )}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Cover Letter (optional)</label>
            <textarea
              ref={textareaRef}
              id="cover-letter"
              rows={5}
              placeholder="Tell the employer why you're a great fit for this role..."
              value={coverLetter}
              onChange={e => setCoverLetter(e.target.value)}
              className="input-field resize-none"
            />
          </div>
          <button
            id="apply-btn"
            onClick={handleApply}
            disabled={applyLoading}
            className="btn-primary w-full"
          >
            {applyLoading ? "Submitting..." : "Apply Now"}
          </button>
        </div>
      )}

      {applied && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center">
          <p className="text-2xl mb-2">🎉</p>
          <p className="text-emerald-700 font-semibold text-lg">Application Submitted!</p>
          <p className="text-emerald-600 text-sm mt-1">The employer will review your application soon. Check your dashboard for updates.</p>
          <Link to="/dashboard" className="inline-block mt-4 text-sm text-primary-600 hover:underline font-medium">View My Applications →</Link>
        </div>
      )}
    </div>
  );
}

export default JobDetail;

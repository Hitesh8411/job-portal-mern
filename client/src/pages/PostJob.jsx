import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postJob } from "../api/jobs";

function PostJob() {
  const [form, setForm] = useState({
    title: "", company: "", location: "",
    salary: "", description: "", type: "Full-time"
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Job title is required";
    if (!form.company.trim()) newErrors.company = "Company name is required";
    if (!form.location.trim()) newErrors.location = "Location is required";
    if (!form.description || form.description.length < 20)
      newErrors.description = "Description must be at least 20 characters";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      await postJob(form, token);
      setSuccess(true);
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to post job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Post a New Job</h1>
        <p className="text-gray-500 text-sm mt-1">Fill in the details to attract the right candidates</p>
      </div>

      {success && (
        <div className="mb-6 flex items-center gap-2 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl px-4 py-3 font-medium">
          ✅ Job posted successfully! Redirecting to dashboard...
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Job Title *</label>
              <input name="title" id="job-title" placeholder="e.g. Frontend Developer"
                value={form.title} onChange={handleChange}
                className={`input-field ${errors.title ? "border-red-300 ring-red-200" : ""}`} />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Company *</label>
              <input name="company" id="job-company" placeholder="e.g. TechCorp"
                value={form.company} onChange={handleChange}
                className={`input-field ${errors.company ? "border-red-300" : ""}`} />
              {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Location *</label>
              <input name="location" id="job-location" placeholder="e.g. Bangalore / Remote"
                value={form.location} onChange={handleChange}
                className={`input-field ${errors.location ? "border-red-300" : ""}`} />
              {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Salary (optional)</label>
              <input name="salary" id="job-salary" placeholder="e.g. 6-8 LPA"
                value={form.salary} onChange={handleChange} className="input-field" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Job Type</label>
            <div className="flex gap-3">
              {["Full-time", "Part-time", "Remote"].map(t => (
                <label key={t} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border cursor-pointer transition-colors text-sm font-medium
                  ${form.type === t ? "border-primary-500 bg-primary-50 text-primary-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}>
                  <input type="radio" name="type" value={t} checked={form.type === t} onChange={handleChange} className="sr-only" />
                  {t}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Job Description *</label>
            <textarea name="description" id="job-description" rows={5}
              placeholder="Describe the role, responsibilities, and requirements..."
              value={form.description} onChange={handleChange}
              className={`input-field resize-none ${errors.description ? "border-red-300" : ""}`} />
            <div className="flex items-center justify-between mt-1">
              {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}
              <p className={`text-xs ml-auto ${form.description.length < 20 ? "text-gray-400" : "text-emerald-500"}`}>
                {form.description.length} chars
              </p>
            </div>
          </div>

          <button type="submit" id="post-job-submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Posting..." : "Post Job"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;

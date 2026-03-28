import { useState, useEffect } from "react";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import { getAllJobs } from "../api/jobs";
import { Link } from "react-router-dom";

const STATS = [
  { label: "Active Jobs", value: "1,524+" },
  { label: "Companies Hiring", value: "320+" },
  { label: "Candidates Placed", value: "8,900+" },
];

function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("");

  useEffect(() => {
    getAllJobs()
      .then(data => { setJobs(data); setLoading(false); })
      .catch(() => { setError("Failed to load jobs"); setLoading(false); });
  }, []);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "" || job.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-primary-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm text-emerald-300 mb-6">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            1,524+ jobs available now
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold mb-5 leading-tight">
            Find Your
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300"> Dream Job</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl mb-10 max-w-xl mx-auto">
            Connect with top companies. Discover opportunities that match your skills and ambitions.
          </p>
          <SearchBar
            onSearch={(val) => setSearchTerm(val)}
            onFilter={(val) => setFilterType(val)}
          />
          {/* Stats Row */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {STATS.map(s => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold text-white">{s.value}</p>
                <p className="text-gray-400 text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Latest Jobs</h2>
            <p className="text-gray-500 text-sm mt-1">Here's the most recent jobs listed</p>
          </div>
          {!loading && (
            <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
              {filteredJobs.length} result{filteredJobs.length !== 1 && "s"}
            </span>
          )}
        </div>

        {loading && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-5 h-32 animate-pulse">
                <div className="flex gap-3 items-center mb-4">
                  <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
                <div className="h-3 bg-gray-200 rounded w-1/3"></div>
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="text-center py-16 text-red-500">
            <p className="text-lg font-medium">{error}</p>
            <p className="text-sm text-gray-400 mt-1">Make sure the backend server is running on port 5000.</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {filteredJobs.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <svg className="w-12 h-12 mx-auto mb-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <p className="text-lg font-medium">No jobs found</p>
                <p className="text-sm mt-1">Try a different search term or filter.</p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredJobs.map(job => <JobCard key={job._id} {...job} />)}
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default Home;

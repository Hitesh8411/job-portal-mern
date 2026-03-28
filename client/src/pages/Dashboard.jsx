import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { getEmployerJobs, getSeekerApplications } from "../api/jobs";
import { Link } from "react-router-dom";

const STATUS_COLORS = {
  pending: "bg-amber-100 text-amber-700",
  reviewed: "bg-blue-100 text-blue-700",
  rejected: "bg-red-100 text-red-700",
};

function Dashboard() {
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = user.role === "employer"
      ? () => getEmployerJobs(token)
      : () => getSeekerApplications(token);

    fetchData()
      .then(res => { setData(res); setLoading(false); })
      .catch(() => setLoading(false));
  }, [user.role]);

  const totalApps = user.role === "employer"
    ? data.reduce((sum, j) => sum + (j.applicationCount || 0), 0)
    : data.length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, {user.name} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            <span className="capitalize">{user.role}</span> Dashboard
          </p>
        </div>
        {user.role === "employer" && (
          <Link to="/post-job" className="btn-primary">+ Post a Job</Link>
        )}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-sm text-gray-500 mb-1">{user.role === "employer" ? "Jobs Posted" : "Applications"}</p>
          <p className="text-3xl font-bold text-gray-900">{loading ? "—" : data.length}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <p className="text-sm text-gray-500 mb-1">{user.role === "employer" ? "Total Applications" : "Pending"}</p>
          <p className="text-3xl font-bold text-gray-900">
            {loading ? "—" : user.role === "employer"
              ? totalApps
              : data.filter(a => a.status === "pending").length
            }
          </p>
        </div>
        <div className="bg-gradient-to-br from-primary-500 to-emerald-500 rounded-xl p-5 col-span-2 sm:col-span-1">
          <p className="text-sm text-primary-100 mb-1">Profile Role</p>
          <p className="text-2xl font-bold text-white capitalize">{user.role}</p>
          <p className="text-primary-100 text-xs mt-1 truncate">{user.name}</p>
        </div>
      </div>

      {/* Main Content */}
      {loading ? (
        <div className="space-y-3">
          {[1,2,3].map(i => (
            <div key={i} className="bg-white rounded-xl border border-gray-100 p-5 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/3"></div>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Employer View */}
          {user.role === "employer" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900">Your Posted Jobs ({data.length})</h2>
              </div>
              {data.length === 0 ? (
                <div className="py-16 text-center text-gray-400">
                  <p className="text-lg font-medium">No jobs posted yet</p>
                  <Link to="/post-job" className="text-primary-600 text-sm hover:underline mt-1 inline-block">Post your first job →</Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {data.map(job => (
                    <div key={job._id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                      <div>
                        <p className="font-medium text-gray-900">{job.title}</p>
                        <p className="text-sm text-gray-500">{job.company} · {job.location}</p>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-gray-500">
                          <span className="font-bold text-gray-900">{job.applicationCount}</span> applicants
                        </span>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium bg-primary-50 text-primary-700`}>
                          {job.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Seeker View */}
          {user.role === "seeker" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-semibold text-gray-900">Your Applications ({data.length})</h2>
              </div>
              {data.length === 0 ? (
                <div className="py-16 text-center text-gray-400">
                  <p className="text-lg font-medium">No applications yet</p>
                  <Link to="/" className="text-primary-600 text-sm hover:underline mt-1 inline-block">Browse jobs →</Link>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {data.map(app => (
                    <Link to={`/jobs/${app.job?._id}`} key={app._id} className="block px-6 py-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{app.job?.title}</p>
                          <p className="text-sm text-gray-500">{app.job?.company} · {app.job?.location}</p>
                        </div>
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${STATUS_COLORS[app.status] || "bg-gray-100 text-gray-600"}`}>
                          {app.status}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Dashboard;

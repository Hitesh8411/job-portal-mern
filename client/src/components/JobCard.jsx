import { Link } from "react-router-dom";

const TYPE_COLORS = {
  "Full-time": "bg-emerald-100 text-emerald-700",
  "Remote": "bg-blue-100 text-blue-700",
  "Part-time": "bg-amber-100 text-amber-700",
};

function JobCard({ title, company, location, salary, type, _id }) {
  return (
    <Link to={`/jobs/${_id}`} className="block group">
      <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-primary-200 transition-all duration-200 group-hover:-translate-y-0.5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Company Logo Placeholder */}
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-emerald-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
              {company?.charAt(0)}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-1">{title}</h3>
              <p className="text-sm text-gray-500">{company}</p>
            </div>
          </div>
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${TYPE_COLORS[type] || "bg-gray-100 text-gray-600"}`}>
            {type}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between text-sm">
          <div className="flex items-center gap-3 text-gray-500">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {location}
            </span>
            {salary && (
              <span className="flex items-center gap-1 font-medium text-gray-700">
                <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                ₹{salary}
              </span>
            )}
          </div>
          <span className="text-primary-600 font-medium text-xs group-hover:underline">View Details →</span>
        </div>
      </div>
    </Link>
  );
}

export default JobCard;
import { useState, useEffect } from "react";
import JobCard from "../components/JobCard";
import { getAllJobs } from "../api/jobs";

function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllJobs().then(data => {
      setJobs(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Loading jobs...</p>;

  return (
    <div>
      <h1>Available Jobs</h1>
      {jobs.map(job => (
        <JobCard key={job._id} {...job} />
      ))}
    </div>
  );
}

export default Home;
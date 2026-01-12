import { useEffect, useState } from "react";

function JobList() {
  const [jobs, setJobs] = useState([]);

  // Fetch jobs from backend
  const loadJobs = async () => {
    try {
      const res = await fetch("http://localhost:5000/jobs");
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error("Error loading jobs", err);
    }
  };

  // Load jobs when component mounts
  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <div>
      <h3>Available Jobs</h3>

      {jobs.length === 0 && <p>No jobs available</p>}

      {jobs.map((job) => (
        <div
          key={job._id}
          className="job-card"
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "6px"
          }}
        >
          <h4>{job.title}</h4>
          <p>
            <strong>{job.company}</strong> — {job.location}
          </p>

          {job.link && (
            <a
              href={job.link}
              target="_blank"
              rel="noreferrer"
              style={{ color: "#0a66c2", fontWeight: "bold" }}
            >
              Apply Now
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

export default JobList;

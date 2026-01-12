import { useState } from "react";
import api from "../api";

function AddJob() {
  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    applyLink: ""
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const submitJob = async (e) => {
    e.preventDefault();
    await api.post("/api/jobs", job);
    alert("Job added successfully");
    setJob({ title: "", company: "", location: "", applyLink: "" });
  };

  return (
    <form onSubmit={submitJob}>
      <h2>Add Job</h2>

      <input
        name="title"
        placeholder="Job Title"
        value={job.title}
        onChange={handleChange}
      />

      <input
        name="company"
        placeholder="Company"
        value={job.company}
        onChange={handleChange}
      />

      <input
        name="location"
        placeholder="Location"
        value={job.location}
        onChange={handleChange}
      />

      <input
        name="applyLink"
        placeholder="Apply Link"
        value={job.applyLink}
        onChange={handleChange}
      />

      <button type="submit">Post Job</button>
    </form>
  );
}

export default AddJob;

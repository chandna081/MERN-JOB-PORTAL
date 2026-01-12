import { useState, useEffect } from "react";
import api from "./api";
import JobList from "./components/JobList";

function App() {
  const [isRegister, setIsRegister] = useState(false);
  const [user, setUser] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "seeker",
  });

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    link: "",
  });

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const jobChange = (e) =>
    setJob({ ...job, [e.target.name]: e.target.value });

  // AUTH (LOGIN / REGISTER)
  const submitAuth = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(
        isRegister ? "/register" : "/login",
        form
      );

      if (!isRegister) {
        setUser(res.data);
      } else {
        alert("Registered successfully");
        setIsRegister(false);
      }
    } catch (err) {
      alert("Authentication failed");
      console.error(err);
    }
  };

  // POST JOB
  const postJob = async (e) => {
    e.preventDefault();
    try {
      await api.post("/jobs", job);
      alert("Job Posted");
    } catch (err) {
      alert("Failed to post job");
    }
  };

  /* ================= AUTH PAGE ================= */
  if (!user) {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <form onSubmit={submitAuth}>
          <h2>{isRegister ? "Register" : "Login"}</h2>

          {isRegister && (
            <input
              name="name"
              placeholder="Name"
              onChange={change}
              required
            />
          )}

          <input
            name="email"
            placeholder="Email"
            onChange={change}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={change}
            required
          />

          {isRegister && (
            <select name="role" onChange={change}>
              <option value="seeker">Job Seeker</option>
              <option value="recruiter">Recruiter</option>
            </select>
          )}

          <button type="submit">
            {isRegister ? "Register" : "Login"}
          </button>

          <p
            style={{ cursor: "pointer", color: "blue" }}
            onClick={() => setIsRegister(!isRegister)}
          >
            {isRegister ? "Go to Login" : "Go to Register"}
          </p>
        </form>
      </div>
    );
  }

  /* ================= DASHBOARD ================= */
  return (
    <div className="dashboard">
      <div className="sidebar">
        <h3>Job Portal</h3>
        <p>{user.name}</p>
        <p>{user.role}</p>
      </div>

      <div className="content">
        {user.role === "recruiter" && (
          <form onSubmit={postJob}>
            <h3>Post Job</h3>
            <input name="title" placeholder="Job Title" onChange={jobChange} />
            <input
              name="company"
              placeholder="Company"
              onChange={jobChange}
            />
            <input
              name="location"
              placeholder="Location"
              onChange={jobChange}
            />
            <input name="link" placeholder="Apply Link" onChange={jobChange} />
            <button type="submit">Post</button>
          </form>
        )}

        <JobList />
      </div>
    </div>
  );
}

export default App;

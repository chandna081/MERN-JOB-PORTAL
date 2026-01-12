import { useState } from "react";
import api from "../api";
import "./Auth.css";

function Auth({ setUser }) {
  const [isRegister, setIsRegister] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "seeker",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const submit = async (e) => {
    e.preventDefault();

    try {
      if (isRegister) {
        // REGISTER
        await api.post("/api/auth/register", form);
        alert("Registered successfully. Please login.");
        setIsRegister(false);
      } else {
        // LOGIN
        const res = await api.post("/api/auth/login", {
          email: form.email,
          password: form.password,
        });
        setUser(res.data);
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Request failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>{isRegister ? "Register" : "Login"}</h2>

        <form onSubmit={submit}>
          {isRegister && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {isRegister && (
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="seeker">Job Seeker</option>
              <option value="recruiter">Recruiter</option>
            </select>
          )}

          <button type="submit">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p className="toggle-text">
          {isRegister ? (
            <>
              Already have an account?{" "}
              <span onClick={() => setIsRegister(false)}>Login</span>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <span onClick={() => setIsRegister(true)}>Register</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default Auth;

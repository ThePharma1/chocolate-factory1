import React, { useState } from "react";

/*
  Full-page Login / Signup component.
  Props:
    onLogin(email, pass) -> can return { ok: true } or a Promise resolving to that shape
    onSignup(email, pass, role) -> same as above
    back() -> navigate back
*/

export default function AuthPage({ onLogin, onSignup, back }) {
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedPass = password.trim();

    if (!trimmedEmail || !trimmedPass) {
      return alert("Please fill both email and password.");
    }

    try {
      if (mode === "login") {
        const res = await Promise.resolve(onLogin(trimmedEmail, trimmedPass));
        if (!res || !res.ok) return alert("Login failed.");
      } else {
        const res = await Promise.resolve(onSignup(trimmedEmail, trimmedPass, role));
        if (!res || !res.ok) return alert("Signup failed.");
      }
    } catch (err) {
      console.error("Auth error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 70px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fff8f2",
      }}
    >
      <div
        style={{
          width: 420,
          padding: 28,
          borderRadius: 12,
          background: "#fff",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        }}
      >
        <h2 style={{ marginTop: 0, textAlign: "center" }}>
          {mode === "login" ? "Login" : "Create Account"}
        </h2>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #e6e6e6" }}
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            type="password"
            style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #e6e6e6" }}
          />

          {mode === "signup" && (
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={{ padding: "10px 12px", borderRadius: 8 }}
            >
              <option value="customer">Customer</option>
              <option value="worker">Worker</option>
            </select>
          )}

          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 6 }}>
            <button type="submit" className="add-btn" style={{ padding: "10px 16px" }}>
              {mode === "login" ? "Login" : "Sign up"}
            </button>

            <button type="button" onClick={back} className="back-btn" style={{ padding: "10px 16px" }}>
              Back
            </button>
          </div>
        </form>

        <p style={{ textAlign: "center", marginTop: 12 }}>
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <span
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            style={{ color: "#4e342e", cursor: "pointer", fontWeight: 600 }}
          >
            {mode === "login" ? "Sign up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../components/AuthProvider";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!form.email.trim() || !form.password) {
      setError("Email and password are required.");
      return;
    }

    setSubmitting(true);

    try {
      const data = await login(form);
      setSuccess("Login successful. Opening your dashboard...");

      const role = data.user?.role;

      if (role === "admin") {
        router.push("/dashboard/admin");
      } else if (role === "doctor") {
        router.push("/dashboard/doctor");
      } else {
        router.push("/dashboard");
      }
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-card">
      <p className="eyebrow">Welcome back</p>
      <h1>Log in to CareSync</h1>
      <p className="muted">
        New here? <Link href="/register">Create an account</Link>
      </p>

      <form onSubmit={handleSubmit} className="form" noValidate>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={updateField}
            placeholder="you@email.com"
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            value={form.password}
            onChange={updateField}
            placeholder="Your password"
          />
        </label>

        {error ? <p className="message message-error">{error}</p> : null}
        {success ? <p className="message message-success">{success}</p> : null}

        <button
          type="submit"
          className="button button-primary"
          disabled={submitting}
        >
          {submitting ? "Signing in..." : "Log in"}
        </button>
      </form>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../components/AuthProvider";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      return "Name, email, and phone are required.";
    }
    if (!form.email.includes("@")) {
      return "Enter a valid email address.";
    }
    if (!form.password) {
      return "Password is required.";
    }
    if (form.password.length < 6) {
      return "Password must contain at least 6 characters.";
    }
    if (form.password !== form.confirmPassword) {
      return "Password and confirm password must match.";
    }
    return "";
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      await register(form);
      setSuccess("Registration successful. Opening your dashboard...");
      router.push("/dashboard");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-card">
      <p className="eyebrow">New patient</p>
      <h1>Create your CareSync account</h1>
      <p className="muted">
        Already registered? <Link href="/login">Log in</Link>
      </p>

      <form onSubmit={handleSubmit} className="form" noValidate>
        <label>
          Full name
          <input
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={updateField}
            placeholder="Jordan Lee"
          />
        </label>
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
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={updateField}
            placeholder="01700000000"
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={updateField}
            placeholder="At least 6 characters"
          />
        </label>
        <label>
          Confirm password
          <input
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            onChange={updateField}
            placeholder="Repeat your password"
          />
        </label>

        {error ? <p className="message message-error">{error}</p> : null}
        {success ? <p className="message message-success">{success}</p> : null}

        <button type="submit" className="button button-primary" disabled={submitting}>
          {submitting ? "Creating account..." : "Create account"}
        </button>
      </form>
    </section>
  );
}

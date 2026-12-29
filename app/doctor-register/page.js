"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../components/AuthProvider";
import { apiRequest, getStoredToken } from "../../lib/api";

export default function DoctorRegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    specialization: "",
    qualification: "",
    experience: "",
    consultationFee: "",
    bio: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.password ||
      !form.specialization.trim() ||
      !form.qualification.trim() ||
      form.experience === "" ||
      form.consultationFee === ""
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (
      Number(form.experience) < 0 ||
      Number(form.consultationFee) < 0
    ) {
      setError("Experience and fee cannot be negative.");
      return;
    }

    setSubmitting(true);

    try {
      await register(form, "doctor");

      const token = getStoredToken();

      await apiRequest("/api/doctors/profile", {
        method: "POST",
        token,
        body: {
          specialization: form.specialization,
          qualification: form.qualification,
          experience: Number(form.experience),
          consultationFee: Number(form.consultationFee),
          bio: form.bio,
        },
      });

      router.push("/dashboard");
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-card">
      <p className="eyebrow">Join CareSync</p>

      <h1>Doctor Registration</h1>

      <p className="muted">
        Already registered? <Link href="/login">Log in</Link>
      </p>

      <form onSubmit={handleSubmit} className="form" noValidate>
        <label>
          Full Name *
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="Dr. John Doe"
          />
        </label>

        <label>
          Email *
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            placeholder="doctor@email.com"
          />
        </label>

        <label>
          Phone *
          <input
            name="phone"
            value={form.phone}
            onChange={updateField}
            placeholder="01700000000"
          />
        </label>

        <label>
          Password *
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            placeholder="At least 6 characters"
          />
        </label>

        <label>
          Specialization *
          <input
            name="specialization"
            value={form.specialization}
            onChange={updateField}
            placeholder="Cardiology"
          />
        </label>

        <label>
          Qualification *
          <input
            name="qualification"
            value={form.qualification}
            onChange={updateField}
            placeholder="MBBS, FCPS"
          />
        </label>

        <label>
          Experience (Years) *
          <input
            name="experience"
            type="number"
            min="0"
            value={form.experience}
            onChange={updateField}
          />
        </label>

        <label>
          Consultation Fee (BDT) *
          <input
            name="consultationFee"
            type="number"
            min="0"
            value={form.consultationFee}
            onChange={updateField}
          />
        </label>

        <label>
          About Yourself
          <textarea
            name="bio"
            value={form.bio}
            onChange={updateField}
            placeholder="Write a short professional biography..."
            rows="4"
          />
        </label>

        {error && (
          <p className="message message-error">{error}</p>
        )}

        <button
          type="submit"
          className="button button-primary"
          disabled={submitting}
        >
          {submitting ? "Registering..." : "Register as Doctor"}
        </button>
      </form>
    </section>
  );
}
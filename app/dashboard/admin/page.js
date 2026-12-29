"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest, getStoredToken } from "../../../lib/api";
import { useAuth } from "../../components/AuthProvider";

export default function AdminDashboard() {
    const { user } = useAuth();

    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [verifying, setVerifying] = useState("");

    const loadDoctors = useCallback(async () => {
        try {
            setError("");

            const data = await apiRequest("/api/admin/pending-doctors", {
                token: getStoredToken()
            });

            setDoctors(data.doctors || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (user?.role === "admin") {
            loadDoctors();
        } else {
            setLoading(false);
        }
    }, [user, loadDoctors]);

    async function verifyDoctor(id) {
        try {
            setVerifying(id);
            setError("");
            setMessage("");

            await apiRequest(`/api/admin/verify-doctor/${id}`, {
                method: "PATCH",
                token: getStoredToken()
            });

            setMessage("Doctor verified successfully.");
            await loadDoctors();
        } catch (err) {
            setError(err.message);
        } finally {
            setVerifying("");
        }
    }

    if (!user) {
        return (
            <div className="p-10 text-center">
                Please log in with your Admin account.
                <div className="mt-4">
                    <Link href="/login" className="text-blue-600 underline">
                        Login
                    </Link>
                </div>
            </div>
        );
    }

    if (user.role !== "admin") {
        return (
            <div className="p-10 text-center text-red-600">
                Access denied. Admin only.
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 px-5 py-12">
            <div className="mx-auto max-w-5xl">

                <h1 className="text-3xl font-bold text-slate-900">
                    Admin Dashboard
                </h1>

                <p className="mt-2 text-slate-500">
                    Manage doctor verification requests.
                </p>

                <div className="mt-8 rounded-xl bg-white p-6 shadow">
                    <p className="text-slate-500">Pending Doctor Verification</p>
                    <p className="mt-2 text-3xl font-bold text-amber-600">
                        {doctors.length}
                    </p>
                </div>

                {error && (
                    <p className="mt-6 rounded-lg bg-red-50 p-4 text-red-700">
                        {error}
                    </p>
                )}

                {message && (
                    <p className="mt-6 rounded-lg bg-green-50 p-4 text-green-700">
                        {message}
                    </p>
                )}

                <h2 className="mt-10 text-xl font-bold text-slate-900">
                    Doctor Verification Requests
                </h2>

                {loading ? (
                    <p className="mt-6 text-center">Loading doctors...</p>
                ) : doctors.length === 0 ? (
                    <div className="mt-6 rounded-xl bg-white p-8 text-center shadow">
                        No pending doctor verification requests.
                    </div>
                ) : (
                    <div className="mt-6 space-y-5">
                        {doctors.map((doctor) => (
                            <div
                                key={doctor._id}
                                className="rounded-xl bg-white p-6 shadow"
                            >
                                <h3 className="text-xl font-bold text-slate-900">
                                    Dr. {doctor.user?.name || "Unknown"}
                                </h3>

                                <div className="mt-4 space-y-2 text-sm text-slate-600">
                                    <p>
                                        <strong>Specialization:</strong>{" "}
                                        {doctor.specialization}
                                    </p>
                                    <p>
                                        <strong>Qualification:</strong>{" "}
                                        {doctor.qualification}
                                    </p>
                                    <p>
                                        <strong>Experience:</strong>{" "}
                                        {doctor.experience} years
                                    </p>
                                    <p>
                                        <strong>Consultation Fee:</strong>{" "}
                                        ৳{doctor.consultationFee}
                                    </p>
                                    <p>
                                        <strong>Email:</strong>{" "}
                                        {doctor.user?.email || "Not available"}
                                    </p>
                                    <p>
                                        <strong>Phone:</strong>{" "}
                                        {doctor.user?.phone || "Not available"}
                                    </p>
                                </div>

                                <button
                                    onClick={() => verifyDoctor(doctor._id)}
                                    disabled={verifying === doctor._id}
                                    className="mt-6 rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                                >
                                    {verifying === doctor._id
                                        ? "Verifying..."
                                        : "Verify Doctor"}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

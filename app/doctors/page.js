"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest } from "../../lib/api";

export default function DoctorsPage() {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadDoctors() {
            try {
                const data = await apiRequest("/api/doctors");
                setDoctors(data.doctors || []);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        loadDoctors();
    }, []);

    return (
        <main className="min-h-screen bg-slate-50 px-5 py-12">
            <div className="mx-auto max-w-6xl">
                <h1 className="text-3xl font-bold text-slate-900">
                    Find Your Specialist
                </h1>

                <p className="mt-2 text-slate-500">
                    Browse our verified healthcare professionals.
                </p>

                {loading && (
                    <p className="mt-10 text-center">Loading doctors...</p>
                )}

                {error && (
                    <p className="mt-8 rounded-lg bg-red-50 p-4 text-red-600">
                        {error}
                    </p>
                )}

                {!loading && !error && doctors.length === 0 && (
                    <p className="mt-10 rounded-xl bg-white p-8 text-center text-slate-500 shadow">
                        No verified doctors available yet.
                    </p>
                )}

                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {doctors.map((doctor) => (
                        <div
                            key={doctor._id}
                            className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-lg"
                        >
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
                                {doctor.user?.name?.charAt(0) || "D"}
                            </div>

                            <h2 className="mt-5 text-xl font-bold text-slate-900">
                                Dr. {doctor.user?.name || "Doctor"}
                            </h2>

                            <p className="mt-1 font-medium text-blue-600">
                                {doctor.specialization}
                            </p>

                            <div className="mt-4 space-y-2 text-sm text-slate-600">
                                <p>Qualification: {doctor.qualification}</p>
                                <p>Experience: {doctor.experience} years</p>
                                <p>Consultation Fee: ৳{doctor.consultationFee}</p>
                            </div>

                            <Link
                                href={`/doctors/${doctor._id}`}
                                className="mt-6 block rounded-xl bg-blue-700 px-4 py-3 text-center font-semibold text-white hover:bg-blue-800"
                            >
                                View Profile & Book
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}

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
        <main className="max-w-6xl mx-auto px-6 py-12">

            <div className="text-center mb-10">
                <p className="text-blue-600 font-semibold">
                    CareSync Healthcare
                </p>

                <h1 className="text-4xl font-bold mt-3">
                    Find Your Doctor
                </h1>

                <p className="text-gray-500 mt-3">
                    Choose a qualified doctor for your healthcare needs.
                </p>
            </div>

            {loading && (
                <p className="text-center text-gray-500">
                    Loading doctors...
                </p>
            )}

            {error && (
                <p className="text-center text-red-600">
                    {error}
                </p>
            )}

            {!loading && !error && doctors.length === 0 && (
                <div className="text-center bg-gray-50 rounded-xl p-10">
                    <h2 className="text-xl font-semibold">
                        No Doctors Available
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Verified doctors will appear here.
                    </p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {doctors.map((doctor) => (
                    <div
                        key={doctor._id}
                        className="border rounded-xl p-6 shadow-sm hover:shadow-md transition"
                    >
                        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-2xl text-blue-700 font-bold">
                            {doctor.user?.name?.charAt(0) || "D"}
                        </div>

                        <h2 className="text-xl font-bold mt-4">
                            Dr. {doctor.user?.name || "Doctor"}
                        </h2>

                        <p className="text-blue-600 font-medium mt-1">
                            {doctor.specialization}
                        </p>

                        <div className="mt-4 space-y-2 text-sm text-gray-600">
                            <p>
                                Qualification: {doctor.qualification}
                            </p>

                            <p>
                                Experience: {doctor.experience} Years
                            </p>

                            <p>
                                Consultation Fee: ৳{doctor.consultationFee}
                            </p>
                        </div>

                        <Link
                            href={`/doctors/${doctor._id}`}
                            className="block text-center bg-blue-600 text-white rounded-lg py-3 mt-5 hover:bg-blue-700"
                        >
                            View Profile
                        </Link>
                    </div>
                ))}

            </div>

        </main>
    );
}
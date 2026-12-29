"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { apiRequest, getStoredToken } from "../../../lib/api";
import { useAuth } from "../../components/AuthProvider";

export default function DoctorDashboard() {
    const router = useRouter();
    const { user, loading } = useAuth();
    const [doctor, setDoctor] = useState(null);
    const [fetching, setFetching] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (loading) return;
        if (!user) {
            router.replace("/login");
            return;
        }
        if (user.role !== "doctor") {
            router.replace("/dashboard");
            return;
        }

        async function loadProfile() {
            try {
                const data = await apiRequest("/api/doctors/my-profile", {
                    token: getStoredToken()
                });
                setDoctor(data.doctor);
            } catch (err) {
                setError(err.message);
            } finally {
                setFetching(false);
            }
        }

        loadProfile();
    }, [user, loading, router]);

    if (loading || fetching) {
        return <div className="auth-card">Loading Doctor Dashboard...</div>;
    }

    if (error) {
        return <div className="auth-card"><h1>Unable to Load Dashboard</h1><p>{error}</p></div>;
    }

    if (!doctor) return null;

    const doctorName = doctor.user?.name || "Doctor";

    const services = [
        {
            title: "Appointment Management",
            description: "View, accept, reject and manage patient appointments.",
            href: "/dashboard/doctor/appointments",
            color: "bg-blue-600"
        },
        {
            title: "Patient Queue",
            description: "View your pending and confirmed patient appointments.",
            href: "/dashboard/doctor/queue",
            color: "bg-purple-600"
        },
        {
            title: "Prescription Management",
            description: "Create prescriptions and view prescription history.",
            href: "/dashboard/doctor/prescriptions",
            color: "bg-green-600"
        },
        {
            title: "Analytics",
            description: "View appointment statistics and consultation revenue.",
            href: "/dashboard/doctor/analytics",
            color: "bg-orange-600"
        }
    ];

    return (
        <main className="mx-auto max-w-6xl p-6">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <div>
                    <p className="text-blue-600 font-semibold">CareSync Professional</p>
                    <h1 className="text-3xl font-bold mt-2">Doctor Dashboard</h1>
                    <p className="text-gray-500 mt-2">Welcome back, Dr. {doctorName}</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                    doctor.isVerified ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                }`}>
                    {doctor.isVerified ? "Verified" : "Verification Pending"}
                </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                <div className="bg-blue-50 p-6 rounded-xl">
                    <p className="text-gray-500">Specialization</p>
                    <h2 className="text-xl font-bold mt-2">{doctor.specialization}</h2>
                </div>
                <div className="bg-purple-50 p-6 rounded-xl">
                    <p className="text-gray-500">Experience</p>
                    <h2 className="text-xl font-bold mt-2">{doctor.experience} Years</h2>
                </div>
                <div className="bg-green-50 p-6 rounded-xl">
                    <p className="text-gray-500">Consultation Fee</p>
                    <h2 className="text-xl font-bold mt-2">৳ {doctor.consultationFee}</h2>
                </div>
                <div className="bg-orange-50 p-6 rounded-xl">
                    <p className="text-gray-500">Availability</p>
                    <h2 className="text-xl font-bold mt-2">{doctor.isAvailable ? "Available" : "Unavailable"}</h2>
                </div>
            </div>

            <section className="bg-white border rounded-xl p-6 mb-8">
                <h2 className="text-xl font-bold mb-5">Professional Profile</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div><p className="text-gray-500 text-sm">Full Name</p><p className="font-semibold">{doctorName}</p></div>
                    <div><p className="text-gray-500 text-sm">Email</p><p className="font-semibold">{doctor.user?.email}</p></div>
                    <div><p className="text-gray-500 text-sm">Phone</p><p className="font-semibold">{doctor.user?.phone || "Not provided"}</p></div>
                    <div><p className="text-gray-500 text-sm">Qualification</p><p className="font-semibold">{doctor.qualification}</p></div>
                    <div><p className="text-gray-500 text-sm">Available Days</p><p className="font-semibold">{doctor.availableDays?.join(", ") || "Not specified"}</p></div>
                </div>
                <div className="mt-5">
                    <p className="text-gray-500 text-sm">About Me</p>
                    <p>{doctor.bio || "No biography added yet."}</p>
                </div>
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-5">Doctor Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {services.map((service) => (
                        <Link key={service.href} href={service.href}
                            className={`${service.color} text-white p-6 rounded-xl hover:opacity-90 transition`}>
                            <h3 className="text-xl font-bold">{service.title}</h3>
                            <p className="mt-2 text-white/90">{service.description}</p>
                            <p className="mt-4 font-semibold">Open Feature →</p>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}

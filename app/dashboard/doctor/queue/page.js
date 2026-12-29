"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest, getStoredToken } from "../../../../lib/api";
import { useAuth } from "../../../components/AuthProvider";

export default function PatientQueuePage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [appointments, setAppointments] = useState([]);
    const [error, setError] = useState("");
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        if (loading) return;
        if (!user || user.role !== "doctor") {
            router.replace("/login");
            return;
        }

        apiRequest("/api/doctor/queue", { token: getStoredToken() })
            .then(data => setAppointments(data.appointments || []))
            .catch(err => setError(err.message))
            .finally(() => setFetching(false));
    }, [user, loading, router]);

    if (loading || fetching) return <main className="p-8">Loading patient queue...</main>;

    return (
        <main className="max-w-5xl mx-auto p-6">
            <Link href="/dashboard/doctor" className="text-blue-600">← Doctor Dashboard</Link>
            <h1 className="text-3xl font-bold mt-5 mb-6">Patient Queue</h1>
            {error && <p className="text-red-600 mb-4">{error}</p>}
            {appointments.length === 0 && !error && <p className="bg-white border rounded-xl p-6">No patients in your queue.</p>}
            <div className="space-y-4">
                {appointments.map(item => (
                    <div key={item._id} className="border rounded-xl bg-white p-5">
                        <div className="flex justify-between flex-wrap gap-3">
                            <h2 className="text-xl font-bold">{item.patient?.name || "Patient"}</h2>
                            <span className="capitalize rounded-full bg-blue-100 text-blue-700 px-3 py-1">{item.status}</span>
                        </div>
                        <p className="text-gray-600 mt-2">Email: {item.patient?.email || "N/A"}</p>
                        <p className="text-gray-600">Phone: {item.patient?.phone || "N/A"}</p>
                        <p className="mt-2">Date: {new Date(item.date).toLocaleDateString()}</p>
                        <p>Time: {item.time}</p>
                        <p className="mt-2">Reason: {item.reason || "Not provided"}</p>
                    </div>
                ))}
            </div>
        </main>
    );
}

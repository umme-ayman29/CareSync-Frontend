"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest, getStoredToken } from "../../../../lib/api";
import { useAuth } from "../../../components/AuthProvider";

export default function DoctorAnalyticsPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [analytics, setAnalytics] = useState(null);
    const [error, setError] = useState("");
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        if (loading) return;
        if (!user || user.role !== "doctor") {
            router.replace("/login");
            return;
        }

        apiRequest("/api/doctor/analytics", { token: getStoredToken() })
            .then(data => setAnalytics(data.analytics))
            .catch(err => setError(err.message))
            .finally(() => setFetching(false));
    }, [user, loading, router]);

    if (loading || fetching) return <main className="p-8">Loading analytics...</main>;

    return (
        <main className="max-w-5xl mx-auto p-6">
            <Link href="/dashboard/doctor" className="text-blue-600">← Doctor Dashboard</Link>
            <h1 className="text-3xl font-bold mt-5 mb-6">Doctor Analytics</h1>
            {error && <p className="text-red-600">{error}</p>}
            {analytics && <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    <div className="bg-blue-50 rounded-xl p-6">
                        <p className="text-gray-500">Total Appointments</p>
                        <h2 className="text-3xl font-bold mt-2">{analytics.totalAppointments}</h2>
                    </div>
                    <div className="bg-purple-50 rounded-xl p-6">
                        <p className="text-gray-500">Unique Patients</p>
                        <h2 className="text-3xl font-bold mt-2">{analytics.totalPatients}</h2>
                    </div>
                    <div className="bg-green-50 rounded-xl p-6">
                        <p className="text-gray-500">Paid Revenue</p>
                        <h2 className="text-3xl font-bold mt-2">৳ {analytics.revenue}</h2>
                    </div>
                    <div className="bg-orange-50 rounded-xl p-6">
                        <p className="text-gray-500">Paid Transactions</p>
                        <h2 className="text-3xl font-bold mt-2">{analytics.paidTransactions}</h2>
                    </div>
                </div>

                <section className="mt-8 bg-white border rounded-xl p-6">
                    <h2 className="text-xl font-bold mb-4">Appointment Status Breakdown</h2>
                    {analytics.appointmentStatus.map(item => (
                        <div key={item.status} className="flex justify-between border-b py-3">
                            <span className="capitalize">{item.status}</span>
                            <strong>{item.count}</strong>
                        </div>
                    ))}
                </section>
            </>}
        </main>
    );
}

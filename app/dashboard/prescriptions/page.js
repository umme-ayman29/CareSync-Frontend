"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest, getStoredToken } from "../../../lib/api";
import { useAuth } from "../../components/AuthProvider";

export default function PatientPrescriptionsPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [prescriptions, setPrescriptions] = useState([]);
    const [error, setError] = useState("");
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        if (loading) return;
        if (!user || user.role !== "patient") {
            router.replace("/login");
            return;
        }

        apiRequest("/api/doctor/prescriptions/patient", { token: getStoredToken() })
            .then(data => setPrescriptions(data.prescriptions || []))
            .catch(err => setError(err.message))
            .finally(() => setFetching(false));
    }, [user, loading, router]);

    if (loading || fetching) return <main className="p-8">Loading your prescriptions...</main>;

    return (
        <main className="max-w-5xl mx-auto p-6">
            <Link href="/dashboard" className="text-blue-600">← Patient Dashboard</Link>
            <h1 className="text-3xl font-bold mt-5 mb-6">My Prescriptions</h1>
            {error && <p className="text-red-600">{error}</p>}
            {prescriptions.length === 0 && !error && <p className="border rounded-xl p-6">No prescriptions available yet.</p>}
            <div className="space-y-4">
                {prescriptions.map(p => (
                    <article key={p._id} className="border rounded-xl bg-white p-6">
                        <h2 className="text-xl font-bold">{p.diagnosis}</h2>
                        <p className="text-gray-600 mt-1">Doctor: {p.doctor?.user?.name || "Doctor"}</p>
                        <p className="text-gray-600">Date: {new Date(p.createdAt).toLocaleDateString()}</p>
                        <h3 className="font-bold mt-4">Medicines</h3>
                        {p.medicines.map((m, i) => (
                            <div key={i} className="border-b py-2">
                                <p className="font-semibold">{m.name}</p>
                                <p>{m.dosage} {m.duration && `— ${m.duration}`}</p>
                            </div>
                        ))}
                        <p className="mt-4">Instructions: {p.instructions || "None"}</p>
                        {p.followUpDate && <p className="mt-2">Follow-up: {new Date(p.followUpDate).toLocaleDateString()}</p>}
                    </article>
                ))}
            </div>
        </main>
    );
}

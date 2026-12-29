"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { apiRequest, getStoredToken } from "../../../../lib/api";
import { useAuth } from "../../../components/AuthProvider";

export default function DoctorAppointmentsPage() {
    const { user } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [updating, setUpdating] = useState("");

    const loadAppointments = useCallback(async () => {
        try {
            setError("");

            const data = await apiRequest("/api/appointments/doctor", {
                token: getStoredToken()
            });

            setAppointments(data.appointments || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (user) loadAppointments();
    }, [user, loadAppointments]);

    async function updateStatus(id, status) {
        try {
            setUpdating(id);
            setError("");
            setMessage("");

            await apiRequest(`/api/appointments/${id}/status`, {
                method: "PATCH",
                token: getStoredToken(),
                body: { status }
            });

            setMessage(`Appointment ${status} successfully.`);
            await loadAppointments();
        } catch (err) {
            setError(err.message);
        } finally {
            setUpdating("");
        }
    }

    if (!user) {
        return <p className="p-10 text-center">Please log in first.</p>;
    }

    if (user.role !== "doctor") {
        return <p className="p-10 text-center">Doctor access only.</p>;
    }

    const pending = appointments.filter(a => a.status === "pending").length;
    const confirmed = appointments.filter(a => a.status === "confirmed").length;

    return (
        <main className="min-h-screen bg-slate-50 px-5 py-12">
            <div className="mx-auto max-w-5xl">

                <Link
                    href="/dashboard/doctor"
                    className="text-blue-600 hover:underline"
                >
                    ← Back to Doctor Dashboard
                </Link>

                <h1 className="mt-6 text-3xl font-bold text-slate-900">
                    Appointment Management
                </h1>

                <p className="mt-2 text-slate-500">
                    Review and manage patient appointment requests.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-xl bg-white p-5 shadow">
                        <p className="text-slate-500">Total Appointments</p>
                        <p className="mt-2 text-3xl font-bold">{appointments.length}</p>
                    </div>

                    <div className="rounded-xl bg-white p-5 shadow">
                        <p className="text-slate-500">Pending</p>
                        <p className="mt-2 text-3xl font-bold text-amber-600">{pending}</p>
                    </div>

                    <div className="rounded-xl bg-white p-5 shadow">
                        <p className="text-slate-500">Confirmed</p>
                        <p className="mt-2 text-3xl font-bold text-green-600">{confirmed}</p>
                    </div>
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

                {loading ? (
                    <p className="mt-10 text-center">Loading appointments...</p>
                ) : appointments.length === 0 ? (
                    <div className="mt-8 rounded-xl bg-white p-10 text-center shadow">
                        <h2 className="text-xl font-semibold">No appointments yet</h2>
                        <p className="mt-2 text-slate-500">
                            Patient requests will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="mt-8 space-y-5">
                        {appointments.map((appointment) => (
                            <div
                                key={appointment._id}
                                className="rounded-xl bg-white p-6 shadow"
                            >
                                <div className="flex flex-wrap justify-between gap-3">
                                    <div>
                                        <h2 className="text-xl font-bold">
                                            {appointment.patient?.name || "Patient"}
                                        </h2>
                                        <p className="mt-1 text-slate-500">
                                            {appointment.patient?.email || ""}
                                        </p>
                                    </div>

                                    <span className="h-fit rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold capitalize">
                                        {appointment.status}
                                    </span>
                                </div>

                                <div className="mt-5 space-y-2 text-sm text-slate-600">
                                    <p>
                                        <strong>Date:</strong>{" "}
                                        {new Date(appointment.date).toLocaleDateString()}
                                    </p>
                                    <p>
                                        <strong>Time:</strong> {appointment.time}
                                    </p>
                                    <p>
                                        <strong>Reason:</strong>{" "}
                                        {appointment.reason || "Not provided"}
                                    </p>
                                </div>

                                <div className="mt-5 flex flex-wrap gap-3">
                                    {appointment.status === "pending" && (
                                        <>
                                            <button
                                                onClick={() => updateStatus(appointment._id, "confirmed")}
                                                disabled={updating === appointment._id}
                                                className="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700 disabled:opacity-50"
                                            >
                                                Accept
                                            </button>

                                            <button
                                                onClick={() => updateStatus(appointment._id, "rejected")}
                                                disabled={updating === appointment._id}
                                                className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700 disabled:opacity-50"
                                            >
                                                Reject
                                            </button>
                                        </>
                                    )}

                                    {appointment.status === "confirmed" && (
                                        <button
                                            onClick={() => updateStatus(appointment._id, "completed")}
                                            disabled={updating === appointment._id}
                                            className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                                        >
                                            Mark Completed
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}

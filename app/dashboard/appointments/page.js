"use client";

import { useEffect, useCallback, useState } from "react";
import Link from "next/link";
import { apiRequest, getStoredToken } from "../../../lib/api";
import { useAuth } from "../../components/AuthProvider";

export default function MyAppointmentsPage() {
    const { user } = useAuth();

    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [cancelling, setCancelling] = useState("");

    const loadAppointments = useCallback(async () => {
        try {
            setError("");
            const token = getStoredToken();

            const data = await apiRequest("/api/appointments/my-appointments", {
                token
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

    async function cancelAppointment(id) {
        const confirmed = window.confirm(
            "Are you sure you want to cancel this appointment?"
        );

        if (!confirmed) return;

        try {
            setCancelling(id);
            setError("");
            setMessage("");

            await apiRequest(`/api/appointments/${id}/cancel`, {
                method: "PATCH",
                token: getStoredToken()
            });

            setMessage("Appointment cancelled successfully.");
            await loadAppointments();
        } catch (err) {
            setError(err.message);
        } finally {
            setCancelling("");
        }
    }

    if (!user) {
        return (
            <div className="p-10 text-center">
                Please log in to view your appointments.
                <div className="mt-4">
                    <Link href="/login" className="text-blue-600 underline">
                        Login
                    </Link>
                </div>
            </div>
        );
    }

    if (user.role !== "patient") {
        return <div className="p-10 text-center">This page is for patients only.</div>;
    }

    return (
        <main className="min-h-screen bg-slate-50 px-5 py-12">
            <div className="mx-auto max-w-5xl">

                <Link href="/dashboard" className="text-blue-600 hover:underline">
                    ← Back to Dashboard
                </Link>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            My Appointments
                        </h1>
                        <p className="mt-2 text-slate-500">
                            View and manage your appointment requests.
                        </p>
                    </div>

                    <Link
                        href="/doctors"
                        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                    >
                        Find a Doctor
                    </Link>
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
                    <p className="mt-10 text-center text-slate-500">
                        Loading appointments...
                    </p>
                ) : appointments.length === 0 ? (
                    <div className="mt-10 rounded-2xl bg-white p-10 text-center shadow">
                        <h2 className="text-xl font-semibold text-slate-800">
                            No appointments yet
                        </h2>
                        <p className="mt-2 text-slate-500">
                            Your appointment requests will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="mt-8 space-y-5">
                        {appointments.map((appointment) => {
                            const doctor = appointment.doctor;
                            const canCancel = ["pending", "confirmed"].includes(
                                appointment.status
                            );

                            return (
                                <div
                                    key={appointment._id}
                                    className="rounded-2xl bg-white p-6 shadow"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-4">
                                        <div>
                                            <h2 className="text-xl font-bold text-slate-900">
                                                Dr. {doctor?.user?.name || "Doctor"}
                                            </h2>

                                            <p className="mt-1 text-blue-600">
                                                {doctor?.specialization || "Specialization unavailable"}
                                            </p>
                                        </div>

                                        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold capitalize text-slate-700">
                                            {appointment.status}
                                        </span>
                                    </div>

                                    <div className="mt-5 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
                                        <p>
                                            <strong>Date:</strong>{" "}
                                            {new Date(appointment.date).toLocaleDateString()}
                                        </p>

                                        <p>
                                            <strong>Time:</strong> {appointment.time}
                                        </p>

                                        <p>
                                            <strong>Consultation Fee:</strong>{" "}
                                            ৳{doctor?.consultationFee ?? "N/A"}
                                        </p>

                                        <p>
                                            <strong>Reason:</strong>{" "}
                                            {appointment.reason || "Not provided"}
                                        </p>
                                    </div>

                                    {canCancel && (
                                        <button
                                            onClick={() => cancelAppointment(appointment._id)}
                                            disabled={cancelling === appointment._id}
                                            className="mt-6 rounded-lg border border-red-500 px-5 py-2 font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                                        >
                                            {cancelling === appointment._id
                                                ? "Cancelling..."
                                                : "Cancel Appointment"}
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}

            </div>
        </main>
    );
}

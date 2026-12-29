"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { apiRequest, getStoredToken } from "../../../lib/api";
import { useAuth } from "../../components/AuthProvider";

function DoctorDetailsContent() {
    const { id } = useParams();
    const router = useRouter();
    const { user } = useAuth();

    const [doctor, setDoctor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [booking, setBooking] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        date: "",
        time: "",
        reason: ""
    });

    const today = new Date().toLocaleDateString("en-CA");

    useEffect(() => {
        async function loadDoctor() {
            try {
                const data = await apiRequest(`/api/doctors/${id}`);
                setDoctor(data.doctor);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        if (id) loadDoctor();
    }, [id]);

    async function handleBooking(e) {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!user) {
            router.push("/login");
            return;
        }

        if (user.role !== "patient") {
            setError("Only patients can book appointments.");
            return;
        }

        setBooking(true);

        try {
            const token = getStoredToken();

            const bookingData = await apiRequest("/api/appointments", {
                method: "POST",
                token,
                body: {
                    doctorId: id,
                    date: form.date,
                    time: form.time,
                    reason: form.reason
                }
            });

            const appointmentId =
                bookingData.appointment?._id ||
                bookingData.data?.appointment?._id ||
                bookingData._id ||
                bookingData.appointmentId;

            if (!appointmentId) {
                throw new Error("Appointment created, but its ID was not returned by the server.");
            }

            router.push(`/payment-demo?appointmentId=${appointmentId}`);

        } catch (err) {
            setError(err.message);
        } finally {
            setBooking(false);
        }
    }

    if (loading) {
        return <div className="p-10 text-center">Loading doctor details...</div>;
    }

    if (!doctor) {
        return (
            <div className="p-10 text-center text-red-600">
                {error || "Doctor not found."}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 px-5 py-12">
            <div className="mx-auto max-w-4xl">

                <Link href="/doctors" className="text-blue-600 hover:underline">
                    ← Back to Doctors
                </Link>

                <div className="mt-6 grid gap-8 md:grid-cols-2">

                    <div className="rounded-2xl bg-white p-8 shadow">
                        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-700">
                            {doctor.user?.name?.charAt(0) || "D"}
                        </div>

                        <h1 className="text-2xl font-bold text-slate-900">
                            Dr. {doctor.user?.name || "Doctor"}
                        </h1>

                        <p className="mt-2 font-medium text-blue-600">
                            {doctor.specialization}
                        </p>

                        <div className="mt-6 space-y-3 text-slate-600">
                            <p><strong>Qualification:</strong> {doctor.qualification}</p>
                            <p><strong>Experience:</strong> {doctor.experience} years</p>
                            <p><strong>Consultation Fee:</strong> ৳{doctor.consultationFee}</p>
                            <p><strong>Email:</strong> {doctor.user?.email || "Not available"}</p>
                            <p><strong>Phone:</strong> {doctor.user?.phone || "Not available"}</p>
                        </div>

                        {doctor.bio && (
                            <div className="mt-6">
                                <h2 className="font-semibold text-slate-900">About Doctor</h2>
                                <p className="mt-2 text-slate-600">{doctor.bio}</p>
                            </div>
                        )}
                    </div>

                    <div className="rounded-2xl bg-white p-8 shadow">
                        <h2 className="text-xl font-bold text-slate-900">
                            Book an Appointment
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Submit your preferred date and time. The doctor will review your request.
                        </p>

                        <form onSubmit={handleBooking} className="mt-6 space-y-5">

                            <div>
                                <label className="mb-2 block font-medium">Appointment Date</label>
                                <input
                                    type="date"
                                    min={today}
                                    required
                                    value={form.date}
                                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                                    className="w-full rounded-lg border p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium">Preferred Time</label>
                                <input
                                    type="time"
                                    required
                                    value={form.time}
                                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                                    className="w-full rounded-lg border p-3"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium">Reason for Appointment</label>
                                <textarea
                                    rows="4"
                                    value={form.reason}
                                    onChange={(e) => setForm({ ...form, reason: e.target.value })}
                                    placeholder="Briefly describe your problem..."
                                    className="w-full rounded-lg border p-3"
                                />
                            </div>

                            {error && (
                                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                    {error}
                                </p>
                            )}

                            {message && (
                                <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                                    {message}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={booking}
                                className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {booking ? "Submitting..." : "Request Appointment"}
                            </button>

                        </form>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default function DoctorDetailsPage() {
    return (
        <Suspense fallback={<div className="p-10 text-center">Loading doctor page...</div>}>
            <DoctorDetailsContent />
        </Suspense>
    );
}
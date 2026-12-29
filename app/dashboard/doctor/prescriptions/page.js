"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest, getStoredToken } from "../../../../lib/api";
import { useAuth } from "../../../components/AuthProvider";

export default function DoctorPrescriptionsPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const [appointments, setAppointments] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [selected, setSelected] = useState("");
    const [diagnosis, setDiagnosis] = useState("");
    const [medicines, setMedicines] = useState([{ name: "", dosage: "", duration: "" }]);
    const [instructions, setInstructions] = useState("");
    const [followUpDate, setFollowUpDate] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [fetching, setFetching] = useState(true);
    const token = getStoredToken();

    async function loadData() {
        const [queueData, prescriptionData] = await Promise.all([
            apiRequest("/api/doctor/queue", { token }),
            apiRequest("/api/doctor/prescriptions/doctor", { token })
        ]);
        setAppointments(queueData.appointments || []);
        setPrescriptions(prescriptionData.prescriptions || []);
    }

    useEffect(() => {
        if (loading) return;
        if (!user || user.role !== "doctor") {
            router.replace("/login");
            return;
        }
        loadData().catch(err => setError(err.message)).finally(() => setFetching(false));
    }, [user, loading, router]);

    function updateMedicine(index, field, value) {
        setMedicines(current => current.map((medicine, i) =>
            i === index ? { ...medicine, [field]: value } : medicine
        ));
    }

    async function submitPrescription(event) {
        event.preventDefault();
        setError("");
        setMessage("");

        try {
            const data = await apiRequest("/api/doctor/prescriptions", {
                method: "POST",
                token: getStoredToken(),
                body: {
                    appointmentId: selected,
                    diagnosis,
                    medicines,
                    instructions,
                    followUpDate: followUpDate || null
                }
            });

            setMessage(data.message || "Prescription created.");
            setDiagnosis("");
            setMedicines([{ name: "", dosage: "", duration: "" }]);
            setInstructions("");
            setFollowUpDate("");
            setSelected("");
            await loadData();
        } catch (err) {
            setError(err.message);
        }
    }

    if (loading || fetching) return <main className="p-8">Loading prescriptions...</main>;

    return (
        <main className="max-w-5xl mx-auto p-6">
            <Link href="/dashboard/doctor" className="text-blue-600">← Doctor Dashboard</Link>
            <h1 className="text-3xl font-bold mt-5 mb-6">Prescription Management</h1>

            {error && <p className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</p>}
            {message && <p className="bg-green-100 text-green-700 p-3 rounded mb-4">{message}</p>}

            <form onSubmit={submitPrescription} className="bg-white border rounded-xl p-6 space-y-4">
                <h2 className="text-xl font-bold">Create Prescription</h2>
                <label className="block">
                    <span className="block mb-2">Appointment</span>
                    <select required value={selected} onChange={e => setSelected(e.target.value)}
                        className="w-full border rounded-lg p-3">
                        <option value="">Select a confirmed/completed appointment</option>
                        {appointments.filter(a => ["confirmed", "completed"].includes(a.status)).map(a => (
                            <option key={a._id} value={a._id}>
                                {a.patient?.name || "Patient"} — {new Date(a.date).toLocaleDateString()} — {a.time}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="block">
                    <span className="block mb-2">Diagnosis</span>
                    <input required value={diagnosis} onChange={e => setDiagnosis(e.target.value)}
                        className="w-full border rounded-lg p-3" placeholder="Diagnosis" />
                </label>

                <h3 className="font-bold">Medicines</h3>
                {medicines.map((medicine, index) => (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <input required placeholder="Medicine name" value={medicine.name}
                            onChange={e => updateMedicine(index, "name", e.target.value)}
                            className="border rounded-lg p-3" />
                        <input required placeholder="Dosage" value={medicine.dosage}
                            onChange={e => updateMedicine(index, "dosage", e.target.value)}
                            className="border rounded-lg p-3" />
                        <input placeholder="Duration" value={medicine.duration}
                            onChange={e => updateMedicine(index, "duration", e.target.value)}
                            className="border rounded-lg p-3" />
                    </div>
                ))}
                <button type="button" onClick={() => setMedicines(current => [...current, { name: "", dosage: "", duration: "" }])}
                    className="border rounded-lg px-4 py-2">+ Add Medicine</button>

                <label className="block">
                    <span className="block mb-2">Instructions</span>
                    <textarea value={instructions} onChange={e => setInstructions(e.target.value)}
                        className="w-full border rounded-lg p-3" rows="3" />
                </label>

                <label className="block">
                    <span className="block mb-2">Follow-up Date</span>
                    <input type="date" value={followUpDate} onChange={e => setFollowUpDate(e.target.value)}
                        className="border rounded-lg p-3" />
                </label>

                <button className="bg-green-600 text-white rounded-lg px-6 py-3 font-semibold">Save Prescription</button>
            </form>

            <section className="mt-10">
                <h2 className="text-2xl font-bold mb-4">Prescription History</h2>
                {prescriptions.length === 0 && <p className="text-gray-500">No prescriptions created yet.</p>}
                <div className="space-y-4">
                    {prescriptions.map(p => (
                        <div key={p._id} className="border rounded-xl p-5 bg-white">
                            <h3 className="font-bold">{p.patient?.name || "Patient"}</h3>
                            <p className="text-gray-600">Diagnosis: {p.diagnosis}</p>
                            <p className="mt-2 font-semibold">Medicines</p>
                            {p.medicines.map((m, i) => (
                                <p key={i}>{m.name} — {m.dosage} — {m.duration}</p>
                            ))}
                            <p className="mt-2">Instructions: {p.instructions || "None"}</p>
                            <p>Created: {new Date(p.createdAt).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}

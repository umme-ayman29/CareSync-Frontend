"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiRequest, getStoredToken } from "../../lib/api";

export default function PaymentDemoPage() {
  const router = useRouter();

  const [appointmentId, setAppointmentId] = useState("");
  const [card, setCard] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: ""
  });

  const [processing, setProcessing] = useState(false);
  const [status, setStatus] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [amount, setAmount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setAppointmentId(params.get("appointmentId") || "");
  }, []);

  function updateCard(e) {
    const { name, value } = e.target;

    if (name === "number") {
      const number = value.replace(/\D/g, "").slice(0, 16);
      setCard({ ...card, number: number.replace(/(.{4})/g, "$1 ").trim() });
      return;
    }

    if (name === "expiry") {
      const digits = value.replace(/\D/g, "").slice(0, 4);
      const expiry = digits.length > 2
        ? digits.slice(0, 2) + "/" + digits.slice(2)
        : digits;

      setCard({ ...card, expiry });
      return;
    }

    if (name === "cvv") {
      setCard({ ...card, cvv: value.replace(/\D/g, "").slice(0, 3) });
      return;
    }

    setCard({ ...card, [name]: value });
  }

  async function payNow(e) {
    e.preventDefault();
    setError("");

    if (!appointmentId) {
      setError("No appointment found. Please book an appointment first.");
      return;
    }

    if (
      !card.name.trim() ||
      card.number.replace(/\s/g, "").length !== 16 ||
      !/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry) ||
      card.cvv.length !== 3
    ) {
      setError("Please enter valid demo card details.");
      return;
    }

    const token = getStoredToken();

    if (!token) {
      router.push("/login");
      return;
    }

    setProcessing(true);

    try {
      // Simulate a demo gateway processing delay.
      await new Promise(resolve => setTimeout(resolve, 1500));

      const data = await apiRequest("/api/payments/demo-success", {
        method: "POST",
        token,
        body: { appointmentId }
      });

      setTransactionId(data.payment.transactionId);
      setAmount(data.payment.amount);
      setStatus("success");

      // Card details are never sent to or stored by the backend.
      setCard({ name: "", number: "", expiry: "", cvv: "" });

    } catch (err) {
      setError(err.message || "Payment could not be completed.");
    } finally {
      setProcessing(false);
    }
  }

  function downloadReceipt() {
    const receipt = [
      "CARESYNC - DEMO PAYMENT RECEIPT",
      "--------------------------------",
      "Transaction ID: " + transactionId,
      "Appointment ID: " + appointmentId,
      "Amount: BDT " + amount,
      "Payment Status: SUCCESSFUL (SIMULATED)",
      "Payment Mode: Demo Card",
      "Date: " + new Date().toLocaleString(),
      "--------------------------------",
      "No real payment was processed."
    ].join("\n");

    const blob = new Blob([receipt], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "CareSync-Demo-Receipt.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  if (status === "success") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-xl">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl text-green-600">
            ✓
          </div>

          <h1 className="mt-6 text-2xl font-bold text-slate-900">
            Payment Successful!
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Your demo payment has been saved successfully.
          </p>

          <div className="my-7 rounded-xl bg-slate-50 p-5 text-left">
            <div className="flex justify-between py-2 text-sm">
              <span className="text-slate-500">Amount Paid</span>
              <strong>৳{amount}</strong>
            </div>

            <div className="flex justify-between py-2 text-sm">
              <span className="text-slate-500">Transaction ID</span>
              <strong className="text-xs">{transactionId}</strong>
            </div>

            <div className="flex justify-between py-2 text-sm">
              <span className="text-slate-500">Status</span>
              <strong className="text-green-600">Successful</strong>
            </div>
          </div>

          <button
            onClick={downloadReceipt}
            className="w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
          >
            Download Receipt
          </button>

          <Link
            href="/dashboard"
            className="mt-4 block text-sm font-medium text-blue-700 hover:underline"
          >
            Go to Dashboard
          </Link>

          <p className="mt-6 text-xs text-amber-700">
            Demo transaction only. No actual money was charged.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/dashboard" className="text-sm font-medium text-blue-700 hover:underline">
          ← Back to Dashboard
        </Link>

        <div className="mt-5 grid gap-7 md:grid-cols-5">
          <section className="space-y-5 md:col-span-3">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">
                Secure Checkout
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Complete your consultation payment.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-slate-900">Payment Method</h2>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  DEMO MODE
                </span>
              </div>

              <div className="mt-5 flex gap-3">
                <div className="flex h-12 flex-1 items-center justify-center rounded-lg border-2 border-blue-600 bg-blue-50 text-sm font-bold text-blue-700">
                  CREDIT / DEBIT CARD
                </div>
                <div className="flex h-12 flex-1 items-center justify-center rounded-lg border border-slate-200 text-sm text-slate-400">
                  MOBILE BANKING
                </div>
              </div>

              <form onSubmit={payNow} className="mt-7 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Cardholder Name
                  </label>
                  <input
                    name="name"
                    value={card.name}
                    onChange={updateCard}
                    placeholder="Name on card"
                    autoComplete="off"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Card Number
                  </label>
                  <input
                    name="number"
                    value={card.number}
                    onChange={updateCard}
                    placeholder="1234 5678 9012 3456"
                    inputMode="numeric"
                    autoComplete="off"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      Expiry Date
                    </label>
                    <input
                      name="expiry"
                      value={card.expiry}
                      onChange={updateCard}
                      placeholder="MM/YY"
                      inputMode="numeric"
                      autoComplete="off"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                      CVV
                    </label>
                    <input
                      name="cvv"
                      value={card.cvv}
                      onChange={updateCard}
                      placeholder="123"
                      inputMode="numeric"
                      autoComplete="off"
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                {error && (
                  <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={processing || !appointmentId}
                  className="w-full rounded-xl bg-blue-700 px-5 py-4 font-bold text-white transition hover:bg-blue-800 disabled:opacity-60"
                >
                  {processing ? "Processing Payment..." : "Pay Now"}
                </button>
              </form>

              {processing && (
                <div className="mt-4 text-center text-sm text-blue-700">
                  Please wait while we process your demo transaction...
                </div>
              )}

              <p className="mt-5 text-center text-xs text-slate-400">
                Simulation only. Never enter your real card information.
              </p>
            </div>
          </section>

          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm md:col-span-2">
            <h2 className="text-lg font-bold text-slate-900">
              Order Summary
            </h2>

            <div className="mt-6 flex items-center gap-3 rounded-xl bg-blue-50 p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-xl">
                +
              </div>
              <div>
                <p className="font-semibold text-slate-900">
                  Specialist Consultation
                </p>
                <p className="text-xs text-slate-500">
                  Online Appointment
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
              The consultation fee will be calculated by the server using your appointment details.
            </div>

            <div className="mt-7 rounded-xl bg-green-50 p-4">
              <p className="text-sm font-semibold text-green-800">
                Secure Demo Checkout
              </p>
              <p className="mt-1 text-xs leading-5 text-green-700">
                This page simulates a payment gateway. No bank or payment provider is contacted.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

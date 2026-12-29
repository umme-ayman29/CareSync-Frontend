"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiRequest, clearToken, getStoredToken } from "../../lib/api";
import { useAuth } from "../components/AuthProvider";

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [payments, setPayments] = useState([]);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  useEffect(() => {
    if (loading) return;

    const token = getStoredToken();

    if (!user || !token) {
      router.replace("/login");
      return;
    }

    let cancelled = false;

    apiRequest("/api/auth/me", { token })
      .then((data) => {
        if (!cancelled) {
          setProfile(data.user);
        }
      })
      .catch((requestError) => {
        if (cancelled) return;

        clearToken();
        logout();
        setError(requestError.message);
        router.replace("/login");
      });

    return () => {
      cancelled = true;
    };
  }, [loading, user, logout, router]);

  useEffect(() => {
    if (loading || !user || user.role !== "patient") return;

    const token = getStoredToken();
    if (!token) return;

    let cancelled = false;

    setPaymentLoading(true);

    apiRequest("/api/payments/my-history", { token })
      .then((data) => {
        if (!cancelled) {
          setPayments(data.payments || []);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setPaymentError(err.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setPaymentLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [loading, user]);

  if (loading || (user && !profile && !error)) {
    return (
      <section className="auth-card">
        <p className="muted">Checking your session...</p>
      </section>
    );
  }

  if (!profile) {
    return (
      <section className="auth-card">
        <p className="muted">Redirecting to login...</p>
      </section>
    );
  }

  const title =
    profile.role === "patient"
      ? "Patient Dashboard"
      : "Your Dashboard";

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <section className="dashboard">
      <p className="eyebrow">Welcome to CareSync</p>

      <h1>{title}</h1>

      <p className="lede">
        You are successfully logged in to your CareSync account.
      </p>

      <dl className="profile-list">
        <div>
          <dt>Full Name</dt>
          <dd>{profile.name}</dd>
        </div>

        <div>
          <dt>Email</dt>
          <dd>{profile.email}</dd>
        </div>

        <div>
          <dt>Phone</dt>
          <dd>{profile.phone || "Not provided"}</dd>
        </div>

        <div>
          <dt>Role</dt>
          <dd>{profile.role}</dd>
        </div>
      </dl>

      {profile.role === "patient" && (
        <>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/dashboard/appointments"
              className="inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              My Appointments
            </a>

            <a
              href="/dashboard/prescriptions"
              className="inline-block rounded-lg bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700"
            >
              My Prescriptions
            </a>
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-bold mb-5">
              Payment History
            </h2>

            {paymentLoading && (
              <p className="muted">Loading payment history...</p>
            )}

            {paymentError && (
              <p className="text-red-600">{paymentError}</p>
            )}

            {!paymentLoading && !paymentError && payments.length === 0 && (
              <p className="muted">
                No payment records found.
              </p>
            )}

            <div className="space-y-4">
              {payments.map((payment) => (
                <div
                  key={payment._id}
                  className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-lg">
                        {payment.appointment?.doctor?.user?.name ||
                          "Doctor Consultation"}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Transaction ID: {payment.transactionId}
                      </p>
                    </div>

                    <span
                      className={`h-fit rounded-full px-3 py-1 text-sm font-semibold ${
                        payment.status === "paid"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {payment.status?.toUpperCase()}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <p className="text-sm text-gray-500">Amount</p>
                      <p className="font-semibold">
                        ৳{payment.amount} {payment.currency}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500">Payment Date</p>
                      <p className="font-semibold">
                        {payment.paidAt
                          ? new Date(payment.paidAt).toLocaleString()
                          : "Not available"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      <button
        onClick={handleLogout}
        className="button button-primary mt-8"
      >
        Logout
      </button>
    </section>
  );
}

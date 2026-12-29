"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <header className="navbar">
      <Link href="/" className="brand">
        <span className="brand-mark" aria-hidden="true">
          +
        </span>
        CareSync
      </Link>

      <nav className="nav-links">
        <Link href="/">Home</Link>

        <Link href="/doctors">All Doctors</Link>

        <Link href="/about">About</Link>

        <Link href="/contact">Contact</Link>

        {loading ? null : user ? (
          <>
            <Link href="/dashboard">Dashboard</Link>

            <button
              type="button"
              className="nav-button"
              onClick={handleLogout}
            >
              Log out
            </button>
          </>
        ) : (
          <>
            <Link href="/login">Log in</Link>

            <Link href="/register" className="nav-button">
              Create account
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "./AuthProvider";

export default function Navbar() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function handleLogout() {
    logout();
    setMenuOpen(false);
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

      <button
        type="button"
        className="mobile-menu-button"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "×" : "☰"}
      </button>

      <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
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
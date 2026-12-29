import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link href="/" className="brand">
            <span className="brand-mark">+</span>
            CareSync
          </Link>

          <p>
            Making healthcare simpler, smarter and more accessible
            through technology.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>
          <Link href="/">Home</Link>
          <Link href="/doctors">Find Doctors</Link>
          <Link href="/about">About Us</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h3>Patient Services</h3>
          <Link href="/register">Create Account</Link>
          <Link href="/login">Login</Link>
          <Link href="/ai-assistant">AI Health Assistant</Link>
          <Link href="/dashboard">Patient Dashboard</Link>
        </div>

        <div className="footer-column">
          <h3>Our Platform</h3>
          <p>Online Doctor Consultation</p>
          <p>Appointment Booking</p>
          <p>Healthcare Assistance</p>
          <p>Patient Management</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 CareSync. All rights reserved.</p>
        <p>Designed for better healthcare.</p>
      </div>
    </footer>
  );
}
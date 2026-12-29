"use client";

import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow">CONTACT CARESYNC</p>
        <h1>We are here to help.</h1>
        <p className="lede">
          Have a question, suggestion or need assistance?
          Send us a message using the form below.
        </p>
      </section>

      <section className="auth-card">
        <h2>Send us a message</h2>

        {submitted ? (
          <div className="message message-success">
            Thank you for contacting CareSync.
            Your message has been recorded in this demo interface.
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit}>
            <label>
              Your Name
              <input
                type="text"
                placeholder="Enter your name"
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                placeholder="Enter your email"
                required
              />
            </label>

            <label>
              Subject
              <input
                type="text"
                placeholder="Enter message subject"
                required
              />
            </label>

            <label>
              Message
              <textarea
                placeholder="Write your message..."
                required
              />
            </label>

            <button type="submit" className="button button-primary">
              Send Message
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
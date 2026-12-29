import { HeartPulse, Brain, Bone, Baby, ScanFace, Smile, Stethoscope, CalendarDays, ShieldCheck, CheckCircle2, ArrowRight, Users } from "lucide-react";
const specialties = [
  { icon: HeartPulse, name: "Cardiology", doctors: "12+ Doctors" },
  { icon: Brain, name: "Neurology", doctors: "8+ Doctors" },
  { icon: Bone, name: "Orthopedics", doctors: "10+ Doctors" },
  { icon: Baby, name: "Pediatrics", doctors: "15+ Doctors" },
  { icon: ScanFace, name: "Dermatology", doctors: "9+ Doctors" },
  { icon: Smile, name: "Dentistry", doctors: "7+ Doctors" },
];

const doctors = [
  {
    name: "Dr. Sarah Ahmed",
    specialty: "Cardiologist",
    experience: "10 Years Experience",
    rating: "4.9",
    initials: "SA",
  },
  {
    name: "Dr. James Wilson",
    specialty: "Neurologist",
    experience: "8 Years Experience",
    rating: "4.8",
    initials: "JW",
  },
  {
    name: "Dr. Maria Khan",
    specialty: "Dermatologist",
    experience: "6 Years Experience",
    rating: "4.9",
    initials: "MK",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-800">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <a href="/" className="text-2xl font-extrabold text-blue-700">
            Care<span className="text-cyan-500">Sync</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="/" className="text-blue-700">Home</a>
            <a href="#doctors" className="transition hover:text-blue-700">Doctors</a>
            <a href="#specialties" className="transition hover:text-blue-700">Specialties</a>
            <a href="#about" className="transition hover:text-blue-700">About</a>
            <a href="#contact" className="transition hover:text-blue-700">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50 sm:block"
            >
              Login
            </a>

            <a
              href="/register"
              className="rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-200 transition hover:bg-blue-800"
            >
              Get Started
            </a>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              Your Health, Our Priority
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-6xl">
              Better Healthcare,
              <span className="block text-blue-700">
                Better Tomorrow.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Connect with trusted doctors, book appointments online, and
              manage your healthcare journey from anywhere with CareSync.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#doctors"
                className="rounded-xl bg-blue-700 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-800"
              >
                Find a Doctor →              </a>

              <a
                href="#about"
                className="rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-700"
              >
                Learn More
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <h3 className="text-3xl font-extrabold text-blue-700">50+</h3>
                <p className="mt-1 text-sm text-slate-500">Expert Doctors</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-blue-700">10k+</h3>
                <p className="mt-1 text-sm text-slate-500">Happy Patients</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-blue-700">24/7</h3>
                <p className="mt-1 text-sm text-slate-500">Online Support</p>
              </div>
            </div>
          </div>

          {/* Hero Illustration */}
          <div className="relative flex justify-center">
            <div className="absolute h-80 w-80 rounded-full bg-blue-200/50 blur-3xl"></div>

            <div className="relative w-full max-w-md rounded-3xl border border-blue-100 bg-white p-8 shadow-2xl shadow-blue-100">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Healthcare Dashboard
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    Welcome to CareSync
                  </h3>
                </div>
                <div className="rounded-xl bg-blue-100 p-3 text-2xl">
                  +                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-blue-700 p-6 text-white">
                <p className="text-sm text-blue-100">Your Health Matters</p>
                <h3 className="mt-2 text-2xl font-bold">
                  Book Your Appointment
                </h3>
                <p className="mt-2 text-sm text-blue-100">
                  Quality healthcare is just one click away.
                </p>
                <div className="mt-5 inline-block rounded-lg bg-white px-4 py-2 text-sm font-bold text-blue-700">
                  Get Started →                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-blue-50 p-4">
                  <div className="text-2xl">+</div>
                  <h4 className="mt-2 font-bold text-slate-800">Doctors</h4>
                  <p className="text-xs text-slate-500">Find Specialists</p>
                </div>

                <div className="rounded-xl bg-cyan-50 p-4">
                  <div className="text-2xl">+</div>
                  <h4 className="mt-2 font-bold text-slate-800">Booking</h4>
                  <p className="text-xs text-slate-500">Easy Appointments</p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-green-100 bg-green-50 p-4">
                <div className="flex items-center gap-3">
                  <ShieldCheck size={28} className="text-green-600" />
                  <div>
                    <p className="font-bold text-green-800">
                      Healthcare Made Simple
                    </p>
                    <p className="text-xs text-green-700">
                      Secure and convenient care.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Search Section */}
      <section className="relative z-10 mx-auto -mt-8 max-w-5xl px-6">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl">
          <h3 className="mb-4 text-lg font-bold text-slate-900">
            Find the Right Doctor for You
          </h3>

          <div className="grid gap-4 md:grid-cols-3">
            <input
              type="text"
              placeholder="Doctor or specialty"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />

            <input
              type="text"
              placeholder="Location"
              className="rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />

            <a
              href="#doctors"
              className="rounded-xl bg-blue-700 px-6 py-3 text-center font-semibold text-white transition hover:bg-blue-800"
            >
              Search Doctors
            </a>
          </div>
        </div>
      </section>

      {/* AI Health Assistant */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 to-cyan-600 p-8 text-white shadow-xl md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                AI Powered Healthcare
              </span>
              <h2 className="mt-6 text-3xl font-extrabold md:text-4xl">
                Meet Your AI Health Assistant
              </h2>
              <p className="mt-4 leading-7 text-blue-100">
                Describe your symptoms and receive general health guidance.
                Discover which medical specialist may be suitable for you.
              </p>
              <a
                href="/ai-assistant"
                className="mt-7 inline-block rounded-xl bg-white px-7 py-4 font-bold text-blue-700 transition hover:bg-blue-50"
              >
                Chat with AI Assistant →
              </a>
            </div>

            <div className="rounded-2xl bg-white/15 p-8 text-center backdrop-blur">
              <div className="text-7xl">✦</div>
              <h3 className="mt-5 text-2xl font-bold">CareSync AI</h3>
              <p className="mt-3 text-sm text-blue-100">
                Your first step towards smarter healthcare.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Specialties */}
      <section id="specialties" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="font-bold uppercase tracking-widest text-blue-700">
            Our Specialties
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Healthcare for Every Need
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-500">
            Explore our medical departments and connect with experienced
            healthcare professionals.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {specialties.map((item) => (
            <div
              key={item.name}
              className="group rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-sm transition hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl transition group-hover:bg-blue-100">
                <item.icon size={28} strokeWidth={1.8} />
              </div>

              <h3 className="mt-4 font-bold text-slate-800">
                {item.name}
              </h3>

              <p className="mt-2 text-xs text-slate-500">
                {item.doctors}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-bold uppercase tracking-widest text-blue-700">
                Meet Our Experts
              </p>

              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
                Our Featured Doctors
              </h2>

              <p className="mt-4 text-slate-500">
                Experienced professionals dedicated to your wellbeing.
              </p>
            </div>

            <a
              href="/doctors"
              className="font-bold text-blue-700 hover:text-blue-900"
            >
              View All Doctors +            </a>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {doctors.map((doctor) => (
              <div
                key={doctor.name}
                className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-48 items-center justify-center bg-gradient-to-br from-blue-100 to-cyan-100">
                  <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-white bg-blue-700 text-3xl font-bold text-white shadow-lg">
                    {doctor.initials}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {doctor.specialty}
                    </span>

                    <span className="text-sm font-bold text-amber-500">
                      + {doctor.rating}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900">
                    {doctor.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    {doctor.experience}
                  </p>

                  <a
                    href="/login"
                    className="mt-6 block rounded-xl border border-blue-700 px-5 py-3 text-center font-semibold text-blue-700 transition hover:bg-blue-700 hover:text-white"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2">

        <div className="rounded-3xl bg-gradient-to-br from-blue-700 to-cyan-600 p-10 text-white">
          <div className="text-6xl">+</div>

          <h3 className="mt-8 text-3xl font-extrabold">
            Healthcare Without Boundaries
          </h3>

          <p className="mt-4 leading-8 text-blue-50">
            We believe everyone deserves access to reliable healthcare.
            CareSync brings patients and healthcare professionals together
            through one convenient digital platform.
          </p>
        </div>

        <div>
          <p className="font-bold uppercase tracking-widest text-blue-700">
            About CareSync
          </p>

          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Making Healthcare Easier and Smarter
          </h2>

          <p className="mt-6 leading-8 text-slate-600">
            CareSync is a digital healthcare platform designed to simplify
            doctor appointments and patient management. Our platform helps
            patients discover specialists, schedule appointments, and keep
            track of their healthcare activities.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Easy online doctor appointments",
              "Access to different medical specialists",
              "Secure patient accounts",
              "Convenient appointment management",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-700">
                  +                </span>
                <span className="font-medium text-slate-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* Call To Action */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-blue-700 px-8 py-16 text-center text-white md:px-20">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            Take the First Step Towards Better Health
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100">
            Create your CareSync account and make managing your healthcare
            easier than ever.
          </p>

          <a
            href="/register"
            className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
          >
            Create Your Account +          </a>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-950 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">

          <div>
            <h2 className="text-2xl font-extrabold text-white">
              Care<span className="text-cyan-400">Sync</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Your trusted digital healthcare partner. Making healthcare
              accessible, convenient, and simple.
            </p>
          </div>

          <div>
            <h3 className="font-bold text-white">Quick Links</h3>

            <div className="mt-5 space-y-3 text-sm">
              <a href="/" className="block hover:text-cyan-400">Home</a>
              <a href="#about" className="block hover:text-cyan-400">About Us</a>
              <a href="#doctors" className="block hover:text-cyan-400">Doctors</a>
              <a href="#specialties" className="block hover:text-cyan-400">Specialties</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white">Our Services</h3>

            <div className="mt-5 space-y-3 text-sm">
              <p>Doctor Appointment</p>
              <p>Online Consultation</p>
              <p>Patient Management</p>
              <p>Health Assistance</p>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-white">Contact Us</h3>

            <div className="mt-5 space-y-3 text-sm text-slate-400">
              <p>+ support@caresync.com</p>
              <p>+ +880 1700-000000</p>
              <p>+ Bangladesh</p>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-500">
          + {new Date().getFullYear()} CareSync. All rights reserved.
        </div>
      </footer>

    </main>
  );
}



const features = [
  {
    title: "Find Specialists",
    description:
      "Discover doctors from different medical specialties and explore their professional profiles.",
  },
  {
    title: "Easy Appointment Booking",
    description:
      "Choose your preferred doctor and book appointments through a simple online process.",
  },
  {
    title: "AI Health Assistant",
    description:
      "Get preliminary health guidance and suggestions about relevant medical departments.",
  },
  {
    title: "Secure Patient Experience",
    description:
      "Access your account, appointments and healthcare information through one platform.",
  },
];

export default function AboutPage() {
  return (
    <div className="home">
      <section className="hero">
        <p className="eyebrow">ABOUT CARESYNC</p>
        <h1>Healthcare made simpler and more accessible.</h1>
        <p className="lede">
          CareSync is a digital healthcare platform designed to connect
          patients with medical professionals through convenient online
          appointment booking and healthcare services.
        </p>
      </section>

      <section className="feature-grid">
        {features.map((feature) => (
          <article key={feature.title}>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <section className="hero">
        <p className="eyebrow">OUR MISSION</p>
        <h2>Making healthcare easier for everyone.</h2>
        <p className="lede">
          Our goal is to reduce the difficulties of finding doctors,
          managing appointments and accessing basic healthcare guidance.
          We aim to make the healthcare journey more convenient through
          technology.
        </p>
      </section>
    </div>
  );
}
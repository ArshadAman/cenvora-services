import Link from "next/link";
import { notFound } from "next/navigation";

// Define structured content for the targeted niches
const nicheData = {
  dentist: {
    title: "Bespoke Dental EMR & Booking Software for UK Practices",
    tag: "Clinic Automation",
    headline: "Unify Dental Charting, Scheduling, and Private Billing.",
    subhead: "Say goodbye to disjointed systems. Cenvora builds custom dental platforms combining patient medical records, multi-chair calendar scheduling, and automated reminders with zero per-dentist licensing fees.",
    metrics: [
      { label: "Patient No-shows", value: "-34%" },
      { label: "Admin Time Saved", value: "14 hrs/wk" },
      { label: "Compliance Score", value: "100%" }
    ],
    features: [
      {
        title: "Multi-Chair Intelligent Scheduling",
        desc: "Drag-and-drop calendars coordinating dentist, hygienist, and specialist availability across multiple treatment rooms."
      },
      {
        title: "Clinical Dental Charting (EMR)",
        desc: "Secure, interactive dental charts to log clinical history, treatment plans, periodontal tracking, and digital consent forms."
      },
      {
        title: "Automated Patient Recall Journeys",
        desc: "Automatic reminders via SMS and WhatsApp. Patients can confirm, reschedule, and pay deposits in a single click."
      },
      {
        title: "Integrated NHS & Private Billing",
        desc: "Seamlessly separate NHS treatment pathways from private billing. Integrates with Stripe and GoCardless for direct debit plans."
      }
    ],
    faq: [
      {
        q: "Is Cenvora compliant with UK dental standards and GDPR?",
        a: "Yes. Our systems are hosted in UK-based cloud instances (AWS London) and utilize bank-level AES-256 encryption. We implement strict Role-Based Access Controls (RBAC) to ensure dental records are only visible to authorized practitioners."
      },
      {
        q: "How does the patient reminder system work?",
        a: "The system monitors upcoming appointments and triggers custom SMS/WhatsApp flows at 7 days, 48 hours, and 2 hours. Patients click a secure link to fill their medical forms and pay booking deposits."
      }
    ],
    schemaType: "Dentist",
    keywords: "custom dental crm, dental practice emr uk, dental scheduling system london, bespoke dental software"
  },
  doctor: {
    title: "NHS-Compliant Private Clinic EMR & Patient Scheduling",
    tag: "Clinical Systems",
    headline: "Secure, Encrypted Clinical Operations for Medical Clinics.",
    subhead: "A unified system to manage scheduling, clinical history, prescription writing, and video consultations. End-to-end data encryption. Engineered strictly inside UK-based AWS/Cloudinary environments (London Region) ensuring GDPR compliance.",
    metrics: [
      { label: "Data Encryption", value: "AES-256" },
      { label: "Booking Efficiency", value: "+40%" },
      { label: "NHS Standards Met", value: "Level 3" }
    ],
    features: [
      {
        title: "GDPR Encrypted Clinical Records",
        desc: "Encrypted patient electronic medical records (EMR) with secure file uploads, consent logs, clinical notes, and treatment histories."
      },
      {
        title: "Multi-Practitioner Scheduling Grid",
        desc: "Dynamic booking grids for multiple doctors, therapists, or clinicians with automated buffer slotting."
      },
      {
        title: "Private E-Prescriptions",
        desc: "Create, log, and sign secure private prescriptions. Send them directly to patients or connected pharmacy dispatch APIs."
      },
      {
        title: "Secure Telehealth Portal",
        desc: "Fully integrated video consultation rooms that require no software download. Patients join securely from their web browser."
      }
    ],
    faq: [
      {
        q: "Can we migrate our existing patient database into Cenvora?",
        a: "Absolutely. We provide secure data migration scripts to import your patient demographics, clinical history, and treatment files from legacy systems without clinical downtime."
      },
      {
        q: "Where is clinical data hosted?",
        a: "All medical databases are stored on dedicated AWS server structures in London, adhering to the NHS Data Security and Protection Toolkit standards."
      }
    ],
    schemaType: "MedicalBusiness",
    keywords: "medical emr software uk, private clinic database, custom clinic scheduling software, clinical note software london"
  },
  "car-rental": {
    title: "Automated Car Rental Fleet ERP & Booking Software UK",
    tag: "Fleet Management",
    headline: "Stop Fleet Utilization Leaks and Manual Paperwork.",
    subhead: "Live vehicle availability, instant customer bookings, automatic hire agreements with e-signature, and automatic Stripe security deposit pre-authorizations. Run your entire rental depot from a single dashboard.",
    metrics: [
      { label: "Fleet Utilization", value: "+22%" },
      { label: "Contract Time", value: "Under 2m" },
      { label: "Deposit Disputes", value: "-80%" }
    ],
    features: [
      {
        title: "Live Fleet Booking Calendar",
        desc: "Visual vehicle availability timeline preventing double bookings and highlighting scheduled maintenance or cleaning gaps."
      },
      {
        title: "Stripe Deposit Automation",
        desc: "Pre-authorize security deposits on the customer's card automatically 24 hours before pickup, and release them after inspection."
      },
      {
        title: "Digital Hire Contracts (E-Sign)",
        desc: "Automated PDF rental agreements sent to the customer for remote e-signature. Includes automated vehicle condition reports."
      },
      {
        title: "DVLA Licence Verification",
        desc: "Integrate automatic driver's licence code check hooks to instantly verify points, bans, and vehicle suitability before handover."
      }
    ],
    faq: [
      {
        q: "Can we track telematics and GPS coordinates?",
        a: "Yes. Our fleet ERP is engineered to connect to major hardware tracking APIs, feeding live GPS telemetry, fuel levels, and mileage directly to your dashboard."
      },
      {
        q: "How does Stripe deposit pre-authorization work?",
        a: "The system schedules a card hold trigger via Stripe. If the hold fails, the system auto-alerts your team so you can request another card before the vehicle goes out."
      }
    ],
    schemaType: "AutoRental",
    keywords: "car rental erp software uk, fleet booking database, auto rental tracking system, stripe deposit hire agreement"
  }
};

export async function generateMetadata({ params }) {
  const { niche } = await params;
  const data = nicheData[niche];
  
  if (!data) {
    return {
      title: "Services Solution | Cenvora",
    };
  }

  return {
    title: data.title,
    description: data.subhead,
    keywords: data.keywords,
    alternates: {
      canonical: `https://cenvora.com/services/${niche}`,
    }
  };
}

export default async function NicheLandingPage({ params }) {
  const { niche } = await params;
  const data = nicheData[niche];

  if (!data) {
    notFound();
  }

  // Generate specialized JSON-LD schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": data.schemaType,
    "name": `Cenvora Custom ${niche === "car-rental" ? "Car Rental Fleet ERP" : "Clinical EMR"} Solutions`,
    "description": data.subhead,
    "url": `https://cenvora.com/services/${niche}`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "London",
      "addressCountry": "GB"
    }
  };

  return (
    <>
      {/* Dynamic structured data for this niche */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Decorative Grid Patterns */}
      <div className="bg-grid"></div>
      <div className="bg-glow-spot"></div>

      {/* Header / Nav */}
      <nav className="navbar relative-z">
        <div className="container navbar-inner">
          <Link href="/" className="logo-link">
            Cenvora <span className="logo-dot"></span>
            <span style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--color-cyan)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Services</span>
          </Link>
          <div className="nav-links">
            <Link href="/" className="nav-link">Main Services</Link>
            <Link href={`/#blueprint-wizard`} className="btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem' }}>
              Request Blueprint Call
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className="section relative-z" style={{ paddingBottom: '3rem' }}>
        <div className="container" style={{ paddingTop: '5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <span className="hero-tag">
              <span className="logo-dot" style={{ margin: 0, marginRight: '6px' }}></span>
              {data.tag} Specific System
            </span>
            <h1 className="text-headline" style={{ fontSize: '3rem', maxWidth: '900px' }}>
              {data.headline}
            </h1>
            <p className="text-subhead" style={{ maxWidth: '750px', marginTop: '1.5rem' }}>
              {data.subhead}
            </p>
            
            {/* Metric counters */}
            <div style={{ display: 'flex', gap: '3rem', marginTop: '3rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {data.metrics.map((m, idx) => (
                <div key={idx} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '3rem', fontWeight: '800', fontFamily: 'var(--font-title)', color: 'var(--color-cyan)' }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--color-muted)', marginTop: '0.25rem', fontWeight: '500' }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '3rem' }}>
              <Link href={`/#blueprint-wizard`} className="btn-primary pulse-glow" style={{ padding: '16px 32px' }}>
                Build Your Custom System Now
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Feature Detailed Grid */}
      <section className="section relative-z" style={{ borderTop: '1px solid var(--border-subtle)', background: 'rgba(5, 5, 5, 0.4)' }}>
        <div className="container">
          <h2 className="text-headline" style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '4rem' }}>
            Tailored Core Features
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
            {data.features.map((f, idx) => (
              <div key={idx} className="bento-card" style={{ background: 'var(--bg-surface)' }}>
                <div className="bento-icon-wrapper" style={{ marginBottom: '1.25rem' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '20px', height: '20px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0114 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                  </svg>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#ffffff' }}>{f.title}</h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--color-muted)', lineHeight: '1.6' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance / Integration Note */}
      <section className="section relative-z" style={{ textAlign: 'center', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 className="text-headline" style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>
              Standard Compliance Guarantee
            </h2>
            <p style={{ color: 'var(--color-muted)', fontSize: '1.1rem', lineHeight: '1.7' }}>
              Every Cenvora deployment comes ready with secure database backups, automated monitoring, custom client billing setups, and continuous security compliance. You receive full ownership of the system, code repositories, and structural documentation.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2.5rem', flexWrap: 'wrap' }}>
              <span className="bento-card-badge" style={{ background: 'rgba(6, 182, 212, 0.15)', borderColor: 'var(--color-cyan)', color: 'var(--color-cyan)' }}>GDPR Compliant Data Architecture</span>
              <span className="bento-card-badge" style={{ background: 'rgba(139, 92, 246, 0.15)', borderColor: 'var(--color-purple)', color: 'var(--color-purple)' }}>NHS Standard Cryptography</span>
              <span className="bento-card-badge" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'var(--border-subtle)', color: '#ffffff' }}>Custom Stripe/API Integrations</span>
            </div>
          </div>
        </div>
      </section>

      {/* Niche Specific FAQ */}
      <section className="section relative-z" style={{ borderTop: '1px solid var(--border-subtle)', background: 'rgba(5, 5, 5, 0.4)' }}>
        <div className="container">
          <h2 className="text-headline" style={{ fontSize: '2rem', textAlign: 'center', marginBottom: '3rem' }}>
            Niche Implementation FAQs
          </h2>
          <div className="faq-list" style={{ marginTop: 0 }}>
            {data.faq.map((f, idx) => (
              <div key={idx} className="faq-item active" style={{ marginBottom: '1rem', background: 'var(--bg-surface)' }}>
                <div className="faq-question" style={{ cursor: 'default' }}>
                  <span>{f.q}</span>
                </div>
                <div className="faq-answer" style={{ maxHeight: 'none', paddingBottom: '1.5rem', color: 'var(--color-muted)' }}>
                  {f.a}
                </div>
              </div>
            ))}
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Link href="/" className="btn-secondary" style={{ padding: '14px 28px' }}>
              &larr; Back to Main Landing Page
            </Link>
          </div>
        </div>
      </section>

      {/* Page Footer */}
      <footer className="footer relative-z">
        <div className="container">
          <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <p className="footer-copy">
              &copy; {new Date().getFullYear()} Cenvora Systems Ltd. All rights reserved. Registered in England & Wales. GDPR compliant data controller.
            </p>
            <div className="footer-socials">
              <a href="https://twitter.com/cenvora" aria-label="Twitter">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://linkedin.com/company/cenvora" aria-label="LinkedIn">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

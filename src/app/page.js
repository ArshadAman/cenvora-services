"use client";

import { useState } from "react";

export default function ServicesLandingPage() {
  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // FAQ accordion state
  const [activeFaq, setActiveFaq] = useState(null);

  // Lead Wizard State
  const [wizardStep, setWizardStep] = useState(1);
  const [formData, setFormData] = useState({
    businessType: "",
    primaryPainPoint: "",
    monthlyVolume: "",
    clientName: "",
    businessName: "",
    email: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleBusinessTypeSelect = (type) => {
    setFormData((prev) => ({ ...prev, businessType: type }));
  };

  const handlePainPointSelect = (pain) => {
    setFormData((prev) => ({ ...prev, primaryPainPoint: pain }));
  };

  const handleVolumeSelect = (vol) => {
    setFormData((prev) => ({ ...prev, monthlyVolume: vol }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (wizardStep < 3) setWizardStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (wizardStep > 1) setWizardStep((prev) => prev - 1);
  };

  // IIM-level conversion helper: clicking a niche bento CTA pre-selects the niche in the form & scrolls to it
  const selectNicheAndScroll = (niche) => {
    setFormData((prev) => ({ ...prev, businessType: niche }));
    setWizardStep(1); // Reset to first step
    const wizardEl = document.getElementById("blueprint-wizard");
    if (wizardEl) {
      wizardEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Send data to our local API route
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setWizardStep(4); // Success step
      } else {
        alert("Something went wrong. Please try again or email us directly at solutions@cenvora.com");
      }
    } catch (err) {
      console.error(err);
      alert("Submission error. Please check your network and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Cenvora Business Automation Services",
    "image": "https://cenvora.com/services/og-image.jpg",
    "description": "Bespoke CRM, ERP, EMR, and custom customer apps/websites built for UK clinics, dentists, car rentals, and service-based SMBs. NHS and GDPR compliant.",
    "@id": "https://cenvora.com/services#organization",
    "url": "https://cenvora.com/services",
    "telephone": "+44 20 7946 0958",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "71-75 Shelton Street",
      "addressLocality": "London",
      "postalCode": "WC2H 9JQ",
      "addressCountry": "GB"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 51.5145,
      "longitude": -0.1235
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://twitter.com/cenvora",
      "https://linkedin.com/company/cenvora"
    ]
  };

  return (
    <>
      {/* Structured SEO Data for Search Engines & LLMs */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Decorative Grid and Blur Elements */}
      <div className="bg-grid"></div>
      <div className="bg-glow-spot"></div>

      {/* Sticky Navigation Bar */}
      <nav className="navbar relative-z">
        <div className="container navbar-inner">
          <a href="#" className="logo-link">
            Cenvora <span className="logo-dot"></span>
            <span style={{ fontSize: '0.8rem', fontWeight: '500', color: 'var(--color-cyan)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Services</span>
          </a>
          
          <div className="nav-links">
            <a href="#solutions" className="nav-link">Niches</a>
            <a href="#pillars" className="nav-link">Offerings</a>
            <a href="#blueprint-wizard" className="nav-link">System Builder</a>
            <a href="#faqs" className="nav-link">FAQs</a>
            <button 
              onClick={() => selectNicheAndScroll("")}
              className="btn-primary" 
              style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '0.85rem' }}
            >
              Get Blueprint
            </button>
          </div>

          <button 
            className="nav-toggle-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Sliding Mobile Menu Drawer */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <a href="#solutions" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Niches</a>
        <a href="#pillars" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>Offerings</a>
        <a href="#blueprint-wizard" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>System Builder</a>
        <a href="#faqs" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>FAQs</a>
        <button 
          onClick={() => { setMobileMenuOpen(false); selectNicheAndScroll(""); }}
          className="btn-primary" 
          style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}
        >
          Get Free Blueprint Call
        </button>
      </div>

      {/* Hero Section */}
      <header className="section relative-z" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div className="hero-content">
            <span className="hero-tag">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '14px', height: '14px' }}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0114 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
              </svg>
              UK Enterprise Compliance & GDPR Certified
            </span>
            <h1 className="text-headline">
              Run Your Service Business <br/>
              <span className="text-gradient">On Absolute Autopilot</span>
            </h1>
            <p className="text-subhead">
              We design and engineer bespoke CRM, ERP, EMR, and native mobile apps that eliminate scheduling leaks, automate invoicing, and streamline your customer operations. Built in weeks, compliant with UK regulations.
            </p>
            <div className="hero-buttons">
              <button 
                onClick={() => selectNicheAndScroll("")}
                className="btn-primary pulse-glow"
              >
                Book Systems Blueprint Call
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
              <a href="#solutions" className="btn-secondary">
                Explore Solutions By Niche
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* UK Trust & Compliance Banner */}
      <section className="trust-banner relative-z">
        <div className="container">
          <p className="trust-title">Our System Architectures Integrate With & Meet Standards of</p>
          <div className="trust-logos">
            <div className="trust-logo-item">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
              NHS Digital Standard
            </div>
            <div className="trust-logo-item">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
              </svg>
              ICO GDPR Register
            </div>
            <div className="trust-logo-item">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.11-.9-2-2-2zm0 14H4V12h16v6zm0-10H4V6h16v2z" />
              </svg>
              Stripe Payments
            </div>
            <div className="trust-logo-item">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm4.24 16L12 15.45 7.77 18l1.12-4.81-3.73-3.23 4.92-.42L12 5l1.92 4.54 4.92.42-3.73 3.23L16.23 18z" />
              </svg>
              99.9% SLA Guarantee
            </div>
          </div>
        </div>
      </section>

      {/* Solutions / Bento Grid Section */}
      <section id="solutions" className="section relative-z">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="text-headline" style={{ fontSize: '2.25rem' }}>Niche Software Systems</h2>
            <p className="text-subhead" style={{ maxWidth: '700px' }}>
              We build specialized operational engines tailored for medical practices, dentist clinics, car rentals, and high-growth services. Own your infrastructure with zero recurring license constraints.
            </p>
          </div>

          <div className="bento-grid">
            
            {/* Dentists */}
            <div className="bento-card col-6">
              <div className="bento-card-header">
                <div className="bento-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                  </svg>
                </div>
                <span className="bento-card-badge">EMR & Booking</span>
              </div>
              <h3 className="bento-card-title">Dentist & Dental Practices</h3>
              <p className="bento-card-text">
                Centralized patient charting (EMR), automated NHS/private billing pathways, and automated appointment reminders. Clinically-aligned design optimized for practice efficiency.
              </p>
              <ul className="bento-card-features">
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Automated NHS & Private billing systems
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  SMS/WhatsApp reminders (34% no-show drop)
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Secure patient intake and consent portal
                </li>
              </ul>
              <button 
                onClick={() => selectNicheAndScroll("Dentist")}
                className="btn-secondary" 
                style={{ marginTop: '2rem', padding: '10px 20px', fontSize: '0.85rem' }}
              >
                Select Dentist System
              </button>
            </div>

            {/* Doctors */}
            <div className="bento-card col-6">
              <div className="bento-card-header">
                <div className="bento-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                  </svg>
                </div>
                <span className="bento-card-badge">Clinical EMR</span>
              </div>
              <h3 className="bento-card-title">Medical & Private Clinics</h3>
              <p className="bento-card-text">
                Fully HIPAA and GDPR compliant electronic medical records. Scalable patient intake grids, prescription management, calendar booking engines, and digital check-ins.
              </p>
              <ul className="bento-card-features">
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  NHS and private prescription creation
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  GDPR encrypted clinical history storage
                </li>
                <li>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Custom intake forms feeding clinic CRM
                </li>
              </ul>
              <button 
                onClick={() => selectNicheAndScroll("Doctor")}
                className="btn-secondary" 
                style={{ marginTop: '2rem', padding: '10px 20px', fontSize: '0.85rem' }}
              >
                Select Clinic System
              </button>
            </div>

            {/* Car Rental */}
            <div className="bento-card col-8">
              <div className="bento-card-header">
                <div className="bento-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.75a1.125 1.125 0 01-1.125-1.125V15h1.5a1.5 1.5 0 003 0h9.75a1.5 1.5 0 003 0h1.5v2.625c0 .621-.504 1.125-1.125 1.125H18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h-6m1.5-9h3.375c.621 0 1.125.504 1.125 1.125V15h-6V9.75z" />
                  </svg>
                </div>
                <span className="bento-card-badge">Fleet ERP</span>
              </div>
              <h3 className="bento-card-title">Car Rental Agencies</h3>
              <p className="bento-card-text">
                Stop managing bookings on spreadsheets. Our fleet ERP automates booking availability grids, generates digital hire agreements with electronic signature, handles Stripe pre-authorized damage deposit holds, and tracks maintenance cycles.
              </p>
              <ul className="bento-grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', listStyle: 'none', margin: '1rem 0 0 0', padding: 0 }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px', color: 'var(--color-cyan)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Stripe damage deposit holds
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px', color: 'var(--color-cyan)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  E-sign rental contracts
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px', color: 'var(--color-cyan)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  Real-time fleet calendar
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px', color: 'var(--color-cyan)' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  DVLA license check integrations
                </li>
              </ul>
              <button 
                onClick={() => selectNicheAndScroll("Car Rental")}
                className="btn-secondary" 
                style={{ marginTop: '2rem', padding: '10px 20px', fontSize: '0.85rem', alignSelf: 'flex-start' }}
              >
                Select Fleet System
              </button>
            </div>

            {/* Custom SMBs */}
            <div className="bento-card col-4">
              <div className="bento-card-header">
                <div className="bento-icon-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                  </svg>
                </div>
                <span className="bento-card-badge">Custom</span>
              </div>
              <h3 className="bento-card-title">Professional & Local Services</h3>
              <p className="bento-card-text">
                Custom quotes, automated task checklists, and modern client portal web apps tailored to your unique service pipeline.
              </p>
              <button 
                onClick={() => selectNicheAndScroll("Other")}
                className="btn-secondary" 
                style={{ marginTop: 'auto', padding: '10px 20px', fontSize: '0.85rem' }}
              >
                Build Custom System
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Service Pillars Section */}
      <section id="pillars" className="section relative-z" style={{ background: 'rgba(5, 5, 5, 0.4)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="text-headline" style={{ fontSize: '2.25rem' }}>Core Software Pillars</h2>
            <p className="text-subhead" style={{ maxWidth: '600px' }}>
              We build custom software across four main categories. All systems are owned by you and scale indefinitely as your business grows.
            </p>
          </div>

          <div className="pillar-container">
            
            <div className="pillar-card">
              <div className="pillar-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94-3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </div>
              <h3 className="pillar-title">Custom CRMs</h3>
              <p className="pillar-desc">
                Streamline customer lifecycles. Send quotes, track follow-ups, handle client communications, and provide a premium portal for document sharing.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.128 16.556 18 12 18s-8.25-1.872-8.25-4.125v-3.75" />
                </svg>
              </div>
              <h3 className="pillar-title">Custom ERPs</h3>
              <p className="pillar-desc">
                Unify internal logistics. Manage fleet availability, handle billing and invoicing, automate payroll calculations, and track internal stock operations.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 01-2.25 2.25H12c-.621 0-1.125-.504-1.125-1.125v-1.5m3-12h-.008v.008H12V4.5z" />
                </svg>
              </div>
              <h3 className="pillar-title">Clinical EMRs</h3>
              <p className="pillar-desc">
                Secure patient clinical systems. Electronic medical records, treatment plans, clinical history, secure note charting, and NHS-standard security controls.
              </p>
            </div>

            <div className="pillar-card">
              <div className="pillar-icon">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" style={{ width: '24px', height: '24px' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
                </svg>
              </div>
              <h3 className="pillar-title">Web & Apps</h3>
              <p className="pillar-desc">
                Stunning, responsive frontends. Online client booking portals, patient booking schedules, client dashboards, and native mobile apps (iOS/Android).
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ROI & System Builder Interactive Lead Wizard */}
      <section id="blueprint-wizard" className="section relative-z" style={{ scrollMarginTop: '80px' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <span className="hero-tag" style={{ color: 'var(--color-purple)' }}>Interactive Architecture Builder</span>
            <h2 className="text-headline" style={{ fontSize: '2.25rem' }}>Design Your Custom System</h2>
            <p className="text-subhead" style={{ maxWidth: '600px' }}>
              Select your business profile below. Our wizard will outline the key system modules required and schedule a blueprint presentation call.
            </p>
          </div>

          <div className="wizard-box">
            
            {/* Step Indicators */}
            <div className="wizard-progress-bar">
              <div 
                className="wizard-progress-fill" 
                style={{ 
                  width: wizardStep === 1 ? '33%' : wizardStep === 2 ? '66%' : wizardStep === 3 ? '95%' : '100%',
                  background: wizardStep === 4 ? 'var(--color-cyan)' : 'var(--gradient-primary)'
                }}
              ></div>
            </div>

            <form onSubmit={handleSubmit}>
              
              {/* STEP 1: BUSINESS TYPE */}
              {wizardStep === 1 && (
                <div className="animate-fade-up">
                  <h3 className="wizard-step-title">What type of business system do you need?</h3>
                  <div className="option-grid">
                    <div 
                      className={`option-card ${formData.businessType === "Dentist" ? "selected" : ""}`}
                      onClick={() => handleBusinessTypeSelect("Dentist")}
                    >
                      <div className="option-circle"></div>
                      <div className="option-details">
                        <span className="option-label">Dentist Practice</span>
                        <span className="option-desc">Dental EMR, scheduling & NHS forms</span>
                      </div>
                    </div>

                    <div 
                      className={`option-card ${formData.businessType === "Doctor" ? "selected" : ""}`}
                      onClick={() => handleBusinessTypeSelect("Doctor")}
                    >
                      <div className="option-circle"></div>
                      <div className="option-details">
                        <span className="option-label">Medical / Wellness Clinic</span>
                        <span className="option-desc">Clinical records, booking & GDPR files</span>
                      </div>
                    </div>

                    <div 
                      className={`option-card ${formData.businessType === "Car Rental" ? "selected" : ""}`}
                      onClick={() => handleBusinessTypeSelect("Car Rental")}
                    >
                      <div className="option-circle"></div>
                      <div className="option-details">
                        <span className="option-label">Car Rental Agency</span>
                        <span className="option-desc">Fleet grids, deposits & digital leases</span>
                      </div>
                    </div>

                    <div 
                      className={`option-card ${formData.businessType === "Other" ? "selected" : ""}`}
                      onClick={() => handleBusinessTypeSelect("Other")}
                    >
                      <div className="option-circle"></div>
                      <div className="option-details">
                        <span className="option-label">Professional / Other Services</span>
                        <span className="option-desc">CRM, invoicing & custom work portals</span>
                      </div>
                    </div>
                  </div>

                  <h3 className="wizard-step-title" style={{ fontSize: '1.25rem', marginTop: '2rem' }}>Approximate monthly transaction/booking volume:</h3>
                  <div className="option-grid">
                    {["Under 100", "100 - 500", "500 - 2,500", "2,500+"].map((vol) => (
                      <div 
                        key={vol}
                        className={`option-card ${formData.monthlyVolume === vol ? "selected" : ""}`}
                        onClick={() => handleVolumeSelect(vol)}
                        style={{ padding: '1rem' }}
                      >
                        <div className="option-circle"></div>
                        <span className="option-label">{vol} bookings / month</span>
                      </div>
                    ))}
                  </div>

                  <div className="wizard-footer">
                    <span style={{ color: 'var(--color-muted)', fontSize: '0.85rem' }}>Step 1 of 3</span>
                    <button 
                      type="button" 
                      onClick={nextStep}
                      disabled={!formData.businessType || !formData.monthlyVolume}
                      className="btn-primary"
                    >
                      Next Step
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: BOTTLENECKS */}
              {wizardStep === 2 && (
                <div className="animate-fade-up">
                  <h3 className="wizard-step-title">What is the primary bottleneck in your operations?</h3>
                  <div className="option-grid" style={{ gridTemplateColumns: '1fr' }}>
                    
                    <div 
                      className={`option-card ${formData.primaryPainPoint === "admin" ? "selected" : ""}`}
                      onClick={() => handlePainPointSelect("admin")}
                    >
                      <div className="option-circle"></div>
                      <div className="option-details">
                        <span className="option-label">Losing hours to manual admin, spreadsheets & email follow-ups</span>
                        <span className="option-desc">Need automated CRM pipelines and custom auto-replies</span>
                      </div>
                    </div>

                    <div 
                      className={`option-card ${formData.primaryPainPoint === "scheduling" ? "selected" : ""}`}
                      onClick={() => handlePainPointSelect("scheduling")}
                    >
                      <div className="option-circle"></div>
                      <div className="option-details">
                        <span className="option-label">Scheduling leaks, no-shows & double bookings</span>
                        <span className="option-desc">Need SMS/WhatsApp calendar triggers and live booking checkins</span>
                      </div>
                    </div>

                    <div 
                      className={`option-card ${formData.primaryPainPoint === "billing" ? "selected" : ""}`}
                      onClick={() => handlePainPointSelect("billing")}
                    >
                      <div className="option-circle"></div>
                      <div className="option-details">
                        <span className="option-label">Invoicing issues, slow billing collections & payment tracking</span>
                        <span className="option-desc">Need integrated Stripe/GoCardless flows and auto invoices</span>
                      </div>
                    </div>

                    <div 
                      className={`option-card ${formData.primaryPainPoint === "customer_portal" ? "selected" : ""}`}
                      onClick={() => handlePainPointSelect("customer_portal")}
                    >
                      <div className="option-circle"></div>
                      <div className="option-details">
                        <span className="option-label">Lack of a premium customer-facing portal or native mobile app</span>
                        <span className="option-desc">Need a stunning customer frontend linked directly to our core CRM</span>
                      </div>
                    </div>

                  </div>

                  <div className="wizard-footer">
                    <button type="button" onClick={prevStep} className="btn-secondary">
                      Back
                    </button>
                    <span style={{ color: 'var(--color-muted)', fontSize: '0.85rem' }}>Step 2 of 3</span>
                    <button 
                      type="button" 
                      onClick={nextStep}
                      disabled={!formData.primaryPainPoint}
                      className="btn-primary"
                    >
                      Next Step
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: CONTACT INFO */}
              {wizardStep === 3 && (
                <div className="animate-fade-up">
                  <h3 className="wizard-step-title">Who should we send the system blueprint to?</h3>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                    <div className="input-group">
                      <label className="input-label">Full Name</label>
                      <input 
                        type="text" 
                        name="clientName"
                        value={formData.clientName}
                        onChange={handleInputChange}
                        required
                        placeholder="John Doe" 
                        className="input-field" 
                      />
                    </div>
                    <div className="input-group">
                      <label className="input-label">Company Name</label>
                      <input 
                        type="text" 
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        required
                        placeholder="Apex Services Ltd" 
                        className="input-field" 
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginTop: '0.5rem' }}>
                    <div className="input-group">
                      <label className="input-label">Work Email</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="john@company.co.uk" 
                        className="input-field" 
                      />
                    </div>
                    <div className="input-group">
                      <label className="input-label">UK Mobile Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        placeholder="+44 7911 123456" 
                        className="input-field" 
                      />
                    </div>
                  </div>

                  <div className="wizard-footer">
                    <button type="button" onClick={prevStep} className="btn-secondary">
                      Back
                    </button>
                    <span style={{ color: 'var(--color-muted)', fontSize: '0.85rem' }}>Step 3 of 3</span>
                    <button 
                      type="submit" 
                      disabled={isSubmitting || !formData.clientName || !formData.businessName || !formData.email || !formData.phone}
                      className="btn-primary"
                    >
                      {isSubmitting ? (
                        <>
                          Generating Blueprint...
                          <span className="logo-dot" style={{ animation: 'pulse-glow 1s infinite' }}></span>
                        </>
                      ) : (
                        <>
                          Request System Blueprint
                          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" style={{ width: '16px', height: '16px' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0110 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0114 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4: SUCCESS SCREEN */}
              {wizardStep === 4 && (
                <div className="animate-fade-up" style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                  <div className="bento-icon-wrapper" style={{ margin: '0 auto 1.5rem auto', width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.15)', color: 'var(--color-cyan)', border: '2px solid var(--color-cyan)' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" style={{ width: '32px', height: '32px' }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </div>
                  <h3 className="wizard-step-title" style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Blueprint Calculation Complete!</h3>
                  <p style={{ color: 'var(--color-neutral)', fontSize: '1.05rem', maxWidth: '500px', margin: '0 auto' }}>
                    Thank you, {formData.clientName}. We have mapped the required modules for your <strong style={{ color: 'var(--color-cyan)' }}>{formData.businessType} system</strong>. 
                  </p>
                  <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)', borderRadius: '16px', padding: '1.5rem', margin: '2rem auto', maxWidth: '550px', textAlign: 'left' }}>
                    <h4 style={{ fontSize: '0.95rem', color: 'var(--color-cyan)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Draft System Configuration:</h4>
                    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.9rem' }}>
                      <li>⚡ <strong>Core Infrastructure:</strong> Private UK Cloud Instance (GDPR Compliant)</li>
                      <li>🛡️ <strong>Compliance Module:</strong> {formData.businessType === "Dentist" || formData.businessType === "Doctor" ? "NHS-EMR Medical Cryptography Standard" : "Direct GDPR Data Controller Safe Storage"}</li>
                      <li>💳 <strong>Integrations:</strong> Stripe webhook gateway, GoCardless direct-debit engine</li>
                      <li>📊 <strong>Business Intelligence:</strong> Live utilization metrics & accounting synchronization</li>
                    </ul>
                  </div>
                  <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem', maxWidth: '500px', margin: '0 auto 2rem auto' }}>
                    Our UK Solutions Engineer will contact you at <strong>{formData.phone}</strong> or <strong>{formData.email}</strong> within 2 business hours to schedule the interactive blueprint walk-through.
                  </p>
                  <button 
                    type="button" 
                    onClick={() => {
                      setFormData({
                        businessType: "",
                        primaryPainPoint: "",
                        monthlyVolume: "",
                        clientName: "",
                        businessName: "",
                        email: "",
                        phone: "",
                      });
                      setWizardStep(1);
                    }}
                    className="btn-secondary"
                  >
                    Configure Another System
                  </button>
                </div>
              )}

            </form>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section id="faqs" className="section relative-z" style={{ background: 'rgba(5, 5, 5, 0.4)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 className="text-headline" style={{ fontSize: '2.25rem' }}>Frequently Asked Questions</h2>
            <p className="text-subhead" style={{ maxWidth: '600px' }}>
              Answers to high-intent questions about UK business systems compliance, data ownership, and build timelines.
            </p>
          </div>

          <div className="faq-list">
            
            <div className={`faq-item ${activeFaq === 0 ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(0)}>
                How long does it take to deliver a custom CRM or ERP system?
                <svg className="faq-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                We design and launch fully functional systems in weeks, not months. By utilizing Cenvora’s pre-compiled operational modules (including billing engines, notification queues, and identity management), we bypass standard backend bottlenecks and focus purely on your custom front-end workflow and specific UK business rules.
              </div>
            </div>

            <div className={`faq-item ${activeFaq === 1 ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(1)}>
                Is the EMR system compliant with UK NHS & GDPR regulations?
                <svg className="faq-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                Yes, absolutely. Our clinic and dental systems are engineered strictly inside UK-based AWS/Cloudinary environments (London Region) ensuring GDPR compliance. All Electronic Medical Records (EMR) are stored using AES-256 database-level encryption with granular access controls (RBAC) and full audit logs, matching NHS security guidelines.
              </div>
            </div>

            <div className={`faq-item ${activeFaq === 2 ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(2)}>
                Do we own the software code or is it a SaaS subscription?
                <svg className="faq-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                You own 100% of the custom IP and the application code. Unlike off-the-shelf software like Salesforce or Marg where you pay heavy licensing fees per staff member, a Cenvora custom system gives you complete asset ownership. You can host it yourself, or utilize our premium maintenance/hosting package starting at just £79/month.
              </div>
            </div>

            <div className={`faq-item ${activeFaq === 3 ? 'active' : ''}`}>
              <button className="faq-question" onClick={() => toggleFaq(3)}>
                What payment methods and UK services do you integrate with?
                <svg className="faq-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div className="faq-answer">
                Our integrations include Stripe (credit cards/pre-authorization deposit holds for car rentals), GoCardless (direct debit bookings), DVLA API (driver checks), SMS/WhatsApp business APIs, and accounting software (QuickBooks, Xero, Sage).
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Page Footer */}
      <footer className="footer relative-z">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <a href="#" className="logo-link">
                Cenvora <span className="logo-dot"></span>
              </a>
              <p>
                Bespoke systems engineering and automation agency. Build custom CRM, ERP, EMR, and client web apps. 
              </p>
            </div>
            <div>
              <h4 className="footer-title">Solutions</h4>
              <ul className="footer-links">
                <li><button onClick={() => selectNicheAndScroll("Dentist")}>Dentist EMR</button></li>
                <li><button onClick={() => selectNicheAndScroll("Doctor")}>Private Clinic EMR</button></li>
                <li><button onClick={() => selectNicheAndScroll("Car Rental")}>Car Rental Fleet ERP</button></li>
                <li><button onClick={() => selectNicheAndScroll("Other")}>Custom SMB Systems</button></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-title">Company</h4>
              <ul className="footer-links">
                <li><a href="https://cenvora.com/about">About Cenvora</a></li>
                <li><a href="https://cenvora.com/blog">Blog</a></li>
                <li><a href="https://cenvora.com/careers">Careers</a></li>
                <li><a href="https://cenvora.com/contact">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-title">UK Office</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-muted)', lineHeight: '1.5' }}>
                Cenvora Systems Ltd<br />
                71-75 Shelton Street<br />
                Covent Garden, London<br />
                WC2H 9JQ<br />
                <span style={{ color: 'var(--color-cyan)', display: 'inline-block', marginTop: '0.5rem' }}>solutions@cenvora.com</span>
              </p>
            </div>
          </div>

          <div className="footer-bottom">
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

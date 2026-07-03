import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Cenvora Services | Custom CRM, ERP, EMR & Customer Web/App Systems",
  description: "Enterprise-grade digital systems tailored for UK service businesses. We build custom CRM, ERP, EMR systems, patient portals, fleet booking apps, and websites for dentists, clinics, and car rentals. Compliant with NHS/GDPR standards.",
  keywords: "custom crm dentists uk, emr software clinics london, car rental booking erp, custom app development services uk, business automation software",
  alternates: {
    canonical: "https://cenvora.app/services",
  },
  openGraph: {
    title: "Cenvora Services | Custom CRM, ERP, EMR & Customer Web/App Systems",
    description: "Bespoke digital operations systems for UK clinics, dentists, car rentals, and businesses.",
    url: "https://cenvora.app/services",
    siteName: "Cenvora",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body style={{
        backgroundColor: '#000000',
        color: '#f5f5f7',
        fontFamily: 'var(--font-inter), sans-serif',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {children}
      </body>
    </html>
  );
}

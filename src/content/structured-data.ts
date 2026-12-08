import { brandFiles, clinics, contact, siteDescription, siteName, siteUrl } from "./clinic";

const specialty = { eye: "Optometric", kids: "Pediatric" } as const;

export function clinicJsonLd() {
  const shared = {
    telephone: contact.phoneE164,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rm 213, Plaza Medica Bldg., Panganiban Drive, Brgy. Triangulo",
      addressLocality: "Naga City",
      addressRegion: "Camarines Sur",
      postalCode: "4400",
      addressCountry: "PH",
    },
    geo: { "@type": "GeoCoordinates", latitude: 13.6226887, longitude: 123.1907136 },
    hasMap: contact.mapUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "17:00",
      },
    ],
  };
  return {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    url: siteUrl,
    description: siteDescription,
    logo: `${siteUrl}${brandFiles.logo}`,
    sameAs: [contact.facebookUrl],
    ...shared,
    department: clinics.map((clinic) => ({
      "@type": "MedicalClinic",
      name: clinic.name,
      medicalSpecialty: specialty[clinic.id],
      availableService: clinic.services.map((name) => ({ "@type": "MedicalProcedure", name })),
      employee: {
        "@type": "Physician",
        name: `${clinic.doctor}, ${clinic.credential}`,
        description: clinic.role,
      },
      ...shared,
    })),
  };
}

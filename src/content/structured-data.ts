import { clinics, contact, fullAddress, siteDescription, siteName, siteUrl } from "./clinic";

const specialty = { eye: "Optometric", kids: "Pediatric" } as const;

export function clinicJsonLd() {
  const shared = {
    telephone: contact.phoneE164,
    address: { "@type": "PostalAddress", streetAddress: fullAddress, addressCountry: "PH" },
  };
  return {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    url: siteUrl,
    description: siteDescription,
    logo: `${siteUrl}/icon.svg`,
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

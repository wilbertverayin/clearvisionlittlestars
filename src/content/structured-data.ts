import { clinics, contact, siteDescription, siteName, siteUrl, type Clinic } from "./clinic";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function to24h(time: string) {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === "PM") hours += 12;
  return `${String(hours).padStart(2, "0")}:${match[2]}`;
}

/** Turns rows like "Monday to Friday" / "8:00 AM to 6:00 PM" into schema.org hours; skips "Closed" and "Emergency only". */
function openingHours(clinic: Clinic) {
  return clinic.hours.flatMap((row) => {
    const [opens, closes] = row.time.split(" to ").map(to24h);
    if (!opens || !closes) return [];
    const [from, to = from] = row.days.split(" to ").map((d) => d.trim());
    const start = DAYS.indexOf(from);
    const end = DAYS.indexOf(to);
    if (start < 0 || end < start) return [];
    return [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS.slice(start, end + 1), opens, closes }];
  });
}

const specialty: Record<Clinic["id"], string> = { eye: "Optometric", kids: "Pediatric" };

export function clinicJsonLd() {
  const shared = {
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.addressLines.length
      ? { address: { "@type": "PostalAddress", streetAddress: contact.addressLines.join(", ") } }
      : {}),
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
    department: Object.values(clinics).map((clinic) => ({
      "@type": "MedicalClinic",
      name: clinic.name,
      description: clinic.tagline,
      medicalSpecialty: specialty[clinic.id],
      availableService: clinic.services.map((s) => ({ "@type": "MedicalProcedure", name: s.title, description: s.description })),
      openingHoursSpecification: openingHours(clinic),
      ...shared,
    })),
  };
}

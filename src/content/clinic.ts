export type ClinicId = "eye" | "kids";

export const siteUrl = "https://clearvisionlittlestars.visibleclinic.com";
export const siteName = "ClearVision Eye Clinic & Little Stars Pediatric Clinic";
export const siteDescription =
  "Eye care and pediatric care under one roof. From routine eye exams and vision correction to newborn check-ups and immunizations.";

export type Service = { title: string; description: string };

export type HoursRow = { days: string; time: string };

export type Clinic = {
  id: ClinicId;
  name: string;
  shortName: string;
  kind: string;
  tagline: string;
  services: Service[];
  hours: HoursRow[];
  bookLabel: string;
  bookSubject: string;
};

type Contact = {
  phone: string;
  email: string;
  emailNote: string;
  addressLines: string[];
  addressNote: string;
};

export const contact: Contact = {
  phone: "",
  email: "",
  emailNote: "",
  addressLines: [],
  addressNote: "",
};

export const phoneHref = contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, "")}` : null;
export const emailHref = contact.email ? `mailto:${contact.email}` : null;
export const hasAddress = contact.addressLines.length > 0;
export const hasContact = Boolean(phoneHref || emailHref || hasAddress);

export const clinics: Record<ClinicId, Clinic> = {
  eye: {
    id: "eye",
    name: "ClearVision Eye Clinic",
    shortName: "ClearVision",
    kind: "Eye clinic",
    tagline: "Advanced eye care with personalized treatment plans.",
    services: [
      {
        title: "Comprehensive Eye Exams",
        description: "Complete vision assessments for all ages with state-of-the-art equipment.",
      },
      {
        title: "Vision Correction",
        description: "Glasses, contact lenses, and treatment options for refractive errors.",
      },
      {
        title: "Eye Disease Treatment",
        description: "Diagnosis and treatment of glaucoma, cataracts, and other eye conditions.",
      },
    ],
    hours: [
      { days: "Monday to Friday", time: "8:00 AM to 6:00 PM" },
      { days: "Saturday", time: "9:00 AM to 4:00 PM" },
      { days: "Sunday", time: "Closed" },
    ],
    bookLabel: "Book Eye Examination",
    bookSubject: "Eye examination appointment",
  },
  kids: {
    id: "kids",
    name: "Little Stars Pediatric Clinic",
    shortName: "Little Stars",
    kind: "Pediatric clinic",
    tagline: "Gentle, comprehensive care for your little ones.",
    services: [
      {
        title: "Newborn Check-ups",
        description: "Complete health assessments for your newest family member.",
      },
      {
        title: "Immunizations",
        description: "Up-to-date vaccinations following recommended pediatric schedules.",
      },
      {
        title: "General Pediatric Care",
        description: "Comprehensive healthcare for children from infancy through adolescence.",
      },
    ],
    hours: [
      { days: "Monday to Friday", time: "7:00 AM to 7:00 PM" },
      { days: "Saturday", time: "8:00 AM to 5:00 PM" },
      { days: "Sunday", time: "Emergency only" },
    ],
    bookLabel: "Schedule Pediatric Visit",
    bookSubject: "Pediatric visit appointment",
  },
};

export const about = {
  heading: "Committed to your health and well-being.",
  lead:
    "At ClearVision Eye Clinic & Little Stars Pediatric Clinic, we understand that healthcare is more than just treating symptoms. It's about building relationships, providing comfort, and supporting our patients through every stage of their lives.",
  body:
    "Our experienced team of healthcare professionals is dedicated to delivering personalized care that meets the unique needs of each patient. From your child's first check-up to comprehensive eye care for the whole family, we're here to help you maintain optimal health.",
  values: [
    { title: "Compassionate Care", description: "We treat every patient with kindness, empathy, and respect." },
    { title: "Family-Centered", description: "Comprehensive care for patients of all ages, from newborns to seniors." },
    { title: "Excellence", description: "Committed to providing the highest quality medical care." },
    { title: "Always Available", description: "Supporting our patients every step of their healthcare journey." },
  ],
  promise:
    "We are committed to helping our patients every step of the way, providing comprehensive care with compassion, expertise, and a genuine dedication to your health and well-being.",
};

export type NoteIcon = "calendar" | "clock" | "shield" | "eye" | "map" | "mail";

export const parentNotes: { title: string; body: string; icon: NoteIcon }[] = [
  { title: "Open on Saturdays", body: "Both clinics are open on Saturdays, handy for school-age kids.", icon: "calendar" },
  { title: "Sunday emergencies", body: "Little Stars is open on Sundays for pediatric emergencies only.", icon: "clock" },
  { title: "Vaccines on schedule", body: "Up-to-date vaccinations following recommended pediatric schedules.", icon: "shield" },
  { title: "Eyes checked at any age", body: "Complete vision assessments for all ages, from little ones to grown-ups.", icon: "eye" },
  ...(hasAddress && contact.addressNote ? [{ title: "Getting here", body: contact.addressNote, icon: "map" as const }] : []),
  ...(emailHref && contact.emailNote ? [{ title: "Quick replies", body: contact.emailNote, icon: "mail" as const }] : []),
];

export const heroIntro =
  "From routine eye exams and vision correction to newborn check-ups and pediatric care, we provide a full range of services with compassionate, professional care.";

export function bookingHref(clinic: Clinic) {
  if (emailHref) return `${emailHref}?subject=${encodeURIComponent(clinic.bookSubject)}`;
  return phoneHref;
}

export const bookingOpen = Boolean(emailHref || phoneHref);

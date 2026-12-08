// All copy and facts on the page come from the clinic's own materials: the logo,
// the doctors' banner, and the details the clinic sent. Leave a value empty when
// the clinic has not given it yet; the page hides what is empty instead of guessing.

export const siteUrl = "https://clearvisionlittlestars.visibleclinic.com";
export const siteName = "ClearVision Eye Clinic & Little Stars Pediatric Clinic";
export const intro =
  "We provide a full range of services; from routine eye exams, vision correction, and treatment of eye diseases to newborn check-ups, immunizations, and general pediatric care.";
export const siteDescription =
  "Eye care and pediatric care in one clinic: eye exams, vision correction and ocular surgery with Dr. Edward Paul P. Orain, DPBO, and newborn check-ups, immunizations and child care with Dr. Xanina Xandra A. Santos-Orain, DPPS.";
export const tagline = {
  before: "Where ",
  kids: "Little Patients",
  middle: " Come First, and Your ",
  eye: "Vision",
  after: " is Our Mission.",
};

export const contact = {
  phoneDisplay: "0918 774 0393",
  phoneE164: "+639187740393",
  address: "RM 213, Plaza Medica Bldg.",
  // City or barangay for the address line and the map search; not given yet.
  locality: "",
  facebookName: "ClearVision Eye Clinic and Little Stars Pediatric Clinic",
  // The Facebook page URL; not given yet. The schedule post below is public.
  facebookUrl: "",
  schedulePostUrl: "https://www.facebook.com/photo/?fbid=122192393174941211",
};

export const phoneHref = `tel:${contact.phoneE164}`;
export const fullAddress = [contact.address, contact.locality].filter(Boolean).join(", ");
export const mapHref = contact.locality
  ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Plaza Medica Bldg ${contact.locality}`)}`
  : null;

export type ClinicId = "kids" | "eye";

export type Clinic = {
  id: ClinicId;
  name: string;
  doctor: string;
  credential: string;
  role: string;
  services: string[];
};

// Order follows the banner: Little Stars on the left, ClearVision on the right.
export const clinics: Clinic[] = [
  {
    id: "kids",
    name: "Little Stars Pediatric Clinic",
    doctor: "Dr. Xanina Xandra A. Santos-Orain",
    credential: "DPPS",
    role: "Board certified pediatrician",
    services: [
      "Well child and adolescent care",
      "Sick child consultations",
      "Newborn and well baby check-up",
      "Immunization update",
      "Preventive health care and anticipatory guidance",
      "Ear piercing",
    ],
  },
  {
    id: "eye",
    name: "ClearVision Eye Clinic",
    doctor: "Dr. Edward Paul P. Orain",
    credential: "DPBO",
    role: "Board certified eye specialist",
    services: [
      "Comprehensive eye exam",
      "Vision correction",
      "Treatment of various eye diseases",
      "Ocular surgeries",
    ],
  },
];

// Files the clinic supplies. Drop them in public/brand/ and the page picks them up
// at build time; until then each slot is left out.
export const brandFiles = {
  logo: "/brand/logo.png",
  doctors: "/brand/doctors.jpg",
  schedule: "/brand/schedule.jpg",
};

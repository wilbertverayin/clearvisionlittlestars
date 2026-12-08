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
  email: "littlestars052025@gmail.com",
  address: "Rm 213, Plaza Medica Bldg.",
  locality: "Panganiban Drive, Brgy. Triangulo, Naga City 4400",
  // Google Maps place for Plaza Medica Building, from the clinic.
  mapUrl:
    "https://www.google.com/maps/place/J5FR%2B27V+Plaza+Medica+Building,+Panganiban+Dr,+Naga+City,+Camarines+Sur/@13.6226887,123.1907136,17z/data=!3m1!4b1!4m6!3m5!1s0x33a18cb6232641df:0x8e197cd255764480!8m2!3d13.6226887!4d123.1907136!16s%2Fg%2F11gk111fx0",
  hours: "Monday to Saturday, 9:00 AM to 5:00 PM",
  facebookName: "ClearVision Eye Clinic and Little Stars Pediatric Clinic",
  facebookUrl: "https://www.facebook.com/profile.php?id=61578236330784",
  // Monthly schedule post; swap with public/brand/schedule.jpg each month.
  schedulePostUrl: "https://www.facebook.com/photo/?fbid=122195204414941211",
  scheduleMonth: "December 2026",
};

export const phoneHref = `tel:${contact.phoneE164}`;
export const fullAddress = [contact.address, contact.locality].filter(Boolean).join(", ");
export const mapHref = contact.mapUrl;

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

// Files from the clinic's Facebook page (logo, cover banner, monthly schedule).
// The page picks them up at build time and leaves a slot out if its file is missing.
export const brandFiles = {
  logo: "/brand/logo.jpg",
  doctors: "/brand/doctors.jpg",
  doctorsSize: { width: 742, height: 570 },
  schedule: "/brand/schedule.jpg",
  scheduleSize: { width: 1440, height: 960 },
};

export interface MedicalService {
  id: string;
  title: string;
  description: string;
  image: string;
  url?: string;
  fallbackImage?: string;
  credit?: string;
  source?: string;
  license?: string;
}

const catalogue: MedicalService[] = [
  {
    "id": "ivf",
    "title": "In Vitro Fertilisation (IVF)",
    "description": "IVF and assisted conception in Abuja. Find out what to expect and how to arrange a visit.",
    "url": "/services/ivf",
    "image": "/optimised/service-2.webp"
  },
  {
    "id": "obstetrics-gynecology",
    "title": "Obstetrics & Gynecology",
    "description": "Comprehensive women's health, pregnancy and maternity care.",
    "image": "/optimised/service-6.webp",
    "url": "/obstetrics-gynecology"
  },
  {
    "id": "paediatrics",
    "title": "Paediatrics",
    "description": "Dedicated healthcare services for infants, children and adolescents.",
    "image": "/optimised/service-5.webp"
  },
  {
    "id": "family-medicine-therapy",
    "title": "Family Medicine & Therapy",
    "description": "Holistic healthcare for individuals and families.",
    "image": "/optimised/service-14.webp"
  },
  {
    "id": "dental-clinic",
    "title": "Dental Clinic",
    "description": "Professional dental care and oral health services.",
    "image": "/optimised/service-16.webp"
  },
  {
    "id": "endocrinology",
    "title": "Endocrinology",
    "description": "Specialist care for hormonal and metabolic conditions.",
    "image": "/optimised/service-15.webp"
  },
  {
    "id": "pharmacy",
    "title": "Pharmacy",
    "description": "Prescription dispensing and guidance on how to use your medicines safely.",
    "image": "/optimised/service-pharmacy.webp",
    "url": "/services/pharmacy"
  },
  {
    "id": "physiotherapy-rehabilitation",
    "title": "Physiotherapy & Rehabilitation",
    "description": "Rehabilitation and physical therapy designed to restore mobility.",
    "image": "/optimised/service-23.webp"
  },
  {
    "id": "laboratory-services",
    "title": "Laboratory Services",
    "description": "Reliable diagnostic testing supported by modern laboratory facilities.",
    "image": "/optimised/service-8.webp"
  },
  {
    "id": "cardiology",
    "title": "Cardiology",
    "description": "Comprehensive cardiovascular care, heart health assessment and management of cardiovascular conditions.",
    "image": "/optimised/service-27.webp",
    "url": "/services/cardiology"
  },
  {
    "id": "rapid-response",
    "title": "Rapid Response",
    "description": "Prompt medical attention for urgent healthcare needs.",
    "image": "/optimised/service-21.webp"
  },
  {
    "id": "surgery",
    "title": "Surgery",
    "description": "Surgical services supported by experienced medical professionals.",
    "image": "/optimised/service-22.webp",
    "url": "/services/surgery"
  },
  {
    "id": "radiology",
    "title": "Radiology",
    "description": "Diagnostic imaging services supporting accurate clinical care.",
    "image": "/optimised/service-20.webp"
  },
  {
    "id": "eye-clinic",
    "title": "Eye Clinic",
    "description": "Comprehensive eye examinations and ophthalmic services.",
    "image": "/optimised/service-18.webp"
  },
  {
    "id": "anaesthesia-intensive-care",
    "title": "Anaesthesia & Intensive Care",
    "description": "Specialized anaesthesia and critical care services.",
    "image": "/optimised/service-17.webp"
  },
  {
    "id": "ent-clinic",
    "title": "E.N.T Clinic",
    "description": "Specialist care for ear, nose and throat conditions.",
    "image": "/optimised/service-19.webp"
  },
  {
    "id": "accident-emergency",
    "title": "Accident & Emergency",
    "description": "Urgent medical assessment and care for acute illness and injury.",
    "image": "/optimised/service-28.webp"
  },
  {
    "id": "general-out-patient-service",
    "title": "General Out-Patient Service",
    "description": "General medical consultations, routine assessment and follow-up care for outpatients.",
    "image": "/optimised/service-29.webp"
  },
  {
    "id": "renal-dialysis-spa",
    "title": "Renal Dialysis Spa",
    "description": "Dialysis care and support for patients with kidney conditions.",
    "image": "/optimised/service-30.webp",
    "url": "/renaldialysisspa"
  },
  {
    "id": "urology-andrology-clinic",
    "title": "Urology & Andrology Clinic",
    "description": "Consultations for urinary tract and male reproductive health concerns.",
    "image": "/optimised/service-31.webp",
    "url": "/andrology"
  }
];

const compareTitles = (a: { title: string }, b: { title: string }) =>
  a.title.localeCompare(b.title, "en", { sensitivity: "base", ignorePunctuation: true });

export const medicalServices = [...catalogue].sort(compareTitles);
export const HOME_SERVICE_LIMIT = 15;
export const featuredMedicalServices = medicalServices.slice(0, HOME_SERVICE_LIMIT);
export const remainingMedicalServices = medicalServices.slice(HOME_SERVICE_LIMIT);
export const serviceDirectoryUrl = (id: string) =>
  `${featuredMedicalServices.some((service) => service.id === id) ? "/" : "/services"}#${id}`;

// Keep existing specialist routes; navigate to the relevant directory card otherwise.
export const medicalServiceLinks = [
  ...medicalServices.map((service) => ({
    title: service.title,
    url: service.url ?? `/services/coming-soon/${service.id}`,
  })),
].sort(compareTitles);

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
    "title": "In-vitro Fertilization (IVF)",
    "description": "Specialized fertility and reproductive healthcare services.",
    "image": "/2.jpg"
  },
  {
    "id": "obstetrics-gynecology",
    "title": "Obstetrics & Gynecology",
    "description": "Comprehensive women's health, pregnancy and maternity care.",
    "image": "/6.jpg",
    "url": "/obstetrics-gynecology"
  },
  {
    "id": "paediatrics",
    "title": "Paediatrics",
    "description": "Dedicated healthcare services for infants, children and adolescents.",
    "image": "/5.jpg"
  },
  {
    "id": "family-medicine-therapy",
    "title": "Family Medicine & Therapy",
    "description": "Holistic healthcare for individuals and families.",
    "image": "/14.jpg"
  },
  {
    "id": "dental-clinic",
    "title": "Dental Clinic",
    "description": "Professional dental care and oral health services.",
    "image": "/16.jpg"
  },
  {
    "id": "endocrinology",
    "title": "Endocrinology",
    "description": "Specialist care for hormonal and metabolic conditions.",
    "image": "/15.jpg"
  },
  {
    "id": "physiotherapy-rehabilitation",
    "title": "Physiotherapy & Rehabilitation",
    "description": "Rehabilitation and physical therapy designed to restore mobility.",
    "image": "/23.jpg"
  },
  {
    "id": "laboratory-services",
    "title": "Laboratory Services",
    "description": "Reliable diagnostic testing supported by modern laboratory facilities.",
    "image": "/8.jpg"
  },
  {
    "id": "cardiology",
    "title": "Cardiology",
    "description": "Comprehensive cardiovascular care, heart health assessment and management of cardiovascular conditions.",
    "image": "/27.jpg",
    "url": "/services/cardiology"
  },
  {
    "id": "rapid-response",
    "title": "Rapid Response",
    "description": "Prompt medical attention for urgent healthcare needs.",
    "image": "/21.jpg"
  },
  {
    "id": "surgery",
    "title": "Surgery",
    "description": "Surgical services supported by experienced medical professionals.",
    "image": "/22.jpg",
    "url": "/services/surgery"
  },
  {
    "id": "radiology",
    "title": "Radiology",
    "description": "Diagnostic imaging services supporting accurate clinical care.",
    "image": "/20.jpg"
  },
  {
    "id": "eye-clinic",
    "title": "Eye Clinic",
    "description": "Comprehensive eye examinations and ophthalmic services.",
    "image": "/18.jpg"
  },
  {
    "id": "anaesthesia-intensive-care",
    "title": "Anaesthesia & Intensive Care",
    "description": "Specialized anaesthesia and critical care services.",
    "image": "/17.jpg"
  },
  {
    "id": "ent-clinic",
    "title": "E.N.T Clinic",
    "description": "Specialist care for ear, nose and throat conditions.",
    "image": "/19.jpg"
  },
  {
    "id": "accident-emergency",
    "title": "Accident & Emergency",
    "description": "Urgent medical assessment and care for acute illness and injury.",
    "image": "/28.jpg"
  },
  {
    "id": "general-out-patient-service",
    "title": "General Out-Patient Service",
    "description": "General medical consultations, routine assessment and follow-up care for outpatients.",
    "image": "/29.jpg"
  },
  {
    "id": "renal-dialysis-spa",
    "title": "Renal Dialysis Spa",
    "description": "Dialysis care and support for patients with kidney conditions.",
    "image": "/30.jpg",
    "url": "/renaldialysisspa"
  },
  {
    "id": "urology-andrology-clinic",
    "title": "Urology & Andrology Clinic",
    "description": "Consultations for urinary tract and male reproductive health concerns.",
    "image": "/31.jpg",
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
  `${featuredMedicalServices.some((service) => service.id === id) ? "/home" : "/services"}#${id}`;

// Keep existing specialist routes; navigate to the relevant directory card otherwise.
export const medicalServiceLinks = [
  ...medicalServices.map((service) => ({
    title: service.title,
    url: service.url ?? `/services/coming-soon/${service.id}`,
  })),
].sort(compareTitles);

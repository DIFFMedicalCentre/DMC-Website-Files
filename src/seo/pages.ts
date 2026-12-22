import { consultantsData } from "../components/consultants/ConsultantsData";

export const origin = "https://diffmedicalcentre.com";
export const hospitalName = "DIFF Medical Centre";
export const frontDesk = "+2348150871200";
export const street = "10 DIFF Road, off Oladipo Diya Road, Gudu District";
export const locationText = street + ", Abuja, Nigeria";
export const ivfPath = "/services/ivf";
export const guidePath = "/assisted-conception";

export interface PublicPage {
  path: string;
  title: string;
  description: string;
  label: string;
  image?: string;
  service?: string;
  type?: "AboutPage" | "ContactPage" | "MedicalWebPage" | "ProfilePage";
  person?: { name: string; specialty: string };
}

// Only listed public routes are eligible for pre-rendering and the sitemap.
// No patient fields, location queries, payment references or URL fragments enter this list.
export const pages: PublicPage[] = [
  {
    path: "/", label: "Home",
    title: "DIFF Medical Centre | Specialist Hospital in Abuja, Nigeria",
    description: "Find IVF and assisted conception, maternity care, paediatrics, surgery and other specialist services at DIFF Medical Centre in Gudu District, Abuja.",
  },
  {
    path: ivfPath, label: "IVF in Abuja", service: "In vitro fertilisation (IVF)", type: "MedicalWebPage",
    title: "IVF in Abuja, Nigeria | DIFF Medical Centre",
    description: "Contact the IVF team at DIFF Medical Centre in Abuja. Learn how to arrange a first visit, what IVF involves and what to ask about costs and success rates.",
    image: "/ivf/ivf-hero.jpg",
  },
  {
    path: guidePath, label: "Assisted conception", type: "MedicalWebPage",
    title: "Assisted Conception in Nigeria | DIFF Medical Centre",
    description: "Understand IVF and IUI, explore fertility assessment for both partners and plan the questions to ask at a first consultation in Abuja, Nigeria.",
    image: "/optimised/photo-4.webp",
  },
  {
    path: "/whyus", label: "Choosing a hospital",
    title: "How to Choose a Hospital in Nigeria | DIFF Medical Centre",
    description: "Compare hospitals by specialist availability, fees, travel and follow-up care. Find the right department and plan a visit to DIFF Medical Centre in Abuja.",
  },
  {
    path: "/about", label: "About DIFF", type: "AboutPage",
    title: "About DIFF Medical Centre | Gudu District, Abuja",
    description: "Read the story of DIFF Medical Centre, formerly DIFF Hospital, and learn about our mission, values and approach to patient care in Abuja, Nigeria.",
  },
  {
    path: "/contact", label: "Contact and directions", type: "ContactPage",
    title: "Contact DIFF Medical Centre | Gudu, Abuja, Nigeria",
    description: "Find DIFF Medical Centre at 10 DIFF Road, Gudu District, Abuja. Get directions, call the front desk on +234 815 087 1200 or find emergency contacts.",
  },
  {
    path: "/services", label: "More medical services",
    title: "More Medical Services in Abuja | DIFF Medical Centre",
    description: "Explore further services at DIFF Medical Centre in Abuja, including radiology, renal dialysis, surgery and urology. Return to the full directory from here.",
  },
  {
    path: "/consultants", label: "Consultants",
    title: "Specialist Doctors in Abuja | DIFF Medical Centre",
    description: "Meet DIFF Medical Centre’s consultants in Abuja. Explore their specialties, qualifications and clinic hours before requesting an appointment.",
    image: "/optimised/photo-1.webp",
  },
  {
    path: "/appointment", label: "Appointments",
    title: "Book an Appointment in Abuja or Online | DIFF Medical Centre",
    description: "Choose an in-person visit in Gudu, Abuja or a virtual consultation with DIFF Medical Centre. Find the appointment option that fits your needs.",
  },
  {
    path: "/obstetrics-gynecology", label: "Obstetrics and gynaecology", service: "Obstetrics and gynaecology",
    title: "Obstetrics and Gynaecology in Abuja | DIFF Medical Centre",
    description: "Explore pregnancy care, gynaecological surgery, family planning and fertility services at DIFF Medical Centre, Gudu District, Abuja.",
    image: "/optimised/photo-6.webp",
  },
  {
    path: "/andrology", label: "Andrology", service: "Andrology and male fertility",
    title: "Andrology and Male Fertility in Abuja | DIFF Medical Centre",
    description: "Learn about male fertility assessment, semen analysis and other services at the Andrology Service Unit at DIFF Medical Centre in Abuja.",
  },
  {
    path: "/renaldialysisspa", label: "Renal Dialysis Spa", service: "Renal dialysis",
    title: "Renal Dialysis Spa in Abuja | DIFF Medical Centre",
    description: "Explore the Renal Dialysis Spa at DIFF Medical Centre in Abuja and find out how to contact the hospital about dialysis care and appointments.",
    image: "/optimised/service-30.webp",
  },
  {
    path: "/services/cardiology", label: "Cardiology", service: "Cardiology",
    title: "Cardiology and Heart Care in Abuja | DIFF Medical Centre",
    description: "Find cardiology services, heart assessments and consultation information at DIFF Medical Centre in Gudu District, Abuja, Nigeria.",
    image: "/optimised/service-27.webp",
  },
  {
    path: "/services/pharmacy", label: "Pharmacy", service: "Hospital pharmacy", type: "MedicalWebPage",
    title: "24-Hour Pharmacy in Abuja | DIFF Medical Centre",
    description: "Visit DIFF Medical Centre’s pharmacy in Gudu, Abuja, for prescriptions, medicine reviews and counselling. Open 24 hours, including public holidays.",
    image: "/pharmacy/pharmacy-hero.webp",
  },
  {
    path: "/services/surgery", label: "Surgery", service: "Surgery",
    title: "Surgery Department in Abuja | DIFF Medical Centre",
    description: "Search the surgical procedure directory at DIFF Medical Centre in Abuja and contact the hospital about a surgical consultation.",
    image: "/optimised/service-22.webp",
  },
  ...consultantsData.map(({ id, name, specialty, user_image }) => ({
    path: "/consultant/" + id, label: name, image: user_image, type: "ProfilePage" as const,
    title: name + " | DIFF Medical Centre, Abuja",
    description: name + " – " + specialty.trim().replace(/\.$/, "") + ". See qualifications and clinic hours at DIFF Medical Centre, Abuja, Nigeria.",
    person: { name, specialty: specialty.trim().replace(/\.$/, "") },
  })),
];

export const redirects: Record<string,string> = {
  "/home": "/", "/contactus": "/contact",
  "/ivf": ivfPath, "/services/coming-soon/ivf": ivfPath,
  "/pharmacy": "/services/pharmacy", "/services/coming-soon/pharmacy": "/services/pharmacy",
  "/services/coming-soon/surgery": "/services/surgery",
};

export function resolvePage(pathname: string) {
  const clean = pathname.toLowerCase().replace(/\/+$/, "") || "/";
  return pages.find(page => page.path === (redirects[clean] || clean));
}

const nonPublic: Record<string, string> = {
  "/virtual-payment-return": "Payment return",
  "/virtual-portal": "Virtual consultation portal",
  "/virtualbooknow": "Virtual consultation request",
  "/inpersonbooknow": "In-person appointment request",
  "/privacy-policy": "Privacy Policy",
  "/feedbackform": "Patient feedback",
  "/testimonials": "Testimonials",
  "/socials": "Contact the team",
};

export function privateTitle(pathname: string) {
  const path = pathname.toLowerCase().replace(/\/+$/, "");
  return (nonPublic[path] || (path.startsWith("/services/coming-soon/") ? "Coming soon" : "Page unavailable")) + " | " + hospitalName;
}

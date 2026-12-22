import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import RouteHead from "./seo/RouteHead";
import { guidePath, ivfPath } from "./seo/pages";
import Home from "./pages/Home";
import MedicalServices from "./pages/MedicalServices";
import SurgeryDepartment from "./pages/SurgeryDepartment";
import About from "./pages/About";
import Contact from "./pages/ContactUs";
import Appointment from "./pages/Appointment";
import NoPage from "./pages/NoPage";
import WhyUs from "./pages/WhyUs";
import Consultants from "./pages/Consultants";
import ConsultantDetails from "./components/consultants/ConsultantsDetails";
import Obgyn from "./pages/Obgyn";
import Andrology from "./pages/Andrology";
import Renal from "./pages/RenalDialysisSpa";
import CardiologyPage from "./pages/CardiologyPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import IVF from "./pages/IVF";
import Pharmacy from "./pages/Pharmacy";
import AssistedConception from "./pages/AssistedConception";

// Load transactional screens only on their own routes.
const VirtualPortal = lazy(() => import("./pages/VirtualPortal"));
const VirtualBookNow = lazy(() => import("./pages/VirtualBookNow"));
const InPersonBookNow = lazy(() => import("./pages/InPersonBookNow"));
const Feedbackform = lazy(() => import("./pages/Feedbackform"));
const Socials = lazy(() => import("./pages/Socials"));
const Testimonials = lazy(() => import("./pages/Testimonials"));

const App = () => (
  <div>
    <ScrollToTop />
    <RouteHead />
    <Suspense fallback={<p role="status" className="p-8 text-center">Loading DIFF Medical Centre…</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/services" element={<MedicalServices />} />
        <Route path={ivfPath} element={<IVF />} />
        <Route path="/services/pharmacy" element={<Pharmacy />} />
        <Route path="/pharmacy" element={<Navigate replace to="/services/pharmacy" />} />
        <Route path="/services/coming-soon/pharmacy" element={<Navigate replace to="/services/pharmacy" />} />
        <Route path={guidePath} element={<AssistedConception />} />
        <Route path="/ivf" element={<Navigate replace to={ivfPath} />} />
        <Route path="/services/coming-soon/ivf" element={<Navigate replace to={ivfPath} />} />
        <Route path="/services/coming-soon/surgery" element={<Navigate replace to="/services/surgery" />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/inpersonbooknow" element={<InPersonBookNow />} />
        <Route path="/whyus" element={<WhyUs />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/consultants" element={<Consultants />} />
        <Route path="/consultant/:id" element={<ConsultantDetails />} />
        <Route path="/obstetrics-gynecology" element={<Obgyn />} />
        <Route path="/virtualbooknow" element={<VirtualBookNow />} />
        <Route path="/virtual-portal" element={<VirtualPortal />} />
        <Route path="/virtual-payment-return" element={<VirtualPortal paymentReturn />} />
        <Route path="/contactus" element={<Contact />} />
        <Route path="/feedbackform" element={<Feedbackform />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/andrology" element={<Andrology />} />
        <Route path="/socials" element={<Socials />} />
        <Route path="/renaldialysisspa" element={<Renal />} />
        <Route path="/services/cardiology" element={<CardiologyPage />} />
        <Route path="/services/surgery" element={<SurgeryDepartment />} />
        <Route path="*" element={<NoPage />} />
      </Routes>
    </Suspense>
  </div>
);

export default App;

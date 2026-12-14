import { useEffect } from "react";
import "./MedicalServicesHero.css";
import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import MedicalServiceCards from "../components/MedicalServiceCards";
import { remainingMedicalServices, HOME_SERVICE_LIMIT, medicalServices } from "../data/medicalServices";

const MedicalServices = () => {
  const { hash, key } = useLocation();
  const selectedId = hash.slice(1);

  useEffect(() => {
    // Wait until the route-level ScrollToTop effect has run before focusing a card.
    if (!selectedId) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(selectedId)?.scrollIntoView({ block: "start", behavior: "auto" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [selectedId, key]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <main>
        <section className="dmc-more-services-hero" aria-labelledby="more-services-title">
          <div className="dmc-more-services-hero__wash" aria-hidden="true" />
          <div className="dmc-more-services-hero__art" aria-hidden="true">
            <svg viewBox="0 0 540 420" fill="none" focusable="false">
              <ellipse cx="330" cy="200" rx="185" ry="155" transform="rotate(-34 330 200)" fill="#FFFFFF" fillOpacity=".46" />
              <path d="M127 354C15 209 172 37 329 83C480 127 477 320 338 349C229 371 160 282 221 184C282 86 446 87 519 173" stroke="#65B9BE" strokeOpacity=".34" strokeWidth="1.5" />
              <path d="M91 315C-4 158 166 7 334 57C509 109 521 334 350 379C221 413 125 294 198 171C271 48 457 47 550 145" stroke="#65B9BE" strokeOpacity=".23" />
              <path d="M266 340C186 308 170 222 237 167C299 115 404 130 423 209C440 282 351 374 266 340Z" fill="#B6E2DE" fillOpacity=".64" />
              <path d="M291 304C232 282 222 222 268 182C311 146 380 155 395 210C410 266 349 328 291 304Z" fill="#F8FCF9" fillOpacity=".76" />
              <path d="M318 193V257M286 225H350" stroke="#358C92" strokeOpacity=".43" strokeWidth="2" strokeLinecap="round" />
              <circle cx="419" cy="101" r="6" fill="#6DB9B8" fillOpacity=".6" />
              <circle cx="162" cy="319" r="4" fill="#6DB9B8" fillOpacity=".54" />
              <circle cx="461" cy="297" r="25" stroke="#7FC4C6" strokeOpacity=".48" />
            </svg>
          </div>
          <div className="dmc-more-services-hero__inner">
            <div className="dmc-more-services-hero__copy">
              <p className="dmc-more-services-hero__eyebrow">DIFF Medical Centre</p>
              <h1 id="more-services-title" className="dmc-more-services-hero__title">
                More Medical <em>Services</em>
              </h1>
              <p className="dmc-more-services-hero__description">
                Expert care for every chapter of your health. Discover more ways we care for you, from urgent medical attention to specialised treatment and ongoing support.
              </p>
            </div>
          </div>
        </section>
        <section aria-labelledby="service-directory-heading" className="py-14 sm:py-20">
          <div className="mx-auto w-[92%] max-w-[1200px]">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-widest text-cyan-700">SERVICE DIRECTORY</p>
                <h2 id="service-directory-heading" className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Continue exploring our services</h2>
              </div>
              <p className="text-sm font-medium text-slate-600">{HOME_SERVICE_LIMIT + 1}–{medicalServices.length} of {medicalServices.length} services · A–Z</p>
            </div>
            <MedicalServiceCards services={remainingMedicalServices} startIndex={HOME_SERVICE_LIMIT} selectedId={selectedId} />
            <Link to="/home#medical-services" className="mt-8 inline-flex items-center gap-2 font-bold text-cyan-700 hover:underline">← Back to the first 15 medical services</Link>

          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MedicalServices;

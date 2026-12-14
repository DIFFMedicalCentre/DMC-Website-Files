import { Link, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { medicalServices, serviceDirectoryUrl } from "../data/medicalServices";
import "./NoPage.css";

const NoPage = () => {
  const { pathname } = useLocation();
  const service = medicalServices.find(
    (item) => !item.url && pathname === `/services/coming-soon/${item.id}`
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="dmc-soon" aria-labelledby="dmc-soon-title">
        <div className="dmc-soon__wash" aria-hidden="true" />
        <svg className="dmc-soon__art" viewBox="0 0 560 560" fill="none" aria-hidden="true" focusable="false">
          <circle cx="280" cy="280" r="234" stroke="#73b9bb" strokeOpacity=".24" />
          <ellipse cx="280" cy="280" rx="240" ry="160" transform="rotate(-38 280 280)" stroke="#73b9bb" strokeOpacity=".45" />
          <ellipse cx="280" cy="280" rx="240" ry="160" transform="rotate(38 280 280)" stroke="#73b9bb" strokeOpacity=".26" />
          <path d="M135 288C120 188 206 104 299 127C402 153 463 225 431 321C395 427 266 447 183 379C153 355 140 320 135 288Z" fill="#b8e6dc" fillOpacity=".56" />
          <path d="M183 273C184 204 239 173 298 184C364 197 394 248 377 307C358 372 286 389 230 352C199 331 182 306 183 273Z" fill="#fff" fillOpacity=".72" />
          <path d="M198 282H243L257 251L279 320L302 267L315 282H360" stroke="#358b90" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="465" cy="136" r="7" fill="#5aa9ac" />
          <circle cx="101" cy="399" r="5" fill="#5aa9ac" fillOpacity=".65" />
          <circle cx="423" cy="431" r="17" stroke="#73b9bb" strokeOpacity=".6" />
        </svg>
        <div className="dmc-soon__content" key={pathname}>
          <p className="dmc-soon__brand"><span aria-hidden="true" />DIFF MEDICAL CENTRE</p>
          <p className="dmc-soon__status">{service ? "A little more care is on its way" : "404 · Page not found"}</p>
          <h1 id="dmc-soon-title" className="dmc-soon__title"><span>Coming</span> <em>Soon</em><span className="dmc-soon__period" aria-hidden="true">.</span></h1>
          {service && <p className="dmc-soon__service">{service.title}</p>}
          <p className="dmc-soon__description">
            {service
              ? "We’re preparing a dedicated page with more information about this service. In the meantime, our team is here to help with your healthcare enquiries."
              : "The page you’re looking for is not available. Explore our medical services or get in touch with our team for assistance."}
          </p>
          <div className="dmc-soon__actions">
            <Link className="dmc-soon__primary" to={service ? serviceDirectoryUrl(service.id) : "/home"}>
              <span aria-hidden="true">←</span> {service ? "Back to medical services" : "Back to homepage"}
            </Link>
            <Link className="dmc-soon__secondary" to="/contact">Contact our team <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NoPage;

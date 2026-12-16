import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, ChevronDown, ClipboardList, Search, Stethoscope, X } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./SurgeryDepartment.css";

interface SurgeryGroup {
  id: string;
  title: string;
  description: string;
  procedures: string[];
}

interface PlannedService {
  title: string;
  description: string;
}

const surgeryGroups: SurgeryGroup[] = [
  {
    id: "major",
    title: "Major Surgeries",
    description:
      "Complex surgical procedures, including selected gastrointestinal, oncological, trauma and emergency operations.",
    procedures: [
      "Cholecystectomy",
      "Common bile duct exploration",
      "Hemicolectomy",
      "Anterior resection",
      "Abdominoperineal resection",
      "Total gastrectomy",
      "Thyroidectomy with radical neck dissection",
      "Modified radical mastectomy",
      "Billroth procedures",
      "Repair of perforated peptic ulcer",
      "Bowel resection and anastomosis",
      "Damage control laparotomy",
      "Major ventral or incisional hernia repair with component separation",
      "Splenectomy",
      "Major vascular repair",
      "Abdominal trauma surgery",
      "Emergency laparotomy for peritonitis or mesenteric ischaemia",
      "Diaphragmatic repair",
    ],
  },
  {
    id: "intermediate",
    title: "Intermediate Surgeries",
    description:
      "Procedures addressing common surgical conditions affecting the abdominal wall, digestive system and other areas.",
    procedures: [
      "Herniorrhaphy / Hernioplasty",
      "Appendectomy",
      "Haemorrhoidectomy / Haemorrhoidopexy",
      "Simple haemorrhoid banding",
      "Lateral internal sphincterotomy",
      "Fistulotomy / Fistulectomy",
      "Hydrocelectomy",
      "Orchidopexy",
      "Varicocelectomy",
      "Gastrostomy / Feeding jejunostomy",
    ],
  },
  {
    id: "minor",
    title: "Minor Surgeries",
    description:
      "Selected procedures for the assessment, treatment and management of surgical conditions.",
    procedures: [
      "Excision of tumours",
      "Incision and drainage",
      "Wound debridement and secondary suturing",
      "Biopsies",
      "Proctoscopy / Anoscopy",
      "Suprapubic catheterisation (SPC)",
      "Thoracostomy",
      "Central venous catheterisation",
    ],
  },
];

const upcomingServices: PlannedService[] = [
  {
    title: "Laparoscopic Appendectomy",
    description:
      "A minimally invasive approach to appendix removal in suitable cases.",
  },
  {
    title: "Laparoscopic Cholecystectomy",
    description:
      "A minimally invasive approach to gallbladder removal in suitable cases.",
  },
  {
    title: "Laparoscopic Hernioplasty",
    description:
      "A minimally invasive approach to hernia repair in suitable cases.",
  },
  {
    title: "Diagnostic and Therapeutic Colonoscopy",
    description:
      "Endoscopic examination of the colon, with selected diagnostic and therapeutic procedures.",
  },
];

function scrollToDirectory() {
  const target = document.getElementById("surgery-procedure-directory");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (target) {
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
  }
}

export default function SurgeryDepartment() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

  const term = searchTerm.trim().toLowerCase();
  const filteredGroups = useMemo(() => surgeryGroups
    .map(group => ({
      ...group,
      filteredProcedures: group.procedures.filter(procedure => procedure.toLowerCase().includes(term)),
    }))
    .filter(group => group.filteredProcedures.length > 0), [term]);
  const matchingCount = filteredGroups.reduce((sum, group) => sum + group.filteredProcedures.length, 0);

  function exploreCategory(categoryId: string) {
    setSearchTerm("");
    setExpandedCategory(categoryId);
    scrollToDirectory();
  }

  return (
    <>
      <Navbar />
      <main className="dmc-surgery-page" aria-label="Surgery Department">
        <section className="ds-hero" aria-labelledby="surgery-title">
          <img className="ds-hero-image" src="/surgery/surgery-hero2.png"
            alt="Surgical professionals working in an operating theatre"
            fetchPriority="high" width={1672} height={941} />
          <div className="ds-hero-overlay" />
          <div className="ds-shell ds-hero-content">
            <span className="ds-hero-label">SURGERY DEPARTMENT</span>
            <h1 id="surgery-title">Expert Surgical Care</h1>
            <p>Delivering surgical services with precision, professionalism and care.</p>
            <div className="ds-actions">
              <Link className="ds-button ds-button-primary" to="/appointment">
                Book an appointment <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <button className="ds-button ds-button-light" type="button" onClick={scrollToDirectory}>
                Browse procedures <ChevronDown size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        <section className="ds-overview ds-section" aria-labelledby="surgery-overview-title">
          <div className="ds-shell">
            <header className="ds-heading ds-centered">
              <h2 id="surgery-overview-title">Our Surgical Procedures</h2>
              <p>Explore the procedures grouped by category. The appropriate treatment is determined by the clinical team following an individual assessment.</p>
            </header>
            <div className="ds-grid">
              {surgeryGroups.map(group => (
                <article key={group.id} className="ds-overview-card">
                  <div className="ds-card-icon" aria-hidden="true"><Stethoscope size={23} strokeWidth={1.7} /></div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <div className="ds-card-footer">
                    <span>{group.procedures.length} listed procedures</span>
                    <button type="button" onClick={() => exploreCategory(group.id)}
                      className="ds-text-button" aria-label={`Explore ${group.title}`}>
                      Explore <ArrowUpRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="surgery-procedure-directory" tabIndex={-1}
          className="ds-directory ds-section" aria-labelledby="surgery-directory-title">
          <div className="ds-shell">
            <header className="ds-heading">
              <h2 id="surgery-directory-title">Find a Procedure</h2>
              <p>Search by procedure name or browse the categories below to explore the surgical procedures listed by our department.</p>
            </header>
            <div className="ds-search">
              <Search size={22} strokeWidth={1.8} aria-hidden="true" />
              <input type="search" value={searchTerm} onChange={event => setSearchTerm(event.target.value)}
                placeholder="Search procedures, e.g. appendectomy" aria-label="Search surgical procedures" />
              {searchTerm && <button type="button" onClick={() => setSearchTerm("")}
                className="ds-clear" aria-label="Clear search"><X size={16} aria-hidden="true" /> Clear</button>}
            </div>
            {term && <p className="ds-results" role="status">{matchingCount} {matchingCount === 1 ? "procedure" : "procedures"} found</p>}

            {filteredGroups.length > 0 ? (
              <div className="ds-grid ds-procedure-grid">
                {filteredGroups.map(group => {
                  const expanded = Boolean(term) || expandedCategory === group.id;
                  const listId = `surgery-procedures-${group.id}`;
                  return (
                    <article key={group.id} className={`ds-procedure-card${expanded ? " ds-expanded" : ""}`}>
                      <div className="ds-procedure-heading">
                        <div className="ds-card-icon" aria-hidden="true"><ClipboardList size={22} strokeWidth={1.7} /></div>
                        <h3>{group.title}</h3>
                      </div>
                      <p className="ds-procedure-description">{group.description}</p>
                      {term ? (
                        <p className="ds-matching-count">{group.filteredProcedures.length} matching {group.filteredProcedures.length === 1 ? "procedure" : "procedures"}</p>
                      ) : (
                        <button className="ds-toggle" type="button" aria-expanded={expanded} aria-controls={listId}
                          onClick={() => setExpandedCategory(expanded ? null : group.id)}>
                          <span>{group.procedures.length} listed procedures</span>
                          <ChevronDown size={19} aria-hidden="true" className={expanded ? "ds-rotated" : ""} />
                        </button>
                      )}
                      <ul id={listId} className="ds-procedure-list" hidden={!expanded}>
                        {group.filteredProcedures.map(procedure => (
                          <li key={procedure}><Check size={17} strokeWidth={2} aria-hidden="true" /><span>{procedure}</span></li>
                        ))}
                      </ul>
                      <Link className="ds-enquiry" to="/appointment">
                        Enquire about surgical care <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="ds-empty">
                <Search size={28} aria-hidden="true" />
                <h3>No matching procedures found</h3>
                <p>Try a different search term or clear your search to browse all categories.</p>
                <button className="ds-button ds-button-primary" type="button" onClick={() => setSearchTerm("")}>View all procedures</button>
              </div>
            )}
            <p className="ds-note">Procedure availability and suitability are subject to clinical assessment and confirmation by the surgical team.</p>
          </div>
        </section>

        <section className="ds-section ds-upcoming" aria-labelledby="surgery-upcoming-title">
          <div className="ds-shell ds-upcoming-layout">
            <header className="ds-heading">
              <span className="ds-planned-label">PLANNED SERVICES</span>
              <h2 id="surgery-upcoming-title">Advancing towards <em>minimally invasive care.</em></h2>
              <p>We are preparing to introduce additional minimally invasive surgical and endoscopic services. The procedures below are planned services and are not presented as currently available.</p>
              <Link className="ds-text-button ds-updates" to="/contactus">Contact us for updates <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </header>
            <div className="ds-upcoming-list">
              {upcomingServices.map(service => (
                <article className="ds-upcoming-item" key={service.title}>
                  <div className="ds-upcoming-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <span className="ds-coming-soon">Coming Soon</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ds-contact" aria-labelledby="surgery-contact-title">
          <div className="ds-shell ds-contact-inner">
            <div>
              <h2 id="surgery-contact-title">Have questions about a procedure?</h2>
              <p>Speak with the appropriate clinical team for guidance about surgical assessment and available services.</p>
            </div>
            <div className="ds-actions">
              <Link className="ds-button ds-button-primary" to="/appointment">Book an appointment <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link className="ds-button ds-button-light" to="/contactus">Contact us <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

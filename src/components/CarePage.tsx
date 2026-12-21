import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, ChevronRight, MapPin, Phone } from "lucide-react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { frontDesk, locationText } from "../seo/pages";
import "./CarePage.css";

type CareProps = {
  label: string;
  section: string;
  title: ReactNode;
  intro: string;
  image: string;
  imageAlt: string;
  firstAction: string;
  anchor: string;
  ivf?: boolean;
  children: ReactNode;
};

export function CarePage({ label, section, title, intro, image, imageAlt, firstAction, anchor, ivf = false, children }: CareProps) {
  return (
    <>
      <Navbar />
      <main className="dmc-care">
        <header className="dc-hero">
          <div className="dc-wrap dc-hero-grid">
            <div className="dc-intro">
              <nav aria-label="Breadcrumb" className="dc-crumb">
                <Link to="/">Home</Link><ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">{label}</span>
              </nav>
              <p className="dc-kicker">{section}</p>
              <h1>{title}</h1>
              <p className="dc-lead">{intro}</p>
              <div className="dc-actions">
                <a className="dc-primary" href={"#" + anchor}>{firstAction} <ArrowDown size={17} aria-hidden="true" /></a>
                <a className="dc-call" href={"tel:" + frontDesk}><Phone size={17} aria-hidden="true" /> Call the front desk</a>
              </div>
            </div>
            <div className="dc-art">
              <img src={image} alt={imageAlt} decoding="async" />
              <span className="dc-location"><MapPin size={16} aria-hidden="true" /> Gudu District, Abuja</span>
            </div>
          </div>
        </header>
        {children}
        <section className="dc-visit" id="visit">
          <div className="dc-wrap dc-grid">
            <div>
              <p className="dc-kicker">Visiting DIFF Medical Centre</p>
              <h2>{ivf ? "Arrange an IVF visit" : "Plan your visit"}</h2>
              <address>{locationText}</address>
            </div>
            <div>
              <p>{ivf
                ? "Call the front desk and ask for the IVF administrators. They arrange IVF appointments directly. Please confirm your date and time with them before travelling."
                : "Call the front desk to check the clinic schedule and ask which records to bring. Confirm the date and time before travelling to Abuja."}</p>
              <div className="dc-actions">
                <a className="dc-primary" href={"tel:" + frontDesk}><Phone size={17} aria-hidden="true" /> +234 815 087 1200</a>
                <Link className="dc-call" to="/contact">Map and directions <ArrowUpRight size={17} aria-hidden="true" /></Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function CareSection({ kicker, title, id, children, tint = false }: {
  kicker: string; title: string; id?: string; children: ReactNode; tint?: boolean;
}) {
  return (
    <section className={tint ? "dc-block dc-mist" : "dc-block"} id={id}>
      <div className="dc-wrap dc-grid">
        <div><p className="dc-kicker">{kicker}</p><h2>{title}</h2></div>
        <div className="dc-body">{children}</div>
      </div>
    </section>
  );
}

export function CareLink({ to, children }: { to: string; children: ReactNode }) {
  return <Link className="dc-text-link" to={to}>{children} <ArrowUpRight size={17} aria-hidden="true" /></Link>;
}

export function Sources({ items }: { items: [string, string][] }) {
  return (
    <aside className="dc-wrap dc-sources" aria-label="Further reading">
      <p>This information is a general guide. A clinician can discuss your circumstances, available options and the risks of treatment with you.</p>
      <p>Further reading</p>
      <ul>{items.map(([title, url]) => <li key={url}><a href={url} rel="noreferrer">{title}</a></li>)}</ul>
    </aside>
  );
}

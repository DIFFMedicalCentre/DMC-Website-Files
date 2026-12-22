import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, BookOpen, CalendarDays,
  CircleCheck, ClipboardCheck, Clock3, Info,
  FlaskConical, HeartHandshake, Hospital, MapPin, MessageCircleQuestion,
  MessagesSquare, PackageCheck, Phone, Pill, PillBottle, ShieldCheck,
  Stethoscope, SunMoon, Target, UsersRound,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { frontDesk, locationText } from "../seo/pages";
import "./Pharmacy.css";

const sections = [
  ["about-pharmacy", "About", "About", Info],
  ["pharmacy-services", "Services", "Services", Pill],
  ["medication-safety", "Patient safety", "Safety", ShieldCheck],
  ["our-pharmacists", "Our pharmacists", "Team", UsersRound],
  ["opening-hours", "Opening hours", "Hours", Clock3],
] as const;

const services = [
  {
    icon: PillBottle, title: "Dispensing medication",
    text: "We dispense your prescribed medicines and explain the dosage, timing and instructions on each label.",
  },
  {
    icon: ClipboardCheck, title: "Prescription review and validation",
    text: "Our pharmacists check your prescription for accuracy and clarify any questions with your prescriber.",
  },
  {
    icon: MessagesSquare, title: "Patient counselling and education",
    text: "Ask a pharmacist how to take your medicine, what precautions to follow and where to store it.",
  },
  {
    icon: BookOpen, title: "Drug information",
    text: "We answer questions about medicines for patients, families and healthcare professionals.",
  },
  {
    icon: Stethoscope, title: "Clinical pharmacy support",
    text: "Our pharmacists work with doctors and nurses to review medicines as part of your treatment plan.",
  },
  {
    icon: FlaskConical, title: "Compounding and reformulation",
    text: "Where appropriate, our pharmacists prepare or adapt a prescribed medicine to meet an individual patient’s needs.",
  },
];

const principles = [
  { icon: Pill, title: "Correct use", text: "We go through how much to take, when to take it and how to use each medicine." },
  { icon: ShieldCheck, title: "Patient safety", text: "Tell us about any allergies or concerns you have about your medicines." },
  { icon: MessageCircleQuestion, title: "Clear instructions", text: "We explain the label, precautions and storage instructions in everyday language." },
  { icon: HeartHandshake, title: "Responsible use", text: "Ask a healthcare professional before changing how you take a prescribed medicine." },
];

const heroImage = {
  src: "/pharmacy/pharmacy-hero.webp",
  srcSet: "/pharmacy/pharmacy-hero-small.webp 800w, /pharmacy/pharmacy-hero.webp 1536w",
  width: 1536, height: 1024,
};

const team = [
  {
    src: "/optimised/service-pharmacy.webp", srcSet: undefined, width: 1100, height: 733,
    alt: "A pharmacist discussing a box of medicine with a patient at DIFF Medical Centre",
    title: "Reviewing your prescription", icon: PackageCheck,
    text: "At the counter, our pharmacists check that your medicines match the prescription and explain what each one is for.",
  },
  {
    ...heroImage,
    alt: "A pharmacist explaining a bottle of medicine to a patient at the counter",
    title: "Answering your questions", icon: UsersRound,
    text: "If the instructions are unclear, our team can talk them through with you or a family member before you leave.",
  },
];

function SectionGuide() {
  const { hash } = useLocation();
  const guide = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const destination = useRef<number | null>(null);

  useEffect(() => {
    const panel = guide.current;
    const root = panel?.closest<HTMLElement>(".dmc-pharmacy");
    if (!panel || !root) return;

    // Measure the permanent hospital header, excluding its expandable mobile menu.
    const header = root.previousElementSibling?.firstElementChild;
    const targets = sections.map(([id]) => document.getElementById(id));
    let top = 96;
    let frame: number | undefined;
    let settle: number | undefined;
    const sync = () => {
      frame = undefined;
      const docked = panel.getBoundingClientRect().top <= top + 1;
      const edge = top + panel.offsetHeight;
      const line = edge + Math.min(148, Math.max(20, (window.innerHeight - edge) * .24));
      let current = 0;
      for (const [index, target] of targets.entries()) {
        if (target && target.getBoundingClientRect().top <= line) current = index;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = sections.length - 1;
      }
      setPinned(docked);
      // On a long jump the marker slides directly to the chosen section.
      if (current === destination.current) destination.current = null;
      if (destination.current === null) setActive(current);
    };
    const schedule = () => {
      if (frame === undefined) frame = window.requestAnimationFrame(sync);
    };
    const resume = () => {
      if (destination.current === null) return;
      destination.current = null;
      schedule();
    };
    const onScroll = () => {
      schedule();
      if (destination.current !== null) {
        window.clearTimeout(settle);
        settle = window.setTimeout(resume, 160);
      }
    };
    const measure = () => {
      root.style.setProperty("--ph-header-height", (header?.getBoundingClientRect().height ?? 96) + "px");
      top = parseFloat(getComputedStyle(panel).top) || 0;
      root.style.setProperty("--ph-anchor-offset", Math.ceil(top + panel.offsetHeight) + "px");
      schedule();
    };

    measure();
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (header) resize?.observe(header);
    resize?.observe(panel);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    window.addEventListener("wheel", resume, { passive: true });
    window.addEventListener("touchstart", resume, { passive: true });
    window.addEventListener("keydown", resume);
    return () => {
      if (frame !== undefined) window.cancelAnimationFrame(frame);
      window.clearTimeout(settle);
      resize?.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      window.removeEventListener("wheel", resume);
      window.removeEventListener("touchstart", resume);
      window.removeEventListener("keydown", resume);
    };
  }, []);

  // Restore deep links after the app's route-level scroll reset.
  useEffect(() => {
    const id = hash.slice(1);
    if (!sections.some(([section]) => section === id)) return;
    const frame = requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <nav ref={guide} aria-label="On this page" className="ph-guide" data-pinned={pinned}>
      <div className="ph-guide-body">
        <span className="ph-guide-label" aria-hidden="true">On this page</span>
        <div className="ph-guide-links">
          {sections.map(([id, title, short, Icon], index) => (
            <a key={id} href={"#" + id} aria-label={title}
              aria-current={active === index ? "location" : undefined}
              onClick={event => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                destination.current = index;
                setActive(index);
              }}>
              <span className="ph-guide-symbol"><Icon size={19} strokeWidth={1.85} aria-hidden="true" /></span>
              <span className="ph-full">{title}</span><span className="ph-short">{short}</span>
            </a>
          ))}
          <div className="ph-marker" aria-hidden="true"
            style={{ width: (100 / sections.length) + "%", transform: "translateX(" + (100 * active) + "%)" }}>
            <svg width="32" height="14" viewBox="0 0 32 14" fill="none">
              <path d="M0 7H7L10 4L13.5 12.5L18 1.5L21 9L23 7H32"
                stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </nav>
  );
}

function PharmacyHero() {
  return (
    <section className="ph-hero" aria-labelledby="ph-title">
      <div className="ph-wrap ph-hero-grid">
        <div className="ph-intro">
          <h1 id="ph-title">
            <span className="ph-label ph-location">24-hour pharmacy in Abuja</span>
            Your Health. <em>Our Priority.</em>
          </h1>
          <p>Welcome to the pharmacy at DIFF Medical Centre in Gudu. Our pharmacists review prescriptions, dispense medicines and answer your questions, day or night.</p>
          <div className="ph-actions">
            <a className="ph-button" href="#pharmacy-services">Explore our services <ArrowDown size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="ph-photo">
          <img {...heroImage} alt="A pharmacist discussing a medicine with a patient at DIFF Medical Centre"
            sizes="(max-width: 760px) 92vw, (max-width: 1336px) 50vw, 652px" loading="eager" />
        </div>
        <div className="ph-promises">
          <div>
            <h2><Target aria-hidden="true" size={23} /> Our mission</h2>
            <p>To help you use your medicines safely, effectively and with confidence.</p>
          </div>
          <div>
            <h2><HeartHandshake aria-hidden="true" size={23} /> Our commitment</h2>
            <p>To listen to your concerns and provide ethical care centred on your needs.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PharmacyAbout() {
  return (
    <section className="ph-section ph-about" id="about-pharmacy" tabIndex={-1} aria-labelledby="ph-about-title">
      <div className="ph-wrap">
        <header className="ph-heading" data-reveal="">
          <p className="ph-label">About our pharmacy</p>
          <h2 id="ph-about-title">Our pharmacy departments</h2>
        </header>
        <p className="ph-statement" data-reveal="">Our pharmacy departments work together to provide quality medicines and clear advice. We want you to leave knowing what each medicine is for and how to take it.</p>
        <div className="ph-values">
          <article data-reveal="">
            <span className="ph-icon"><Pill aria-hidden="true" /></span>
            <h3>Care at the counter</h3>
            <p>Bring your prescription and any questions. A pharmacist can explain the instructions and help you understand how the medicine fits into your daily routine.</p>
          </article>
          <article data-reveal="">
            <span className="ph-icon"><Hospital aria-hidden="true" /></span>
            <h3>Care across the hospital</h3>
            <p>Our pharmacists work alongside your clinical team to review prescribed medicines and resolve questions about your treatment.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function PharmacyServices() {
  return (
    <section className="ph-section ph-tint" id="pharmacy-services" tabIndex={-1} aria-labelledby="ph-services-title">
      <div className="ph-wrap">
        <header className="ph-heading" data-reveal="">
          <p className="ph-label">How we can help</p>
          <h2 id="ph-services-title">Our pharmacy services</h2>
          <p>From your first prescription to follow-up questions, our pharmacists can help you understand and manage your medicines.</p>
        </header>
        <div className="ph-services">
          {services.map(({ icon: Icon, title, text }, i) => (
            <article className="ph-card" key={title} data-reveal="">
              <span className="ph-icon"><Icon aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="ph-index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            </article>
          ))}
        </div>
        <div className="ph-strip" data-reveal="">
          <div><h3>Have a question about a medicine?</h3>
            <p>Call the front desk and ask to speak to the pharmacy team.</p></div>
          <a className="ph-button" href={"tel:" + frontDesk}><Phone size={17} aria-hidden="true" /> +234 815 087 1200</a>
        </div>
      </div>
    </section>
  );
}

function MedicationSafety() {
  return (
    <section className="ph-section" id="medication-safety" tabIndex={-1} aria-labelledby="ph-safety-title">
      <div className="ph-wrap">
        <header className="ph-heading" data-reveal="">
          <p className="ph-label">Patient-centred care</p>
          <h2 id="ph-safety-title">Medication safety &amp; patient care</h2>
          <p>When you collect a prescription, take a moment to ask about anything you find unclear.</p>
        </header>
        <div className="ph-safety">
          <figure data-reveal="">
            <img
              src="/pharmacy/pharmacy-consultation-diff-medical-centre-abuja.webp"
              srcSet="/pharmacy/pharmacy-consultation-diff-medical-centre-abuja-480.webp 480w, /pharmacy/pharmacy-consultation-diff-medical-centre-abuja-768.webp 768w, /pharmacy/pharmacy-consultation-diff-medical-centre-abuja.webp 1536w"
              sizes="(max-width: 700px) 91vw, (max-width: 950px) 640px, (max-width: 1336px) 44vw, 584px"
              alt="A pharmacist hands a patient a box of medicine at DIFF Medical Centre in Abuja"
              width="1536" height="1024" loading="lazy" decoding="async"
            />
            <figcaption><ShieldCheck size={22} aria-hidden="true" /><span>Putting patient safety first</span></figcaption>
          </figure>
          <div className="ph-principles">
            {principles.map(({ icon: Icon, title, text }) => (
              <article key={title} data-reveal="">
                <Icon size={26} aria-hidden="true" /><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
        </div>
        <aside className="ph-note" data-reveal="">
          <CircleCheck size={28} aria-hidden="true" />
          <div><h3>Before you leave the pharmacy</h3>
            <p>Check that you understand how to take and store your medicines. If you are unsure, ask the pharmacist to go through the instructions with you.</p></div>
        </aside>
      </div>
    </section>
  );
}

function OurPharmacists() {
  return (
    <section className="ph-section ph-tint" id="our-pharmacists" tabIndex={-1} aria-labelledby="ph-team-title">
      <div className="ph-wrap">
        <header className="ph-heading" data-reveal="">
          <p className="ph-label">Meet the team</p>
          <h2 id="ph-team-title">Our pharmacy professionals</h2>
          <p>Our pharmacists take time to explain your prescription and listen to your concerns.</p>
        </header>
        <div className="ph-team">
          {team.map(({ src, srcSet, width, height, alt, title, text, icon: Icon }) => (
            <article key={title} data-reveal="">
              <div><img src={src} srcSet={srcSet} sizes={srcSet ? "(max-width: 760px) 91vw, (max-width: 1336px) 45vw, 595px" : undefined}
                alt={alt} width={width} height={height} loading="lazy" decoding="async" /></div>
              <div>
                <span className="ph-icon"><Icon aria-hidden="true" /></span>
                <h3>{title}</h3><p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OpeningHours() {
  return (
    <section id="opening-hours" tabIndex={-1} className="ph-section ph-hours" aria-labelledby="ph-hours-title">
      <div className="ph-wrap">
        <header className="ph-heading" data-reveal="">
          <p className="ph-label">Visit our pharmacy</p>
          <h2 id="ph-hours-title">24-hour pharmacy services</h2>
          <p>Our pharmacy is open every day, including weekends and public holidays.</p>
        </header>
        <div className="ph-hours-card" data-reveal="">
          <dl>
            <div><dt><CalendarDays size={21} aria-hidden="true" />Monday – Sunday</dt><dd>Open 24 hours</dd></div>
            <div><dt><SunMoon size={21} aria-hidden="true" />Public holidays</dt><dd>Open 24 hours</dd></div>
          </dl>
          <div className="ph-contact">
            <MapPin aria-hidden="true" size={28} />
            <h3>DIFF Medical Centre</h3>
            <address>{locationText}</address>
            <div className="ph-actions">
              <a className="ph-button" href={"tel:" + frontDesk}><Phone size={17} aria-hidden="true" />Call the front desk</a>
              <Link className="ph-button ph-outline" to="/contact">Contact &amp; directions <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
        <div className="ph-return">
          <Link to="/#pharmacy">Back to medical services<ArrowRight aria-hidden="true" size={16} /></Link>
          <a href="#pharmacy-top">Back to top<ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

export default function Pharmacy() {
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = main.current;
    if (!root || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Animate only when entering the viewport. Pre-rendered text is visible with JavaScript off.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("ph-enter");
          observer.unobserve(entry.target);
        }
      });
    }, {rootMargin: "0px 0px -4% 0px"});
    root.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div className="bg-white" id="pharmacy-top">
      <Navbar />
      <main ref={main} className="dmc-pharmacy">
        <PharmacyHero />
        <SectionGuide />
        <PharmacyAbout />
        <PharmacyServices />
        <MedicationSafety />
        <OurPharmacists />
        <OpeningHours />
      </main>
      <Footer />
    </div>
  );
}

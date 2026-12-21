import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './IVF.css';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Baby,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Dna,
  FileText,
  FlaskConical,
  HeartHandshake,
  Microscope,
  Phone,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';

const sections = [
  ['ART', 'art'], ['IVF journey', 'ivf-journey'], ['Meet the team', 'team'],
  ['First visit', 'first-visit'], ['Consent', 'consent'], ['Egg retrieval', 'retrieval'],
  ['Donor eggs / sperm', 'donor-eggs'], ['PGT-A', 'pgt-a'], ['PGT-M', 'pgt-m'],
  ['Gender selection', 'gender-selection'], ['Surrogacy', 'surrogacy'],
  ['Medications', 'medications'], ['FAQs', 'faqs'],
] as const;
const frontDesk = '+2348150871200';

function jumpTo(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.history.replaceState(window.history.state, '', '#' + id);
  target.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'start' });
}

const artServices = [
  {
    number: '01',
    icon: Activity,
    title: 'Fertility Assessment',
    description:
      'A review of reproductive and medical history, together with appropriate investigations, will help the clinical team discuss possible causes and treatment options.',
  },
  {
    number: '02',
    icon: Microscope,
    title: 'In Vitro Fertilisation (IVF)',
    description:
      'Eggs and sperm are brought together in a laboratory. If fertilisation occurs, embryos are monitored as they develop before a suitable embryo may be considered for transfer or freezing.',
  },
  {
    number: '03',
    icon: Dna,
    title: 'Intracytoplasmic Sperm Injection (ICSI)',
    description:
      'An embryologist injects one selected sperm directly into an egg. ICSI may be recommended for particular sperm-related or previous fertilisation concerns.',
  },
  {
    number: '04',
    icon: FlaskConical,
    title: 'Embryo Cryopreservation',
    description:
      'Suitable embryos may be frozen and stored for possible future use. The decision requires clear consent, a storage plan and compliance with applicable requirements.',
  },
];

const ivfJourney = [
  ['01', 'Initial consultation', 'Meet the fertility specialist. Discuss your medical and reproductive history, previous treatment, concerns and goals. Your clinician explains possible options and what investigations may be appropriate.'],
  ['02', 'Fertility investigations', 'Depending on your circumstances, assessment may include blood tests, ultrasound scans, ovarian reserve assessment and semen analysis. Additional tests are selected only when clinically indicated.'],
  ['03', 'Personalised treatment plan and consent', 'Your team explains the proposed protocol, likely timeline, costs, alternatives, benefits and risks. You are given time to review the relevant consent documents and ask questions before treatment begins.'],
  ['04', 'Ovarian stimulation', 'If using your own eggs, prescribed fertility medicines encourage several follicles to develop. Medication and doses are individualised; do not change or stop them without instructions from your team.'],
  ['05', 'Monitoring and trigger medication', 'Ultrasound scans and sometimes blood tests help assess follicle development. When the follicles are ready, the team gives precise instructions for the medication that completes egg maturation.'],
  ['06', 'Egg retrieval and sperm collection', 'Eggs are collected in a planned procedure, usually with sedation or anaesthesia. A sperm sample is collected or donor sperm is prepared according to the agreed plan.'],
  ['07', 'Fertilisation in the laboratory', 'The embryology team assesses the collected eggs and uses conventional IVF or ICSI when appropriate. Fertilisation is checked and the laboratory updates you according to its communication plan.'],
  ['08', 'Embryo culture and assessment', 'Fertilised eggs are observed as embryos develop. Not every egg fertilises and not every embryo continues developing. Suitable embryos may be considered for transfer or freezing.'],
  ['09', 'Embryo transfer', 'If a fresh transfer is planned and clinically appropriate, an embryo may be placed into the uterus using a fine catheter. In other circumstances, embryos may be frozen and transfer planned for a later cycle.'],
  ['10', 'Pregnancy test and follow-up', 'Your team will tell you when to take a pregnancy test and arrange follow-up based on the result. Ask about continued medication and available support.'],
];

const medicationGroups = [
  {
    name: 'Gonadotrophins (FSH, sometimes with LH)',
    purpose: 'Stimulate the ovaries so that several follicles may develop during an IVF cycle.',
    examples: 'Examples include follitropin alfa, follitropin beta and menotrophin. Brand and dose depend on the prescription.',
    effects: 'Possible effects include injection-site soreness, headache, breast tenderness, bloating and abdominal discomfort. Excessive ovarian response can contribute to OHSS.',
  },
  {
    name: 'GnRH antagonists or agonists',
    purpose: 'Help control the timing of ovulation and reduce the chance of an egg being released before planned retrieval. Protocols differ.',
    examples: 'Examples include cetrorelix or ganirelix (antagonists), and selected agonist medicines used in some protocols.',
    effects: 'Possible effects vary by medicine and may include headache, nausea, hot flushes, mood changes or injection-site reactions.',
  },
  {
    name: 'Trigger medication',
    purpose: 'Given at a carefully timed point to help eggs complete their final maturation before retrieval.',
    examples: 'May be an hCG medicine or a GnRH-agonist trigger, depending on the protocol and individual risk.',
    effects: 'Possible effects include headache, nausea, abdominal discomfort and breast tenderness. An hCG trigger may contribute to OHSS risk in susceptible patients.',
  },
 {
  name: 'Progesterone',
  purpose: 'This is a steroid hormone normally produced by the ovary after ovulation and by the placenta during pregnancy. It is used primarily to induce menses in anovulatory women and to help support early pregnancy. Aquagest contains micronized progesterone. Progesterone injections contain an oil base (either sesame or peanut oil). Possible symptoms include abdominal or pelvic pain, cramps, breast discomfort, nausea and vomiting, fatigue, drowsiness, depression, muscle or joint ache, bloating, weight gain and fluid retention. Injectable progesterone can cause pain, rash or swelling at the injection site.'
},
  {
    name: 'Oestrogen (estradiol)',
    purpose: 'May be used in some frozen embryo transfer or donor-egg cycles to help prepare and thicken the uterine lining.',
    examples: 'May be supplied as tablets, patches or another prescribed form.',
    effects: 'Possible effects include nausea, headache, breast tenderness, bloating and mood changes. Report unusual symptoms to your clinician.',
  },
  {
    name: 'Other medicines used in selected cases',
    purpose: 'Some patients may be prescribed additional medicines for a specific diagnosis or treatment need.',
    examples: 'These may include antibiotics around a procedure, thyroid treatment, medicines for insulin resistance, or other individually indicated treatment.',
    effects: 'Side effects depend on the specific medicine. Ask your prescriber or pharmacist for the patient information relevant to your own prescription.',
  },
];

const faqs = [
  {
    question: 'Does every egg collected become an embryo?',
    answer: 'No. Some follicles do not contain an egg, some collected eggs may be immature, and not every mature egg fertilises or develops into an embryo. Your embryology team will explain the results at each stage.',
  },
  {
    question: 'Will I be awake during egg retrieval?',
    answer: 'Egg retrieval is commonly performed with sedation or anaesthesia, but the exact approach depends on the clinic, your health and the planned procedure. Your team will explain fasting, medication and escort arrangements beforehand.',
  },
  {
    question: 'Can I choose which IVF medicines to take?',
    answer: 'Your fertility specialist selects medicines and doses based on your assessment and treatment plan. Do not start, stop, share or adjust fertility medicines without speaking to your clinical team.',
  },
  {
    question: 'Does embryo transfer guarantee pregnancy?',
    answer: 'No. Transfer is one stage in a process that also involves embryo development, implantation and ongoing pregnancy. A transfer can be technically successful without implantation occurring.',
  },
  { question: 'How much does IVF cost in Abuja?', answer: 'Ask the IVF administrators for the current consultation fee and an itemised estimate. Confirm whether medicines, scans, egg collection, laboratory work, transfer, freezing and storage are included.' },
  { question: 'How should I interpret IVF success rates?', answer: 'Ask whether a figure refers to a pregnancy test, clinical pregnancy or live birth, the age group represented and whether it is measured per cycle or embryo transfer. Your age and medical history can influence your chances. No clinic can guarantee pregnancy.' },
  { question: 'Can my partner have a fertility assessment?', answer: 'DIFF Medical Centre’s Andrology Service Unit provides male fertility assessment and semen analysis. Ask the clinical team which tests are appropriate.' },
];

export default function IVFPage() {
  const pageRef = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState<string>('art');
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        if (!reduced.matches && 'animate' in target) {
          target.animate([{ opacity: .55, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
            { duration: 680, easing: 'cubic-bezier(.2,.75,.25,1)' });
        }
        observer.unobserve(target);
      });
    }, { threshold: .12 });
    page.querySelectorAll('.ivf-reveal, .ivf-timeline-card, .ivf-service-card, .ivf-genetics article').forEach(el => observer.observe(el));
    let frame = 0;
    const track = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const reached = sections.flatMap(([, section]) => {
          const el = document.getElementById(section);
          const top = el?.getBoundingClientRect().top;
          return top !== undefined && top <= 190 ? [{ id: section, top }] : [];
        });
        if (!reached.length) { setCurrent('art'); return; }
        const top = Math.max(...reached.map(item => item.top));
        const group = reached.filter(item => Math.abs(item.top - top) < 5);
        setCurrent(previous => group.some(item => item.id === previous) ? previous : group[0].id);
      });
    };
    const scroller = page.querySelector('.ivf-nav-scroll');
    const syncTop = () => {
      const header = page.previousElementSibling;
      if (header) page.style.setProperty('--ivf-header-height', header.getBoundingClientRect().height + 'px');
    };
    syncTop();
    const resize = new ResizeObserver(syncTop);
    if (page.previousElementSibling) resize.observe(page.previousElementSibling);
    window.addEventListener('scroll', track, { passive: true });
    track();
    if (window.location.hash.length > 1) {
      const id = window.location.hash.substring(1);
      if (sections.some(([, section]) => section === id)) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }
    return () => {
      observer.disconnect(); resize.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener('scroll', track);
      if (scroller) scroller.scrollLeft = 0;
    };
  }, []);
  useEffect(() => {
    const scroller = pageRef.current?.querySelector('.ivf-nav-scroll');
    const active = scroller?.querySelector<HTMLElement>('[aria-current="location"]');
    if (scroller && active) {
      const left = active.offsetLeft - scroller.clientWidth / 2 + active.offsetWidth / 2;
      scroller.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  }, [current]);

  return (
    <>
    <Navbar />
    <main ref={pageRef} className="dmc-ivf min-h-screen bg-white text-slate-800">
      <section className="ivf-hero">
        <div className="ivf-hero-halo" aria-hidden="true" />
        <div className="ivf-wrap ivf-hero-grid">
          <div className="ivf-hero-copy">
            <nav aria-label="Breadcrumb" className="ivf-breadcrumb">
              <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/services">Medical services</Link><span aria-hidden="true">/</span><span aria-current="page">IVF</span>
            </nav>
            <p className="ivf-kicker"><span /> DIFF MEDICAL CENTRE · ABUJA</p>
            <h1>In-vitro Fertilization <span>(IVF)</span></h1>
            <p className="ivf-tagline">Your journey to parenthood starts here.</p>
            <p className="ivf-hero-description">Explore assisted reproductive technology, IVF and surrogacy. Understand each stage of treatment, the decisions involved and the support available along the way.</p>
            <div className="ivf-actions">
              <Link to="/inpersonbooknow" className="ivf-primary">Request an appointment <ArrowRight size={19} aria-hidden="true" /></Link>
              <a href="#ivf-journey" className="ivf-secondary">Explore the IVF journey <ChevronDown size={18} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="ivf-hero-visual">
            <div className="ivf-photo-frame">
              <img src="/ivf/ivf-hero.jpg" alt="IVF laboratory microscope and embryo monitoring equipment" width="5156" height="3440" fetchPriority="high" decoding="async" />
            </div>
            <div className="ivf-image-caption"><HeartHandshake size={26} aria-hidden="true"/><div><strong>Your fertility care, our priority</strong><span>Knowledge. Care. Possibility.</span></div></div>
          </div>
        </div>
      </section>
      <nav aria-label="IVF page sections" className="ivf-quick-nav">
        <div className="ivf-wrap ivf-nav-inner">
          <div className="ivf-nav-mobile">
            <label htmlFor="ivf-section-select">Explore this page</label>
            <select id="ivf-section-select" value={current} onChange={e => { setCurrent(e.target.value); jumpTo(e.target.value); }}>
              {sections.map(([label,id]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </div>
          <button className="ivf-nav-arrow" type="button" aria-label="Scroll IVF topics left" onClick={() => pageRef.current?.querySelector('.ivf-nav-scroll')?.scrollBy({ left: -300, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><ChevronLeft size={19} aria-hidden="true"/></button>
          <div className="ivf-nav-scroll">
            {sections.map(([label,id]) => <a key={id} href={'#' + id} aria-current={current === id ? 'location' : undefined} onClick={e => { e.preventDefault(); setCurrent(id); jumpTo(id); }}>{label}</a>)}
          </div>
          <button className="ivf-nav-arrow" type="button" aria-label="Scroll IVF topics right" onClick={() => pageRef.current?.querySelector('.ivf-nav-scroll')?.scrollBy({ left: 300, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><ChevronRight size={19} aria-hidden="true"/></button>
          <a href="#first-visit" className="ivf-nav-cta" onClick={e => { e.preventDefault(); jumpTo('first-visit'); }}>Plan your visit <ArrowUpRight size={15} aria-hidden="true"/></a>
        </div>
      </nav>

      {/* INTRODUCTION */}
      <section className="ivf-reveal mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-bold uppercase tracking-[0.2em] text-cyan-700">Understanding fertility treatment</p>
            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 md:text-5xl">
              Science that opens new possibilities.
            </h2>
          </div>
          <p className="text-lg leading-8 text-slate-600">
            Assisted Reproductive Technology (ART) refers to medical
            procedures used to help achieve pregnancy by handling eggs,
            sperm or embryos. IVF is one of the best-known forms of ART.
            Treatment is individualised because every fertility journey
            is different.
          </p>
        </div>
      </section>

      {/* ART SERVICES */}
      <section id="art" className="scroll-mt-20 bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="font-bold uppercase tracking-widest text-cyan-700">Assisted Reproductive Technology</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">Understanding your treatment options</h2>
            <p className="mt-4 leading-7 text-slate-600">Our team of experts will discuss which options are appropriate following your assessment.</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {artServices.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.number}
                  className="ivf-service-card rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition"
                >
                  
                  <div className="my-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-800">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
                </article>
              );
            })}
          </div>
          <div className="ivf-reveal ivf-cryo">
            <img src="/ivf/embryo-cryopreservation.jpg" alt="Embryo cryopreservation equipment" width="1920" height="1281" loading="lazy" decoding="async"/>
            <div><p className="font-bold uppercase tracking-widest text-cyan-700">Embryo cryopreservation</p><h3 className="mt-3 text-2xl font-bold text-slate-900">Planning ahead</h3><p className="mt-3 leading-7 text-slate-600">Speak with the fertility team about freezing suitable embryos, storage arrangements and the consent process.</p></div>
          </div>
        </div>
      </section>

      {/* IVF JOURNEY */}
      <section id="ivf-journey" className="scroll-mt-20 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="ivf-reveal text-center">
            <p className="font-bold uppercase tracking-widest text-cyan-700">Your treatment roadmap</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">The IVF journey in 10 steps</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-600">
              From your first consultation to your pregnancy test, understand
              what may happen at each stage.
            </p>
          </div>
          <div className="ivf-timeline relative mt-16">
            
            {ivfJourney.map(([number, title, description]) => (
              <div
                key={number}
                className="ivf-timeline-card relative flex gap-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:gap-8 md:p-7"
              >
                <div className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-800 font-bold text-white md:h-16 md:w-16">
                  {number}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="scroll-mt-20 bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="ivf-reveal max-w-2xl">
            <p className="font-bold uppercase tracking-widest text-cyan-300">The people behind the science</p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">Meet your fertility care team.</h2>
            <p className="mt-5 leading-7 text-slate-300">
             Our fertility team is made up of experienced embryologists, doctors and nurses. 
            </p>
          </div>
          <div className="ivf-team-grid mt-12">
            <article className="ivf-director ivf-reveal">
              <div className="ivf-director-photo"><img src="/ivf/dr-adesuwa.jpg" alt="Dr. Adesuwa Evans-Ogbebor, Embryology Laboratory Director" width="2440" height="3416" loading="lazy" decoding="async" /></div>
              <div className="ivf-profile">
                <p className="ivf-profile-label">Head of Department</p>
                <h3>Dr. Adesuwa Evans-Ogbebor</h3>
                <p className="ivf-profile-role">Embryology Laboratory Director</p>
                <h4>Qualifications</h4>
                <p>BSc. Microbiology, MSc. Clinical Embryology, PhD Genetics</p>
                <h4>Areas of expertise</h4>
                <p>Preimplantation genetic testing for aneuploidies (PGT-A), monogenic and single-gene disorders (PGT-M), and embryo sex determination.</p>
              </div>
            </article>
            <article className="ivf-team-photo-card ivf-reveal">
              <div className="ivf-team-photo"><img src="/ivf/ivf-team.jpg" alt="DIFF Medical Centre IVF team" width="3830" height="2553" loading="lazy" decoding="async" /></div>
              <div className="ivf-profile">
                <p className="ivf-profile-label">Fertility specialists</p>
                <h3>The team dedicated to making parenthood possible.</h3>
                <p>Our IVF administrators, nurses, doctors and embryology team work together to provide care throughout your fertility journey.</p>
                <Link to="/consultants" className="ivf-text-link">Explore our consultant directory <ArrowUpRight size={17} aria-hidden="true"/></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="first-visit" className="ivf-first-visit px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="ivf-reveal max-w-3xl">
            <p className="font-bold uppercase tracking-widest text-cyan-700">Your first appointment</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">Plan your first IVF consultation</h2>
            <p className="mt-5 leading-8 text-slate-600">Our IVF administrators can explain how to arrange a visit before you travel to DIFF Medical Centre, Gudu District, Abuja.</p>
          </div>
          <div className="ivf-visit-grid mt-10">
            <article className="ivf-reveal"><Phone size={30} /><h3>Speak to the IVF administrators</h3><p>Call the front desk and ask for the IVF team. If booking online, select OBGYN/IVF and the IVF Team. Your appointment is confirmed separately.</p></article>
            <article className="ivf-reveal"><FileText size={30} /><h3>Bring your medical records</h3><p>Bring any previous scan reports, semen analysis results, laboratory reports, fertility treatment details and a list of medicines.</p></article>
            <article className="ivf-reveal"><Users size={30} /><h3>Plan travel and follow-up</h3><p>Ask which appointments need to be in person, whether a partner should attend, and how you will receive updates.</p></article>
          </div>
          <div className="ivf-visit-actions"><Link to="/inpersonbooknow" className="ivf-primary">Request an IVF visit <ArrowRight size={18}/></Link><a href={'tel:' + frontDesk} className="ivf-outline"><Phone size={18}/> Call +234 815 087 1200</a><Link to="/contact" className="ivf-text-link">Contact and directions <ArrowUpRight size={17}/></Link></div>
        </div>
      </section>

      {/* CONSENT */}
      <section id="consent" className="scroll-mt-20 bg-cyan-50 px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-900 text-white">
              <FileText size={28} />
            </div>
           <p className="mt-6 font-bold uppercase tracking-widest text-cyan-800">
  Consent Forms
</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-slate-950 md:text-5xl">
              
              Your signature matters. Your understanding matters even more.
            </h2>
          </div>
          <div className="ivf-reveal rounded-3xl bg-white p-8 shadow-sm">
            <p className="text-lg font-semibold leading-8 text-slate-800">
              You will be expected to review and sign several consent forms
              during your fertility treatment.
            </p>
            <p className="mt-4 leading-7 text-slate-600">
              These documents may cover treatment procedures, the handling
              and use of eggs, sperm and embryos, embryo and sperm freezing and storage,
              donor material, surrogacy arrangements, and the use and
              protection of your medical information.
            </p>
            <div className="mt-6 rounded-2xl border-l-4 border-cyan-700 bg-cyan-50 p-5">
              <p className="font-bold text-slate-900">Never sign what you do not understand.</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Ask questions, request clarification and make sure you
                understand the implications before giving consent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EGG RETRIEVAL */}
      <section id="retrieval" className="scroll-mt-20 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-bold uppercase tracking-widest text-cyan-700">After egg collection</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">What happens after egg retrieval?</h2>
              <p className="mt-5 leading-8 text-slate-600">
                The collected fluid is examined by the embryology team to
                identify eggs. The eggs are assessed, and suitable mature
                eggs may be inseminated using IVF or ICSI, depending on
                your treatment plan.
              </p>
              <p className="mt-4 leading-8 text-slate-600">
                Fertilisation and embryo development are monitored in the
                laboratory. Not every collected egg will be mature, fertilise
                or develop into an embryo suitable for transfer.
              </p>
            </div>
            <div className="ivf-reveal rounded-3xl bg-slate-950 p-8 text-white">
              <h3 className="text-2xl font-bold">Recovery after retrieval</h3>
              <p className="mt-4 leading-7 text-slate-300">
                Mild cramping, bloating, spotting and tiredness can occur.
                Follow the instructions given to you about rest, medication,
                activity and when to resume normal routines.
              </p>
              <div className="mt-6 border-t border-white/20 pt-6">
                <h4 className="font-bold text-cyan-300">Know when to seek help</h4>
                <p className="mt-3 leading-7 text-slate-300">
                  Contact your nurse urgently for severe or worsening
                  pain, marked abdominal swelling, persistent vomiting,
                  reduced urination or breathlessness. 
                </p>
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <article className="ivf-reveal rounded-3xl border border-slate-200 p-8">
              <Microscope className="text-cyan-700" size={32} />
              <h3 className="mt-5 text-xl font-bold">Mock embryo transfer</h3>
              <p className="mt-3 leading-7 text-slate-600">
                A mock transfer is a practice procedure that may help the
                doctor/embryologist assess the route into the uterus and estimate
                catheter placement before the actual embryo transfer.
                It is not an embryo transfer and is not done on every
                patient.
              </p>
            </article>
            <article className="ivf-reveal rounded-3xl border border-slate-200 p-8">
              <ShieldAlert className="text-cyan-700" size={32} />
              <h3 className="mt-5 text-xl font-bold">Possible risks and side effects</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Risks can include bleeding, infection, injury to nearby
                structures and complications related to sedation or
                anaesthesia. All other possible risks and side effects will be properly explained before the procedure is carried out.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* DONOR EGGS */}
      <section id="donor-eggs" className="scroll-mt-20 bg-slate-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="font-bold uppercase tracking-widest text-cyan-700">Alternative treatment pathway</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">Understanding donor eggs or sperm.</h2>
              <p className="mt-5 leading-8 text-slate-600">
                Donor-egg or donor-sperm treatment may be considered in selected circumstances,
                such as when a patient cannot use their own eggs or sperm or when
                previous assessment indicates that donor treatment may be an
                appropriate option.
              </p>
              <p className="mt-4 leading-8 text-slate-600">
                The donor's eggs are collected and fertilised with sperm
                according to the agreed treatment plan. An embryo may then
                be considered for transfer to the recipient.
              </p>
            </div>
            <div className="ivf-reveal rounded-3xl bg-white p-8 shadow-sm">
              <h3 className="text-2xl font-bold text-slate-900">Preparing the recipient's uterus</h3>
              <p className="mt-4 leading-7 text-slate-600">
                The uterine lining may be prepared using prescribed oestrogen
                and progesterone or through a natural-cycle approach, depending
                on the patient's circumstances and clinical plan.
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                Ultrasound monitoring and other assessments may be used to
                determine whether the lining is suitable for transfer.
                Medication timing is important and must follow the clinic's
                instructions.
              </p>
            </div>
          </div>
        </div>
      </section>
    


{/* ADVANCED GENETIC TESTING & EMBRYO SELECTION */}
<section id="specialised-services" className="ivf-genetics scroll-mt-28 px-6 py-16 md:py-20">

  <div className="ivf-reveal max-w-4xl mx-auto text-center mb-10">
    <span className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">
      Advanced Reproductive Technology
    </span>

    <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900">
      Advanced Genetic Testing & Embryo Selection
    </h2>

    <p className="mt-4 text-slate-600 leading-relaxed">
      Modern reproductive genetics allows us to examine embryos for
      specific chromosomal and inherited genetic conditions before
      transfer. These specialised procedures help guide embryo
      selection and support informed reproductive decisions.
    </p>
  </div>

  <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">

    {/* PGT-A */}
    <article
      id="pgt-a"
      className="scroll-mt-28 relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md hover:shadow-xl transition-all duration-300"
    >
      <div className="h-1.5 bg-gradient-to-r from-cyan-500 to-blue-600" />

      <div className="p-6 md:p-7">

        <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center mb-5">
          <Dna size={25} />
        </div>

        <span className="text-xs font-bold tracking-widest text-cyan-700 uppercase">
          Chromosomal Screening
        </span>

        <h3 className="mt-2 text-xl font-bold text-slate-900">
          PGT-A
        </h3>

        <p className="mt-1 text-sm font-semibold text-slate-500">
          Preimplantation Genetic Testing for Aneuploidies
        </p>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">

          <p>
            PGT-A is a specialised genetic screening procedure used
            during IVF to examine embryos for abnormal chromosome
            numbers. A typical human embryo has 46 chromosomes,
            arranged in 23 pairs.
          </p>

          <p>
            An embryo with an extra or missing chromosome is described
            as aneuploid. Such chromosomal abnormalities can contribute
            to failed implantation, miscarriage or certain genetic
            conditions, including Down syndrome.
          </p>

          <p>
            During the procedure, a few cells are carefully collected
            from the outer layer of a developing blastocyst and sent
            to a genetic laboratory for analysis. The results help
            identify embryos with chromosomal findings that may
            influence their suitability for transfer.
          </p>

          <p>
            PGT-A is a screening tool, not a guarantee of pregnancy
            or a healthy baby. Results may also identify mosaic
            embryos, which require careful specialist interpretation.
          </p>

        </div>

        <div className="mt-6 rounded-xl bg-cyan-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-cyan-800">
            Its purpose
          </p>
          <p className="mt-1 text-sm text-cyan-900 leading-relaxed">
            To provide additional chromosomal information that can
            help guide embryo selection during IVF.
          </p>
        </div>

      </div>
    </article>


    {/* PGT-M */}
    <article
      id="pgt-m"
      className="scroll-mt-28 relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md hover:shadow-xl transition-all duration-300"
    >
      <div className="h-1.5 bg-gradient-to-r from-violet-500 to-purple-600" />

      <div className="p-6 md:p-7">

        <div className="w-12 h-12 rounded-2xl bg-violet-50 text-violet-700 flex items-center justify-center mb-5">
          <Microscope size={25} />
        </div>

        <span className="text-xs font-bold tracking-widest text-violet-700 uppercase">
          Inherited Genetic Conditions
        </span>

        <h3 className="mt-2 text-xl font-bold text-slate-900">
          PGT-M
        </h3>

        <p className="mt-1 text-sm font-semibold text-slate-500">
          Preimplantation Genetic Testing for Monogenic Disorders
        </p>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">

          <p>
            PGT-M is a specialised genetic testing procedure designed
            for individuals or couples who carry, or are affected by,
            a known inherited single-gene disorder.
          </p>

          <p>
            Unlike PGT-A, which examines chromosome numbers, PGT-M
            focuses on a specific gene mutation known to cause
            an inherited condition within a family.
          </p>

          <p>
            Examples of conditions that may be considered for PGT-M
            include sickle cell disease, cystic fibrosis, thalassaemia
            and certain inherited muscular or neurological disorders.
          </p>

          <p>
            Before IVF begins, the responsible genetic alteration
            must be identified and a suitable testing strategy
            developed. Embryos are then tested to determine which
            have inherited the condition-associated genetic variant.
          </p>

          <p>
            This enables specialists to identify embryos without
            the targeted disease-causing genetic combination for
            consideration during embryo transfer. Genetic counselling
            is essential because inheritance patterns and carrier
            status can differ between conditions.
          </p>

        </div>

        <div className="mt-6 rounded-xl bg-violet-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-violet-800">
            Its purpose
          </p>
          <p className="mt-1 text-sm text-violet-900 leading-relaxed">
            To reduce the risk of passing on a specific known
            inherited single-gene disorder to a child.
          </p>
        </div>

      </div>
    </article>


    {/* GENDER SELECTION */}
    <article
      id="gender-selection"
      className="scroll-mt-28 relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md hover:shadow-xl transition-all duration-300"
    >
      <div className="h-1.5 bg-gradient-to-r from-emerald-500 to-teal-600" />

      <div className="p-6 md:p-7">

        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5">
          <Users size={25} />
        </div>

        <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
          Embryo Sex Determination
        </span>

        <h3 className="mt-2 text-xl font-bold text-slate-900">
          Gender Selection
        </h3>

        <p className="mt-1 text-sm font-semibold text-slate-500">
          Embryo Sex Selection Through Genetic Testing
        </p>

        <div className="mt-5 space-y-3 text-sm leading-relaxed text-slate-600">

          <p>
            Gender selection, more accurately described as embryo
            sex selection, involves identifying the chromosomal sex
            of embryos created through IVF before an embryo is
            selected for transfer.
          </p>

          <p>
            This information can be obtained through appropriate
            preimplantation genetic testing, such as PGT-A, which
            examines the sex chromosomes alongside other chromosome
            information.
          </p>

          <p>
            Typically, embryos with XX sex chromosomes are classified
            as chromosomally female, while those with XY sex
            chromosomes are classified as chromosomally male.
          </p>

          <p>
            The information may be particularly relevant for couples
            at risk of transmitting certain sex-linked genetic
            disorders, where selecting an embryo with the appropriate
            chromosomal sex may help reduce the risk of an affected
            pregnancy.
          </p>

          <p>
            Sex selection does not determine a child's future
            gender identity, and it does not guarantee implantation
            or a successful pregnancy. Its availability, particularly
            for non-medical reasons, is subject to applicable laws,
            ethical guidance and clinic policy.
          </p>

        </div>

        <div className="mt-6 rounded-xl bg-emerald-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
            Its purpose
          </p>
          <p className="mt-1 text-sm text-emerald-900 leading-relaxed">
            To provide chromosomal sex information for appropriate
            reproductive and genetic decision-making.
          </p>
        </div>

      </div>
    </article>

  </div>



</section>



      {/* SURROGACY */}
      <section id="surrogacy" className="scroll-mt-20 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="ivf-reveal max-w-3xl">
            <p className="font-bold uppercase tracking-widest text-cyan-700">Another pathway to parenthood</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">Understanding surrogacy.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Surrogacy is an arrangement in which a woman carries a pregnancy
              for an intended parent or parents. It involves medical,
              psychological, ethical and legal considerations and requires
              careful planning.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="ivf-reveal rounded-3xl bg-cyan-50 p-8">
              <Baby size={32} className="text-cyan-800" />
              <h3 className="mt-5 text-2xl font-bold">Gestational surrogacy</h3>
              <p className="mt-4 leading-7 text-slate-600">
                An embryo created through IVF is transferred to the surrogate.
                The surrogate does not provide the egg used to create the
                embryo.
              </p>
            </article>
            <article className="ivf-reveal rounded-3xl bg-slate-100 p-8">
              <HeartHandshake size={32} className="text-cyan-800" />
              <h3 className="mt-5 text-2xl font-bold">Traditional surrogacy</h3>
              <p className="mt-4 leading-7 text-slate-600">
                In traditional surrogacy, the person carrying the pregnancy also provides the egg and therefore has a genetic connection to the child.
                
              </p>
            </article>
          </div>
          <div className="mt-8 rounded-3xl border border-slate-200 p-8">
            <h3 className="text-2xl font-bold text-slate-900">What does the process involve?</h3>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['01', 'Initial consultation', 'Discuss medical history, suitability and expectations.'],
                ['02', 'Assessment', 'Medical and psychological assessment of relevant parties.'],
                ['03', 'Planning and consent', 'Review the medical, ethical and legal arrangements with appropriate independent advice.'],
                ['04', 'Treatment and follow-up', 'Where lawful and clinically approved, treatment and pregnancy monitoring are coordinated.'],
              ].map(([number, title, description]) => (
                <div key={number}>
                  <span className="font-bold text-cyan-700">{number}</span>
                  <h4 className="mt-2 font-bold text-slate-900">{title}</h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 rounded-2xl bg-amber-50 p-5 text-sm leading-7 text-amber-950">
              Surrogacy laws and requirements vary by jurisdiction. Our surrogacy service, eligibility criteria or programme offered by us have been confirmed against approved policy and applicable Nigerian legal requirements.
            </p>
          </div>
        </div>
      </section>

      {/* MEDICATIONS */}
      <section id="medications" className="scroll-mt-20 bg-slate-950 px-6 py-20 text-white">
        <div className="mx-auto max-w-5xl">
          <div className="ivf-reveal text-center">
            <p className="font-bold uppercase tracking-widest text-cyan-300">Patient education</p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">Know your medications.</h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">
              IVF medicines have different purposes at different stages
              of treatment. Your own protocol and dosage must be prescribed
              by your fertility specialist.
            </p>
          </div>
          
          <div className="mt-12 space-y-4">
            {medicationGroups.map((medicine, index) => (
              <details key={medicine.name} className="ivf-medication" open={index === 0}>
                <summary><span>{medicine.name}</span><ChevronDown aria-hidden="true" /></summary>
                <div className="ivf-disclosure-body">
                  <p>{medicine.purpose}</p>
                  {medicine.examples && <p><strong>Examples: </strong>{medicine.examples.replace(/^Examples include /,'')}</p>}
                  {medicine.effects && <p><strong>Possible side effects: </strong>{medicine.effects.replace(/^Possible effects include /,'')}</p>}
                </div>
              </details>
            ))}
          </div>
          <p className="mt-8 text-sm leading-7 text-slate-400">
            This information is educational, not a prescription. Side effects
            vary, and not every patient experiences them. Always follow your
            own prescription and seek advice from your clinical team.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="scroll-mt-20 px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="ivf-reveal text-center">
            <p className="font-bold uppercase tracking-widest text-cyan-700">Need clarity?</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">Frequently asked questions</h2>
          </div>
          <div className="mt-12 space-y-4">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="ivf-faq" open={index === 0}>
                <summary><span>{faq.question}</span><ChevronDown className="shrink-0 text-cyan-700" aria-hidden="true" /></summary>
                <div className="ivf-disclosure-body"><p>{faq.answer}</p>{faq.question === 'Can my partner have a fertility assessment?' && <Link to="/andrology" className="ivf-text-link">Explore the Andrology Service Unit <ArrowUpRight size={17} /></Link>}</div>
              </details>
            ))}
          </div>
          <aside className="ivf-reading" aria-label="Further reading">
            <p>This information is a general educational guide. Speak with your clinician about your own circumstances and treatment plan.</p>
            <a href="https://www.nhs.uk/tests-and-treatments/ivf/" target="_blank" rel="noreferrer">NHS: IVF treatment and risks <ArrowUpRight size={16}/></a>
            <a href="https://www.hopkinsmedicine.org/gynecology-obstetrics/specialty-areas/fertility-center/infertility-services/surrogacy" target="_blank" rel="noreferrer">Johns Hopkins Medicine: Surrogacy <ArrowUpRight size={16}/></a>
          </aside>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-r from-cyan-950 to-teal-800 px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <Sparkles className="mx-auto text-cyan-300" size={36} />
          <h2 className="mt-5 text-3xl font-bold md:text-5xl">Every fertility journey deserves understanding.</h2>
          <p className="mt-5 leading-8 text-cyan-50">
            Speak with the appropriate clinical team to understand your
            options, ask questions and discuss the next steps.
          </p>
          <div className="ivf-actions ivf-final-actions">
            <Link to="/appointment" className="ivf-primary">Book an appointment <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a href={'tel:' + frontDesk} className="ivf-secondary"><Phone size={18} aria-hidden="true"/> Call the front desk</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
    </>
  );
}

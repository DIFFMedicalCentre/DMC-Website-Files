
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  ChevronDown,
  HeartPulse,
  Stethoscope,
  ShieldCheck,
  Siren,
  HeartHandshake,
  Microscope,
  ClipboardList,
  Phone,
  ScanHeart,
  Waves,
} from 'lucide-react';

import './CardiologyPage.css';


const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
};

const services = [
  { icon: Activity, title: 'Electrocardiography (ECG)', text: 'A recording of the heart’s electrical activity to support the assessment of rhythm and other cardiac concerns.' },
  { icon: ScanHeart, title: 'Echocardiography', text: 'Ultrasound imaging that helps clinicians assess the heart’s structure, chambers, valves and pumping function.' },
  { icon: Waves, title: 'Cardiac risk assessment', text: 'A review of relevant risk factors, medical history and measurements to help guide prevention and follow-up.' },
  { icon: HeartPulse, title: 'Blood pressure care', text: 'Assessment, monitoring and care planning for people living with high or low blood pressure.' },
  { icon: Stethoscope, title: 'Cardiology consultation', text: 'Clinical evaluation of symptoms such as chest discomfort, palpitations, breathlessness and dizziness.' },
  { icon: ClipboardList, title: 'Ongoing heart-health review', text: 'Follow-up appointments to review progress, discuss results and support continuity of care.' },
];

const conditions = [
  'High blood pressure (hypertension)', 'Coronary artery disease', 'Heart rhythm concerns (arrhythmias)',
  'Heart failure', 'Valvular heart disease', 'Chest pain and palpitations',
];

const faqs = [
  { q: 'When should I see a cardiologist?', a: 'Consider a cardiology assessment if you experience recurring chest discomfort, palpitations, unexplained breathlessness, fainting or persistent dizziness, or if you have cardiovascular risk factors. If symptoms are sudden or severe, seek emergency medical care.' },
  { q: 'Do I need a referral before booking?', a: 'You can contact DIFF Medical Centre to confirm the current appointment process and whether a referral is required for your particular needs.' },
  { q: 'Should I prepare before an ECG or echocardiogram?', a: 'Preparation depends on the specific test. When booking, ask the care team for instructions and bring any relevant medical reports, medication list and previous test results.' },
  { q: 'Can I book a follow-up appointment?', a: 'Yes. Use the appointment link or contact the centre to arrange a review based on your clinician’s recommendation.' },
];

export default function CardiologyPage() {
  return (
    <>
      <Navbar />
      <main className="cardiology-page">
      <section className="cardio-hero">
        <div className="cardio-shell cardio-hero-grid">
          <motion.div className="cardio-hero-copy" initial="hidden" animate="visible" variants={fadeUp}>
            <span className="cardio-eyebrow"><span /> HEART &amp; CIRCULATORY CARE</span>
            <h1>Care for your heart.<br /><em>Care for your life.</em></h1>
            <p className="cardio-lead">Thoughtful cardiovascular assessment and personalised care to help you understand, protect and look after your heart.</p>
            <div className="cardio-hero-actions">
              <a className="cardio-btn cardio-btn-primary" href="/Appointment">Book an appointment <ArrowRight size={18} /></a>
              <a className="cardio-text-link" href="#cardiology-services">Explore our services <ArrowUpRight size={17} /></a>
            </div>
            <div className="cardio-trust-row">
              <span><ShieldCheck size={17} /> Patient-centred care</span>
              <span><BadgeCheck size={17} /> Clinical assessment</span>
            </div>
          </motion.div>
          <motion.div className="cardio-hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7 }}>
            <img src="/25.jpg" alt="Cardiologist at DIFF Medical Centre" />
            <div className="cardio-image-shade" />
            <div className="cardio-floating-note"><span className="cardio-note-icon"><HeartPulse size={22} /></span><span><b>Your heart matters</b><small>Make your heart health a priority</small></span></div>
            <div className="cardio-pulse-line"><Activity size={18} /><span>HEART HEALTH, EVERY STEP</span></div>
          </motion.div>
        </div>
        <div className="cardio-hero-orb cardio-orb-one" /><div className="cardio-hero-orb cardio-orb-two" />
      </section>

      <section className="cardio-intro cardio-section">
        <div className="cardio-shell cardio-intro-grid">
          <div className="cardio-section-label"><span>01 / ABOUT THE SERVICE</span><div /></div>
          <div className="cardio-intro-content">
            <h2>Supporting healthier hearts through <span>informed care.</span></h2>
            <p>Heart health is an important part of overall wellbeing. At DIFF Medical Centre, our Cardiology service is focused on evaluating cardiovascular concerns, supporting early identification of risk factors and helping patients make informed decisions about their care.</p>
            <p>Whether you are seeking advice about a new symptom or need continued monitoring, our team can guide you through the next steps with attention, respect and clear communication.</p>
            <a className="cardio-inline-link" href="/Appointment">Speak with our team <ArrowRight size={17} /></a>
          </div>
          <div className="cardio-intro-photo"><img src="/26.jpg" alt="Cardiac assessment at DIFF Medical Centre" /><div className="cardio-photo-caption"><HeartPulse size={19} /><span>Care that puts people first</span></div></div>
        </div>
      </section>

      <section className="cardio-services cardio-section" id="cardiology-services">
        <div className="cardio-shell">
          <div className="cardio-section-heading"><div><span className="cardio-kicker">02 / WHAT WE OFFER</span><h2>Cardiology services</h2></div><p>From assessment to follow-up, explore the areas of heart-health care available through our service.</p></div>
          <div className="cardio-service-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return <motion.article className="cardio-service-card" key={service.title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .18 }} variants={fadeUp} transition={{ delay: index * .05 }}>
                <div className="cardio-service-icon"><Icon size={23} strokeWidth={1.8} /></div><span className="cardio-card-number">0{index + 1}</span>
                <h3>{service.title}</h3><p>{service.text}</p><a href="/Appointment" aria-label={`Enquire about ${service.title}`}><ArrowUpRight size={19} /></a>
              </motion.article>;
            })}
          </div>
          <p className="cardio-small-print">Specific investigations and treatment options are determined by clinical assessment and availability. Please contact the centre to confirm the services currently offered.</p>
        </div>
      </section>

      <section className="cardio-conditions cardio-section">
        <div className="cardio-shell cardio-conditions-grid">
          <div className="cardio-conditions-image"><img src="https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=85" alt="Medical professional using a stethoscope during patient care" /><div className="cardio-image-stamp"><HeartPulse size={25} /><span>Know your<br />heart health</span></div></div>
          <div className="cardio-conditions-copy"><span className="cardio-kicker">03 / HEART HEALTH</span><h2>Understanding the conditions we help assess</h2><p>Cardiovascular conditions can affect people in different ways. An appropriate clinical review can help identify concerns and determine a suitable care plan.</p>
            <div className="cardio-condition-list">{conditions.map(item => <div key={item}><CheckCircle2 size={18} />{item}</div>)}</div>
            <a className="cardio-btn cardio-btn-outline" href="/Appointment">Arrange a consultation <ArrowRight size={18} /></a>
          </div>
        </div>
      </section>

      <section className="cardio-approach cardio-section">
        <div className="cardio-shell"><div className="cardio-approach-heading"><span className="cardio-kicker">04 / THE DIFF APPROACH</span><h2>Clear guidance at every<br /><span>step of your care.</span></h2></div>
          <div className="cardio-approach-grid">
            <article><span>01</span><div className="cardio-approach-icon"><ClipboardList size={23} /></div><h3>Listen &amp; assess</h3><p>We begin by understanding your symptoms, medical history and health concerns.</p></article>
            <article><span>02</span><div className="cardio-approach-icon"><Microscope size={23} /></div><h3>Investigate</h3><p>Where appropriate, your clinician may recommend tests to support a clearer assessment.</p></article>
            <article><span>03</span><div className="cardio-approach-icon"><HeartHandshake size={23} /></div><h3>Plan &amp; support</h3><p>Discuss your findings and next steps with a care plan suited to your clinical needs.</p></article>
          </div>
        </div>
      </section>

      <section className="cardio-emergency-strip"><div className="cardio-shell"><div className="cardio-emergency-icon"><Siren size={24} /></div><div><b>Experiencing a medical emergency?</b><p>Sudden or severe chest pain, difficulty breathing, collapse or stroke symptoms need urgent medical attention. Do not wait for a routine appointment.</p></div><a href="tel:08150871200">Call DIFF <Phone size={17} /></a></div></section>

      <section className="cardio-faq cardio-section">
        <div className="cardio-shell cardio-faq-grid"><div><span className="cardio-kicker">05 / NEED TO KNOW</span><h2>Frequently asked<br /><span>questions.</span></h2><p>Some helpful information before your visit. If you need further guidance, our team can assist.</p><a className="cardio-inline-link" href="/ContactUs">Contact DIFF Medical Centre <ArrowRight size={17} /></a></div>
          <div className="cardio-faq-list">{faqs.map((faq, i) => <details key={faq.q} open={i === 0}><summary>{faq.q}<ChevronDown size={19} /></summary><p>{faq.a}</p></details>)}</div>
        </div>
      </section>

      <section className="cardio-final-cta"><div className="cardio-shell cardio-final-cta-inner"><div className="cardio-cta-mark"><HeartPulse size={30} /></div><div><span>YOUR HEART DESERVES ATTENTION</span><h2>Take the next step towards better heart health.</h2><p>Connect with DIFF Medical Centre to enquire about a cardiology consultation.</p></div><a className="cardio-btn cardio-btn-white" href="/Appointment">Book an appointment <ArrowRight size={18} /></a></div></section>
      </main>
      <Footer />
    </>
  );
}

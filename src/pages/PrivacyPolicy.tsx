import { useEffect } from 'react';
import { ArrowUp, FileText, LockKeyhole, Mail, Printer, ShieldCheck } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Management/DPO: approve the policy, complete the retention schedule and confirm
// the privacy contact and transfer arrangements before publishing. Set the actual
// approved effective date below; do not backdate or invent retention periods.
const effectiveDate = '';
const privacyEmail = 'info@diffmedicalcentre.com';

const sections = [
  { id: 'scope', title: 'Who we are and what this notice covers', paragraphs: [
    'DIFF Medical Centre (DMC), No. 10 DIFF Road, off Oladipo Diya Road, Gudu District, Abuja, Nigeria, is responsible for personal data it determines how and why to use in its healthcare and digital services. This notice explains how we handle information about patients, prospective patients, authorised representatives, caregivers and website visitors.',
    'It covers this website, physical and virtual appointment requests, consultation administration, payment verification, contact enquiries and feedback. Clinical care may involve additional notices and consent processes; this notice does not replace informed consent to medical treatment or telemedicine. Our approach is guided by the Nigeria Data Protection Act 2023 (NDPA), applicable Nigeria Data Protection Commission (NDPC) directives and the confidentiality obligations of the National Health Act 2014.'
  ]},
  { id: 'information', title: 'Information we collect', paragraphs: ['The information required depends on the service you request. We aim to collect information relevant to that purpose.'], bullets: [
    'Identification and contact: names, date of birth, gender, telephone and WhatsApp numbers, email, residential address and hospital number where applicable.',
    'Registration: nationality, state of origin, local government area, marital status, next-of-kin details and how you heard about DMC, where requested.',
    'Healthcare and appointments: requested service, consultant, appointment dates, previous patient status, booking references, availability and communications. Information about the care you seek can reveal sensitive health information. Clinical records may include medical history, examinations, diagnoses, results and treatment information obtained during care.',
    'Payments: expected fee, currency, transaction references and identifiers, payment status, reservation details, verification evidence and relevant payer information. Card and bank authentication details are handled through the external payment provider, not requested by DMC’s appointment form.',
    'Enquiries and feedback: contact information, comments, ratings and information you choose to share.',
    'Technical and security information: IP address, browser or device information, request times, access and error logs, security verification information, email delivery events and identifiers necessary to operate the website and protect bookings.'
  ]},
  { id: 'sources', title: 'Where information comes from', paragraphs: [
    'We obtain information from you when you use our services, from a person authorised to act for you, from our staff and care providers during service delivery, and from relevant service providers such as payment, email and meeting platforms. Technical information may be generated when you visit our website or use our portal.',
    'When providing another person’s details, please ensure you are authorised to do so and inform them of this notice where appropriate. Do not provide information beyond what is needed for the requested service.'
  ]},
  { id: 'purposes', title: 'Why we use information and our lawful bases', paragraphs: [
    'Under section 25 of the NDPA, the applicable basis depends on the specific purpose. Where health or other sensitive data is involved, an additional condition under section 30 must also apply; ordinary website use is not blanket consent to sensitive-data processing.'
  ], bullets: [
    'Arranging appointments, checking patient identity, contacting you, coordinating consultant availability and administering agreed services: steps you request before a contract or performance of a service agreement, and where applicable legitimate interests in safe service administration.',
    'Providing healthcare and maintaining clinical records: applicable service and legal obligations, and the sensitive-data condition for medical care carried out by or under a professional owing a duty of confidentiality (section 30(1)(g)).',
    'Billing, reconciliation and preventing duplicate or fraudulent payments: performance of the service agreement, legal accounting obligations and legitimate interests in preventing abuse, subject to your rights.',
    'Responding to enquiries, feedback, complaints and improving service quality: responding to your request and legitimate interests in service improvement; consent where a particular optional activity requires it.',
    'Protecting systems, investigating incidents and maintaining security logs: legitimate interests in safety and security and compliance with legal obligations. Protecting vital interests may apply in emergencies where the relevant legal conditions are met.',
    'Optional marketing, identifiable publicity, research or recordings: separate permission or another specific lawful basis as applicable, with additional safeguards for sensitive information. Consent, where relied upon, may be withdrawn without invalidating earlier lawful processing.'
  ]},
  { id: 'confidentiality', title: 'Medical confidentiality and sensitive information', paragraphs: [
    'Health information, including fertility, reproductive health, genetic or other sensitive information, requires particular care. Access and disclosure must be limited to legitimate purposes and appropriately authorised persons. We treat clinical information as confidential and apply the restrictions in the National Health Act 2014 and the NDPA.',
    'Information may be shared where necessary for your care in accordance with law, with appropriate permission, or where a lawful exception applies, such as a legal requirement or serious public health threat. A family relationship, payment of a bill or knowledge of a booking reference does not automatically authorise access to another patient’s records.',
    'Please avoid sending intimate medical details, test results or identity documents through general contact forms or public social media. Ask your care team for an appropriate secure channel.'
  ]},
  { id: 'appointments', title: 'Physical and virtual appointments', paragraphs: [
    'Physical booking requests use the information you provide to arrange your visit and contact you. A submitted request is not necessarily a confirmed appointment. Virtual services, when available, use booking details to request consultant availability, reserve a slot, verify payment and arrange the consultation.',
    'We use Zoho Meeting for scheduled virtual consultations. The platform may process participant names, meeting identifiers, connection details, audio, video and information you choose to share. Keep your invitation, access link and passcode private. Join from a private place, verify the identity of anyone present and use a secure device and connection.',
    'The intended virtual meeting policy requires the host to start the session and control participant admission. Automatic recording is to remain disabled for consultations. Recording or sharing consultation content should occur only when appropriately authorised, with separate informed permission where required. Do not record or redistribute another person’s clinical information without lawful authority.',
    'Virtual care has technical limitations and is not a replacement for emergency services. Your clinician may recommend an in-person visit. Contact DMC if you cannot join securely or need an alternative arrangement.'
  ]},
  { id: 'payments', title: 'Payments and transaction verification', paragraphs: [
    'When virtual payments are available, checkout is provided through Flutterwave hosted payment links. Flutterwave and relevant payment institutions process payment instrument and authentication information under their own applicable terms and privacy notices. Do not send card numbers, CVV, PINs, banking passwords or one-time codes to DMC staff or through our forms.',
    'The appointment portal may capture transaction details returned by Flutterwave or receive a reference from you for recovery. A returned status or reference does not establish that payment succeeded. Authorised personnel independently verify the payment against merchant records before approving it. Duplicate-reference checks help prevent reuse; another patient’s identity is not shown in a public duplicate-reference warning.',
    'If a payment appears unsuccessful, duplicated or unlinked, contact DMC before paying again. Payment and appointment records may be retained for reconciliation, disputes, fraud prevention and applicable legal obligations.'
  ]},
  { id: 'sharing', title: 'Who may receive your information', paragraphs: [
    'Access is intended to be limited to information necessary for the recipient’s role. Depending on the service, recipients may include the following:'
  ], bullets: [
    'Treating clinicians, authorised hospital staff and relevant healthcare partners for legitimate care and administration.',
    'Authorised appointment and finance personnel for booking management, billing, reconciliation and fraud prevention.',
    'Netlify (website hosting, server functions and configured forms); Supabase (appointment database and portal authentication); Resend and Zoho Mail (transactional communications and email handling); Zoho Meeting (virtual consultations); Cloudflare Turnstile (human verification and abuse prevention); Flutterwave and participating financial institutions (payment processing and verification).',
    'Other necessary infrastructure services, including location and calendar information providers, external website content or map providers, where their features are used.',
    'Regulators, courts, public authorities, professional advisers or other recipients when a lawful obligation or another permitted disclosure applies, subject to medical confidentiality.'
  ], after: 'Providers may act on our instructions or as separate controllers, depending on their function. We do not authorise sale of patient records or disclosure of confidential medical information for unrelated advertising.'},
  { id: 'storage', title: 'Cookies, browser storage and external services', paragraphs: [
    'The website and third-party services may use cookies or similar technologies for security, service operation and user preferences. Cloudflare Turnstile may use technical signals to distinguish legitimate visitors from automated abuse. Embedded maps and external content may receive network and browser information when loaded.',
    'The virtual payment return feature uses temporary browser session storage to associate checkout with the correct booking. Closing the tab, clearing storage or using a different browser can interrupt recovery. On a shared device, close the session and clear sensitive browsing information when you finish.',
    'You may manage browser storage and cookies in your browser settings. Blocking essential functions may prevent booking or security verification. Any optional analytics or advertising technologies introduced in future must be assessed and disclosed, with appropriate consent controls where required. External websites, including social media and payment services, have their own privacy practices.'
  ]},
  { id: 'transfers', title: 'International processing', paragraphs: [
    'Some infrastructure and communication providers may process or access information outside Nigeria. International processing can involve hosting, technical support, payment processing, email delivery or virtual meetings. DMC must assess and document the appropriate transfer basis and safeguards under sections 41–43 of the NDPA before transferring personal data outside Nigeria.',
    'Depending on the transfer, safeguards may include an adequate legal framework, appropriate contractual protections or another permitted basis. You may contact us for information about the relevant transfer arrangements. A foreign provider’s involvement does not remove DMC’s responsibility for protecting information it controls.'
  ]},
  { id: 'retention', title: 'How long information is kept', paragraphs: [
    'Retention depends on the type of record and the purpose for which it is held. Medical records must be retained for applicable clinical, professional and legal requirements. Appointment and payment records are retained for service administration, reconciliation, disputes, audit and applicable accounting obligations. Enquiries, feedback, technical logs and security records should be kept only as long as required for their relevant purpose, unless another lawful reason requires longer retention.',
    'Where records are no longer required and no other lawful basis exists, they should be securely deleted or anonymised. Backups may be subject to a separate controlled retention cycle. Records relevant to an investigation, dispute or legal obligation may be preserved until that requirement ends. Contact DMC for information on the retention period applicable to your records.'
    // DPO: replace/supplement this section with approved category-specific periods before release.
  ]},
  { id: 'security', title: 'Security and incident response', paragraphs: [
    'We use measures designed to protect appointment information, including encrypted web connections, server-side validation, restricted database access, authenticated staff workflows, booking access controls and payment verification checks. No digital service can guarantee absolute security. DMC is responsible for maintaining appropriate technical and organisational safeguards, reviewing access and responding to incidents.',
    'If you suspect an unauthorised disclosure, compromised meeting link or suspicious payment request, contact DMC promptly. We must assess security incidents and notify the NDPC within the applicable statutory timeframe where required, and inform affected individuals where the legal high-risk threshold is met.'
  ]},
  { id: 'children', title: 'Children and authorised representatives', paragraphs: [
    'A parent, legal guardian or otherwise authorised representative may arrange care for a child or a person who lacks legal capacity. Where consent is the lawful basis and the person cannot legally consent, appropriate consent and verification must be obtained, subject to statutory exceptions for necessary medical care and other permitted processing.',
    'We may request evidence of identity and authority before disclosing records or acting on a representative’s request. The person receiving care retains the protections applicable to their information.'
  ]},
  { id: 'rights', title: 'Your privacy rights and choices', paragraphs: [
    'Subject to applicable legal conditions, you may exercise the following rights under the NDPA. You do not need to consent to optional processing in order to obtain necessary medical care.'
  ], bullets: [
    'Request confirmation of processing and access to your personal data and related information.',
    'Ask for correction of inaccurate or incomplete information, or erasure where no lawful reason for retaining it remains.',
    'Request restriction of processing or object to processing, including direct marketing. You may withdraw consent where we rely on it.',
    'Request portability where applicable and challenge a solely automated decision that produces significant effects, including requesting human review where the law provides for it.',
    'Raise concerns directly with DMC or lodge a complaint with the Nigeria Data Protection Commission.'
  ], after: 'Some requests may be limited by medical confidentiality, legal retention obligations or the rights of other people. We may verify your identity or authority before responding. We will handle requests within applicable legal timeframes.'},
  { id: 'automation', title: 'Automated checks and human review', paragraphs: [
    'The appointment system uses automated checks for availability, reservation expiry, duplicate references, access security, human verification and notification delivery. These checks may prevent a submission, release an expired slot or flag a payment for review. They are not a clinical diagnosis or a substitute for the treating clinician’s judgement.',
    'Payment approval is subject to independent human verification. If a check incorrectly prevents you from booking or linking a genuine payment, contact DMC for assistance and human review. Do not make another payment solely because an automated check failed.'
  ]},
  { id: 'changes', title: 'Updates to this policy', paragraphs: [
    'We will review this notice when services, legal requirements or processing arrangements change. The current version will be made available on this page. Material changes will be communicated as appropriate. Changes do not replace any separate consent required for a new processing purpose.'
  ]}
];

const linkStyle = 'font-semibold text-teal-800 underline decoration-teal-500 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-700';

export default function PrivacyPolicy() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Privacy Policy | DIFF Medical Centre';
    return () => { document.title = previous; };
  }, []);
  return (
    <div id="privacy-top" className="min-h-screen bg-slate-50 text-slate-800 print:bg-white">
      <div className="print:hidden"><Navbar /></div>
      <main>
        <header className="relative overflow-hidden bg-[#092957] text-white print:bg-white print:text-slate-900">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-32 h-96 w-96 rounded-full border border-cyan-200/20 print:hidden" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-56 right-12 h-[30rem] w-[30rem] rounded-full bg-teal-500/10 print:hidden" />
          <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
            <div className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-cyan-200 print:text-slate-700"><ShieldCheck size={25} aria-hidden="true" /> DIFF Medical Centre · Patient privacy</div>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">Privacy Policy</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-blue-100 sm:text-lg print:text-slate-700">Your health information deserves care, dignity and confidentiality. Understand how we handle personal information, why we use it and how you can exercise your rights.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {effectiveDate && <p className="text-sm text-blue-100 print:text-slate-700">Effective: {effectiveDate}</p>}
              <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white print:hidden"><Printer size={17} aria-hidden="true" /> Print policy</button>
              <a href="#privacy-contact" className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#092957] hover:bg-cyan-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white print:hidden"><Mail size={17} aria-hidden="true" /> Contact us about privacy</a>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
          <div className="mb-10 grid gap-4 md:grid-cols-3 print:hidden">
            {[{Icon: LockKeyhole, title: 'Confidential by design', text: 'Health information requires particular care and controlled access.'}, {Icon: ShieldCheck, title: 'Protected appointments', text: 'Secure booking, verification and privacy-conscious virtual care.'}, {Icon: FileText, title: 'Your information, your rights', text: 'Find out how to request access, correction and other privacy rights.'}].map(({Icon,title,text}) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-6"><Icon size={24} className="mb-4 text-teal-700" aria-hidden="true" /><h2 className="font-bold text-[#092957]">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></div>
            ))}
          </div>
          <div className="grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] print:block">
            <nav aria-label="Privacy policy contents" className="rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto print:hidden">
              <h2 className="mb-4 text-sm font-bold uppercase tracking-widest text-[#092957]">Contents</h2>
              <ol className="space-y-1 text-sm leading-5">
                {sections.map((section,i) => <li key={section.id}><a className="block rounded-lg px-2 py-2 text-slate-700 hover:bg-teal-50 hover:text-teal-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700" href={`#${section.id}`}>{String(i+1).padStart(2,'0')}. {section.title}</a></li>)}
                <li><a className="block rounded-lg px-2 py-2 font-semibold text-teal-800 hover:bg-teal-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700" href="#privacy-contact">{sections.length+1}. Contact and complaints</a></li>
              </ol>
            </nav>
            <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 print:border-0 print:p-0 print:shadow-none">
              {sections.map((section,i) => <section key={section.id} id={section.id} className="scroll-mt-32 border-b border-slate-200 py-8 first:pt-0">
                <h2 className="flex items-baseline gap-3 text-xl font-bold leading-snug text-[#092957] sm:text-2xl"><span className="shrink-0 text-sm font-semibold text-teal-700">{String(i+1).padStart(2,'0')}</span>{section.title}</h2>
                {section.paragraphs.map((paragraph,j) => <p key={j} className="mt-4 text-[15px] leading-7 text-slate-700 sm:text-base">{paragraph}</p>)}
                {'bullets' in section && section.bullets && <ul className="mt-4 list-disc space-y-3 pl-6 text-[15px] leading-7 text-slate-700 marker:text-teal-700 sm:text-base">{section.bullets.map((bullet,j)=><li key={j}>{bullet}</li>)}</ul>}
                {'after' in section && section.after && <p className="mt-4 text-[15px] leading-7 text-slate-700 sm:text-base">{section.after}</p>}
              </section>)}
              <section id="privacy-contact" className="scroll-mt-32 pt-8">
                <h2 className="text-xl font-bold text-[#092957] sm:text-2xl">{sections.length+1}. Contact and complaints</h2>
                <p className="mt-4 leading-7">For a privacy request, concern or suspected data incident, contact DIFF Medical Centre and ask for your message to be directed to the person responsible for data protection. Please do not include sensitive clinical information in your initial email.</p>
                <div className="mt-5 rounded-2xl border border-teal-200 bg-teal-50 p-5 break-words print:bg-white">
                  <p className="font-bold text-[#092957]">DIFF Medical Centre</p>
                  <p className="mt-2 leading-7">No. 10, DIFF Road, Off Oladipo Diya Road, Gudu District, Abuja, Nigeria.</p>
                  <p className="mt-2">Email: <a className={linkStyle} href={`mailto:${privacyEmail}?subject=Privacy%20request`}>{privacyEmail}</a></p>
                  <p className="mt-2">Telephone: <a className={linkStyle} href="tel:+2348150871200">+234 815 087 1200</a></p>
                </div>
                <p className="mt-5 leading-7">You may also complain to the Nigeria Data Protection Commission (NDPC) through its official website: <a className={linkStyle} href="https://ndpc.gov.ng/" target="_blank" rel="noopener noreferrer">ndpc.gov.ng</a>. You are not required to waive your legal rights to use DMC’s services.</p>
                <a href="#privacy-top" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700 print:hidden"><ArrowUp size={17} aria-hidden="true" /> Back to top</a>
              </section>
            </article>
          </div>
        </div>
      </main>
      <div className="print:hidden"><Footer /></div>
    </div>
  );
}

import { CareLink, CarePage, CareSection } from "../components/CarePage";
import { ivfPath } from "../seo/pages";

export default function WhyUs() {
  return (
    <CarePage
      label="Choosing a hospital" section="Why choose DIFF Medical Centre?"
      title={<>Choosing a hospital <em>in Nigeria</em></>}
      intro="The best hospital for you depends on the care you need, who will provide it and how easily you can return for follow-up. Here are questions to ask before you choose."
      image="/optimised/photo-10.webp" imageAlt="An aerial view of DIFF Medical Centre in Gudu District, Abuja"
      firstAction="Compare your options" anchor="compare"
    >
      <CareSection kicker="Hospital comparison" title="How do I compare the best hospitals in Nigeria for my needs?" id="compare">
        <p>Start with the reason for your visit. An appointment with a particular specialist, a planned operation and a series of fertility visits each call for different questions.</p>
        <ol className="dc-steps">
          <li><h3>Who will see me?</h3><p>Ask which consultant handles your condition, what their qualifications are and when they see patients. Check who will cover follow-up if that doctor is unavailable.</p></li>
          <li><h3>Which services are available on site?</h3><p>Ask about the tests or procedures your doctor has recommended. If a referral is needed, find out who will organise it and how your records will reach the next team.</p></li>
          <li><h3>What will the visit cost?</h3><p>Request an itemised estimate for consultations, tests, procedures, medicines and follow-up. If you have health insurance, confirm coverage and any approvals with your insurer and the hospital before you travel.</p></li>
          <li><h3>What happens after I leave?</h3><p>Find out how to collect results, when to return and who to call if you need help outside clinic hours.</p></li>
        </ol>
      </CareSection>

      <CareSection kicker="Care in Gudu District" title="What can I arrange at DIFF Medical Centre?" tint>
        <p>DIFF Medical Centre is a multispecialty hospital in Abuja. Our services include outpatient care, maternity and paediatrics, laboratory testing, radiology, surgery and emergency care.</p>
        <div className="dc-links">
          <CareLink to={ivfPath}>IVF and fertility care</CareLink>
          <CareLink to="/obstetrics-gynecology">Obstetrics and gynaecology</CareLink>
          <CareLink to="/services/cardiology">Cardiology</CareLink>
          <CareLink to="/services/surgery">Surgery and procedure directory</CareLink>
          <CareLink to="/renaldialysisspa">Renal Dialysis Spa</CareLink>
          <CareLink to="/#medical-services">Browse all medical services</CareLink>
        </div>
      </CareSection>

      <CareSection kicker="Appointments and travel" title="Who will I see and when?">
        <p>The hospital is open around the clock. Specialist clinics have their own schedules. Check the consultant directory and confirm your appointment before making travel arrangements.</p>
        <p>If you are coming from outside Abuja, ask whether a virtual consultation is suitable for the first discussion and which tests or procedures require a visit.</p>
        <div className="dc-links">
          <CareLink to="/consultants">View consultant profiles and clinic hours</CareLink>
          <CareLink to="/appointment">Choose an in-person or virtual consultation</CareLink>
          <CareLink to="/about">Read the story behind DIFF</CareLink>
        </div>
      </CareSection>
    </CarePage>
  );
}

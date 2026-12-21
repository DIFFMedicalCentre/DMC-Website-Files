import { CareLink, CarePage, CareSection, Sources } from "../components/CarePage";
import { ivfPath } from "../seo/pages";

export default function AssistedConception() {
  return (
    <CarePage
      label="Assisted conception" section="A guide for patients"
      title={<>Assisted conception <em>in Nigeria</em></>}
      intro="Where do you start when pregnancy is taking longer than you expected? A fertility consultation can help you understand your options before you decide on treatment."
      image="/optimised/photo-4.webp" imageAlt="Two workstations in the IVF laboratory"
      firstAction="Compare treatments" anchor="options" ivf
    >
      <CareSection kicker="The first conversation" title="What does assisted conception mean?">
        <p>Assisted conception is a term for treatments that help people become pregnant. In vitro fertilisation (IVF) is one example. The first step is to understand what might be affecting fertility.</p>
        <p>Fertility difficulties can involve either partner, both partners or have no clear explanation. A clinician may ask about previous pregnancies, menstrual cycles, medical conditions, medicines and earlier test results. You can ask what each suggested test would change about your care.</p>
        <CareLink to="/andrology">Male fertility assessment at DIFF</CareLink>
      </CareSection>

      <CareSection id="options" kicker="Treatment options" title="What is the difference between IUI and IVF?" tint>
        <div>
          <h3>Intrauterine insemination (IUI)</h3>
          <p>Prepared sperm is placed inside the uterus around the time of ovulation. Fertilisation can then take place inside the body.</p>
        </div>
        <div>
          <h3>In vitro fertilisation (IVF)</h3>
          <p>Eggs are collected and fertilisation takes place in a laboratory. If a suitable embryo develops, the clinical team may transfer it to the uterus.</p>
        </div>
        <p>DIFF Medical Centre offers IVF in Abuja. This comparison explains the terms you may hear during a consultation. Please check with the team which treatments are available and appropriate for you.</p>
        <CareLink to={ivfPath}>IVF costs, steps and appointments at DIFF</CareLink>
      </CareSection>

      <CareSection kicker="Bring this checklist" title="Questions to ask at your first consultation">
        <ul className="dc-list">
          <li>Which previous results can we use, and what else do we need to find out?</li>
          <li>What are my options, including alternatives to IVF? What are the possible benefits and risks of each?</li>
          <li>How does my medical history affect my chances of a live birth?</li>
          <li>Can I get a written estimate in naira? What would I owe if a cycle stopped before embryo transfer?</li>
          <li>How many visits might I need, and which appointments could change at short notice?</li>
          <li>Who can I contact for support during treatment or if a cycle is unsuccessful?</li>
        </ul>
      </CareSection>
      <CareSection kicker="Planning a trip to Abuja" title="Before you book your journey" tint>
        <p>Ask the clinic for a provisional visit schedule and confirm the first appointment before paying for travel or accommodation. If you already have test results from another hospital, ask how to share them securely.</p>
        <p>For a general consultation, you can view our physical and virtual appointment options. If you need an IVF appointment, the IVF administrators handle scheduling directly.</p>
        <CareLink to="/appointment">See consultation options</CareLink>
      </CareSection>
      <Sources items={[
        ["WHO • Understanding infertility", "https://www.who.int/news-room/fact-sheets/detail/infertility"],
        ["NHS • Intrauterine insemination", "https://www.nhs.uk/tests-and-treatments/intrauterine-insemination-iui/"],
        ["HFEA • In vitro fertilisation", "https://www.hfea.gov.uk/treatments/explore-all-treatments/in-vitro-fertilisation-ivf/"],
      ]} />
    </CarePage>
  );
}

import { ShieldCheck } from 'lucide-react';

type Props = { purpose: 'appointment' | 'contact' | 'feedback' };
const messages: Record<Props['purpose'], string> = {
  appointment: 'We use your details to arrange your requested care, communicate with you and administer your appointment. Required information is needed to process your request.',
  contact: 'We use the information you provide to respond to your enquiry. Please avoid including sensitive medical details in this form.',
  feedback: 'We use your feedback to review and improve our services and respond where appropriate. Please avoid unnecessary medical details or information about other patients.'
};
export default function PrivacyNotice({purpose}: Props) {
  return <aside className="mb-6 flex items-start gap-3 rounded-xl border border-teal-200 bg-teal-50 p-4 text-left text-sm leading-6 text-slate-700" aria-label="Privacy information">
    <ShieldCheck size={20} className="mt-0.5 shrink-0 text-teal-800" aria-hidden="true" />
    <div><p className="font-bold text-[#092957]">Your privacy matters</p><p className="mt-1">{messages[purpose]} Read our <a className="font-semibold text-teal-800 underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700" href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy (opens in a new tab)</a> for more information, including your rights.</p></div>
  </aside>;
}

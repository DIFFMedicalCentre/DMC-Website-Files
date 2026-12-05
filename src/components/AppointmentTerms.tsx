import { useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaShieldAlt, FaTimes } from "react-icons/fa";
import { APPOINTMENT_TERMS, APPOINTMENT_TERMS_TITLE, APPOINTMENT_TERMS_VERSION } from "../lib/appointment-terms";

type Props = {
  accepted: boolean;
  onChange: (accepted: boolean) => void;
  disabled?: boolean;
  mode: "physical" | "virtual";
};

export default function AppointmentTerms({ accepted, onChange, disabled = false, mode }: Props) {
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const openTerms = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setOpen(true);
  };
  const closeTerms = () => dialogRef.current?.close();

  return (
    <div className="my-4">
      <div className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-6 transition-colors ${accepted ? "border-teal-200 bg-teal-50" : "border-sky-200 bg-sky-50"}`}>
        <input
          id={`${id}-accept`}
          type="checkbox"
          required
          checked={accepted}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
          aria-labelledby={`${id}-label`}
          aria-describedby={`${id}-hint`}
          className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#087a80] disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
        />
        <div className="min-w-0">
          <div id={`${id}-label`} className="font-semibold text-slate-800">
            <label htmlFor={`${id}-accept`} className="cursor-pointer">I accept the current appointment </label>
            <button ref={triggerRef} type="button" onClick={openTerms} aria-haspopup="dialog" className="font-bold text-sky-800 underline decoration-2 underline-offset-2 hover:text-teal-700 focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-700">
              Terms and Conditions
            </button>
            <label htmlFor={`${id}-accept`} className="cursor-pointer"> for this {mode === "physical" ? "physical visit" : "virtual consultation"} booking.</label>
          </div>
          <p id={`${id}-hint`} className={`mt-1 text-xs ${accepted ? "text-teal-800" : "text-slate-600"}`}>
            {accepted ? `Accepted • Version ${APPOINTMENT_TERMS_VERSION}` : "Required before submission • Read the terms before accepting."}
          </p>
        </div>
      </div>
      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-version`}
        onClose={() => { setOpen(false); triggerRef.current?.focus(); }}
        onClick={(event) => { if (event.target === event.currentTarget) closeTerms(); }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%_-_1.5rem)] max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm sm:w-[calc(100%_-_3rem)]"
      >
        <motion.div
          initial={false}
          animate={open ? { opacity: 1, y: 0, scale: 1 } : { opacity: reduce ? 1 : 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.985 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          className="p-5 sm:p-8"
        >
          <header className="flex items-start justify-between gap-3 border-b border-slate-200 pb-5">
            <div className="min-w-0">
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-700"><FaShieldAlt aria-hidden="true" /> Current terms</p>
              <h2 id={`${id}-title`} className="text-xl font-extrabold leading-tight text-[#092957] sm:text-2xl">{APPOINTMENT_TERMS_TITLE}</h2>
              <p id={`${id}-version`} className="mt-2 text-sm font-semibold text-slate-600">Version {APPOINTMENT_TERMS_VERSION}</p>
            </div>
            <button type="button" onClick={closeTerms} className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-700">
              <FaTimes aria-hidden="true" /> Close
            </button>
          </header>
          <ol className="mt-5 space-y-3">
            {APPOINTMENT_TERMS.map((term, index) => (
              <motion.li
                key={index}
                initial={false}
                animate={open ? { opacity: 1, x: 0 } : { opacity: reduce ? 1 : 0, x: reduce ? 0 : -8 }}
                transition={{ duration: reduce ? 0 : 0.24, delay: open && !reduce ? 0.06 * index : 0 }}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:gap-4 sm:p-5"
              >
                <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#092957] text-sm font-bold text-white">{index + 1}</span>
                <p className="text-sm leading-7 text-slate-700">{term}</p>
              </motion.li>
            ))}
          </ol>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
            <p className="text-xs leading-5 text-slate-600">Close this window and tick the acceptance checkbox to continue.</p>
            <button type="button" onClick={closeTerms} className="rounded-xl bg-[#092957] px-5 py-2.5 text-sm font-semibold text-white hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700">Back to booking</button>
          </div>
        </motion.div>
      </dialog>
    </div>
  );
}

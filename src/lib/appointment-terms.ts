// Keep each published version immutable; bump the version when wording changes.
export const APPOINTMENT_TERMS_VERSION = "1.0";
export const APPOINTMENT_TERMS_TITLE = "Appointment Booking Terms and Conditions";
export const APPOINTMENT_TERMS_REQUIRED = "Please accept the current Appointment Booking Terms and Conditions before submitting your appointment request.";
export const APPOINTMENT_TERMS = [
  "By proceeding with your appointment booking, you acknowledge and accept that your selected appointment date and/or time may be subject to adjustments arising from unforeseen circumstances, emergencies, changes in scheduling, or consultant availability. Should any changes become necessary, the Hospital will notify you through email, WhatsApp, or phone call.",
  "You further acknowledge that appointment schedules may occasionally change due to the Consultant’s/Doctor’s professional and clinical commitments. Any updated appointment day and/or time confirmed by the Consultant/Doctor will be communicated to you accordingly.",
  "You also confirm that the hospital number, contact information, and all personal details supplied during registration or appointment booking are accurate, complete, and truthful. Please note that providing incorrect, incomplete, or misleading information may affect the processing of your appointment and your access to care.",
  "By continuing with the booking process, you consent to receiving appointment-related communications, updates, and notifications from the Hospital through telephone calls, SMS, WhatsApp, or email.",
] as const;

export function validAppointmentTerms(value: unknown): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const terms = value as Record<string, unknown>;
  return terms.accepted === true && terms.version === APPOINTMENT_TERMS_VERSION;
}

// Call on the server only after validating the submitted version and acceptance.
export function appointmentTermsRecord() {
  return { accepted: true, version: APPOINTMENT_TERMS_VERSION, accepted_at: new Date().toISOString() };
}

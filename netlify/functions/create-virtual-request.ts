import { appointmentTermsRecord, validAppointmentTerms, APPOINTMENT_TERMS_REQUIRED } from "../../src/lib/appointment-terms";
import { virtualPreviewEnabled,virtualRuntimeMode } from '../lib/virtual-preview';
import { virtualDb } from '../lib/virtual-db';
export const config = {  rateLimit: { action: 'rate_limit', windowLimit: 5, windowSize: 60, aggregateBy: ['ip','domain'] } };
const json = (status: number, data: object) => new Response(JSON.stringify(data), { status, headers: {'Content-Type':'application/json','Cache-Control':'no-store'} });
const str = (v: unknown, max: number) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
export default async function handler(req: Request) {
 if (req.method !== 'POST') return json(405,{message:'Method not allowed'});
 if (!virtualPreviewEnabled()) return json(503,{message:'Virtual requests are not yet available.'});
 try {
  const raw = await req.text(); if (raw.length > 16000) return json(413,{message:'Request too large'});
  const b = JSON.parse(raw);
  if (!b || typeof b !== "object" || Array.isArray(b)) return json(400,{message:"Invalid request"});
  if (!validAppointmentTerms(b.termsAcceptance)) return json(400,{message:APPOINTMENT_TERMS_REQUIRED});
  const p = b.patient; const a = b.appointment;
  if (!p || !a || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(b.idempotencyKey || '') || !str(p.firstName,100) || !str(p.lastName,100) || !str(p.email,254) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email) || !str(p.phoneNumber,40) || !str(p.address,500) || !['Male','Female'].includes(p.gender) || !['Yes','No'].includes(p.previousPatient) || !/^\d{4}-\d{2}-\d{2}$/.test(p.dateOfBirth || '') || !str(a.consultantId,100) || !str(a.procedure,100) || !/^\d{4}-\d{2}-\d{2}$/.test(a.appointmentDate || '') || !/^([01]\d|2[0-3]):[0-5]\d$/.test(a.appointmentTime || '')) return json(400,{message:'Please check your request details.'});
  const preferred = `${a.appointmentDate}T${a.appointmentTime}:00+01:00`;
  if (!(Date.parse(preferred)>Date.now()) || !(Date.parse(p.dateOfBirth)<=Date.now())) return json(400,{message:'Please check the selected dates.'});
  const zone = b.timezone; if (!str(zone,100)) return json(400,{message:'Invalid time zone'}); try { new Intl.DateTimeFormat('en',{timeZone:zone}); } catch { return json(400,{message:'Invalid time zone'}); }
  const secret = process.env.TURNSTILE_SECRET_KEY; const hosts = (process.env.TURNSTILE_ALLOWED_HOSTNAMES || '').split(',').map(x=>x.trim().toLowerCase()).filter(Boolean);
  if (!secret || !hosts.length) return json(503,{message:'Security unavailable'});
  if (!str(b.turnstileToken,2048)) return json(403,{message:'Complete security verification'});
  const verify = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret,response:b.turnstileToken}),signal:AbortSignal.timeout(5000)});
  const v: unknown = await verify.json();

if (
    !verify.ok ||
    typeof v !== "object" ||
    v === null ||
    !("success" in v) ||
    v.success !== true ||
    !("action" in v) ||
    v.action !== "dmc_virtual_request" ||
    !("hostname" in v) ||
    typeof v.hostname !== "string" ||
    !hosts.includes(v.hostname.toLowerCase())
) {
    return json(403, {
        message: "Security verification failed. Please retry."
    });
}
  const db=virtualDb();
  const mode=await db.query('select dmc_virtual.manual_handover_mode() as mode');
  if(mode.rows[0].mode!==virtualRuntimeMode())return json(503,{message:'Virtual requests are not yet available.'});
  const result = await db.query('SELECT dmc_virtual.create_request($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) AS result',[b.idempotencyKey,a.consultantId,a.procedure,preferred,`${p.firstName.trim()} ${p.lastName.trim()}`,p.email.trim(),p.phoneNumber.trim(),p.previousPatient==='Yes'?'existing':'new',JSON.stringify({dateOfBirth:p.dateOfBirth,gender:p.gender,address:p.address,terms_acceptance:appointmentTermsRecord()}),zone]);
  return json(200,result.rows[0].result);
 } catch (e) { if (e instanceof SyntaxError) return json(400,{message:'Invalid request'}); if ((e as {code?:string}).code==='22023') return json(400,{message:'Selected consultant or schedule is unavailable.'}); return json(503,{message:'Unable to submit request. Please retry.'}); }
}

// Called only after Svix verification and an unmatched physical notification.
// Production-only delivery recording is independent of new appointment intake.
import { virtualDb } from './virtual-db';
export function virtualDeliveryConfigured(env: Record<string,string|undefined> = process.env): boolean {
  if (env.DMC_VIRTUAL_RUNTIME_CONTEXT !== 'production' ||
      (env.CONTEXT !== undefined && env.CONTEXT !== 'production') || env.DMC_VIRTUAL_PAYMENT_MODE !== 'live' ||
      env.DMC_VIRTUAL_AUTH_URL?.replace(/\/$/,'') !== 'https://rkjhteedzjeracuycgvt.supabase.co' ||
      !env.DMC_VIRTUAL_DATABASE_CA) return false;
  try {
    const u = new URL(env.DMC_VIRTUAL_DATABASE_URL || '');
    return ['postgres:','postgresql:'].includes(u.protocol) &&
      u.username === 'dmc_virtual_login.rkjhteedzjeracuycgvt' && !!u.password &&
      /^aws-[0-9]+-[a-z0-9-]+\.pooler\.supabase\.com$/.test(u.hostname) &&
      ['5432','6543'].includes(u.port) && u.pathname === '/postgres' && !u.search && !u.hash;
  } catch { return false; }
}
export async function recordVirtualDelivery(eventId:string, emailId:string, eventType:string, eventAt:string): Promise<boolean> {
  if (!virtualDeliveryConfigured()) return false;
  const r = await virtualDb().query('select dmc_virtual.record_virtual_email_delivery($1,$2,$3,$4,$5) as recorded', ['live',eventId,emailId,eventType,eventAt]);
  return r.rows[0]?.recorded === true;
}

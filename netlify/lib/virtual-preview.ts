import { loadZohoConfig } from './zoho-meeting';
export type VirtualMode = 'test'|'live';
const refs={test:'kcfdoehqwpejzscswoxy',live:'rkjhteedzjeracuycgvt'} as const;
const slugs=['john-idahosa','ifedi-okonkwo','dauda-deba-barau','adesuwa-evans-ogbebor'];
export function virtualRuntimeMode(env:Record<string,string|undefined>=process.env):VirtualMode|null {
 const mode=env.DMC_VIRTUAL_PAYMENT_MODE;
 if(mode!=='test'&&mode!=='live')return null;
 const ref=refs[mode];
 try {
  const db=new URL(env.DMC_VIRTUAL_DATABASE_URL||'');
  if(!['postgres:','postgresql:'].includes(db.protocol)||db.username!==`dmc_virtual_login.${ref}`||!db.password||!/^aws-[0-9]+-[a-z0-9-]+\.pooler\.supabase\.com$/.test(db.hostname)||!['5432','6543'].includes(db.port)||db.pathname!=='/postgres'||db.search||db.hash)return null;
  if(env.DMC_VIRTUAL_AUTH_URL?.replace(/\/$/,'')!==`https://${ref}.supabase.co`||!env.DMC_VIRTUAL_AUTH_KEY)return null;
  const portal=new URL(env.DMC_VIRTUAL_PORTAL_URL||'');
  if(portal.username||portal.password||portal.pathname!=='/'||portal.search||portal.hash)return null;
  if(mode==='test')return env.DMC_VIRTUAL_PREVIEW_READY==='true'&&env.DMC_VIRTUAL_LIVE_READY==='false'&&env.CONTEXT!=='production'&&portal.origin==='http://localhost:8888'?'test':null;
  const z=loadZohoConfig(env);
  if(env.CONTEXT!=='production'||env.DMC_VIRTUAL_PREVIEW_READY!=='false'||env.DMC_VIRTUAL_LIVE_READY!=='true'||env.DMC_ZOHO_PRIVACY_VERIFIED!=='true'||env.DMC_ZOHO_TEST_BOOKING_REFERENCE||portal.origin!=='https://diffmedicalcentre.com'||env.DMC_VIRTUAL_HOSPITAL_EMAIL!=='appointments@diffmedicalcentre.com'||!env.DMC_VIRTUAL_DATABASE_CA||!env.DMC_VIRTUAL_LINK_SECRET||env.DMC_VIRTUAL_LINK_SECRET.length<64||!env.RESEND_API_KEY||!env.DMC_FROM_EMAIL||!z||slugs.some(s=>!z.presenters[s])||new Set(Object.values(z.presenters)).size!==Object.keys(z.presenters).length)return null;
  if(env.DMC_FLUTTERWAVE_JOHN_URL!=='https://flutterwave.com/pay/virtualcon_drjidahosa'||env.DMC_FLUTTERWAVE_ADESUWA_URL!=='https://flutterwave.com/pay/virtualcon_dradesuwa'||env.DMC_FLUTTERWAVE_OTHERS_URL!=='https://flutterwave.com/pay/virtualcon_others')return null;
  return 'live';
 }catch{return null;}
}
// Intake can be suspended separately while existing patients and workers remain operational.
export function virtualPreviewEnabled(env:Record<string,string|undefined>=process.env):boolean {
 const mode=virtualRuntimeMode(env);
 return !!mode&&env.DMC_VIRTUAL_REQUESTS_ENABLED==='true'&&(mode==='test'||(env.DMC_VIRTUAL_PAYMENTS_ENABLED==='true'&&env.DMC_ZOHO_MEETINGS_ENABLED==='true'));
}

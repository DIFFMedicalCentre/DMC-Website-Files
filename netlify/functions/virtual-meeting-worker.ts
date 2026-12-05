import { virtualRuntimeMode } from '../lib/virtual-preview';
import { virtualDb } from '../lib/virtual-db';
import { createZohoMeeting,loadZohoConfig,type ZohoJob } from '../lib/zoho-meeting';
// One job per minute, bounded provider calls; no public scheduled endpoint.
export const config={schedule:'* * * * *'};
export default async function handler(){
 const env=process.env,mode=virtualRuntimeMode(env);
 if(!mode||env.DMC_ZOHO_MEETINGS_ENABLED!=='true')return new Response('Zoho worker disabled');
 const ref=mode==='test'?env.DMC_ZOHO_TEST_BOOKING_REFERENCE:null,hospital=env.DMC_VIRTUAL_HOSPITAL_EMAIL,c=loadZohoConfig(env);
 if((mode==='test'&&(!ref||!/^DMC-VRT-[A-F0-9]{32}$/.test(ref)))||!hospital||!c)return new Response('Zoho configuration incomplete',{status:503});
 try{
  const db=virtualDb();
  const result=await db.query('select dmc_virtual.claim_zoho_job($1,$2,$3,$4::jsonb) as result',[mode,ref,hospital,JSON.stringify(c.presenters)]);
  const job=result.rows[0].result as ZohoJob|null;
  if(!job)return new Response('No eligible queued job');
  const outcome=await createZohoMeeting(job,c);
  const finish=await db.query('select dmc_virtual.finish_zoho_job($1,$2,$3,$4,$5::jsonb,$6) as result',[mode,job.job_id,job.claim_token,outcome.outcome,JSON.stringify(outcome.data),hospital]);
  return new Response('Zoho job: '+String(finish.rows[0].result));
 }catch{return new Response('Meeting worker error. Inspect job and Zoho before retrying; never requeue an uncertain create blindly.',{status:503});}
}

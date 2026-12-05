import { virtualRuntimeMode } from '../lib/virtual-preview';
import { createHash } from 'node:crypto';
import { virtualDb } from '../lib/virtual-db';
export const config = {rateLimit:{action:'rate_limit',windowLimit:20,windowSize:60,aggregateBy:['ip','domain']}};
const reply=(status:number,data:unknown)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','Referrer-Policy':'no-referrer'}});
const uuid=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const checkoutLinks:Record<string,{env:string;url:string}>={
 '30000000':{env:'DMC_FLUTTERWAVE_JOHN_URL',url:'https://flutterwave.com/pay/virtualcon_drjidahosa'},
 '17000000':{env:'DMC_FLUTTERWAVE_ADESUWA_URL',url:'https://flutterwave.com/pay/virtualcon_dradesuwa'},
 '10000000':{env:'DMC_FLUTTERWAVE_OTHERS_URL',url:'https://flutterwave.com/pay/virtualcon_others'},
};
async function authenticate(email:unknown,password:unknown,access:unknown){
 const url=process.env.DMC_VIRTUAL_AUTH_URL?.replace(/\/$/,'');const key=process.env.DMC_VIRTUAL_AUTH_KEY;
 if(!url||!key) return null;
 if(typeof access==='string'&&access.length<=8192&&access.length>0){
  const r=await fetch(url+'/auth/v1/user',{headers:{apikey:key,Authorization:`Bearer ${access}`},signal:AbortSignal.timeout(8000)});
  if(!r.ok)return null;const user=await r.json() as {id?:string};return user.id&&uuid.test(user.id)?{actor:user.id,access}:null;
 }
 if(typeof email!=='string'||typeof password!=='string'||!email||!password||email.length>254||password.length>1024)return null;
 const r=await fetch(url+'/auth/v1/token?grant_type=password',{method:'POST',headers:{apikey:key,'Content-Type':'application/json'},body:JSON.stringify({email,password}),signal:AbortSignal.timeout(8000)});
 if(!r.ok)return null;const s=await r.json() as {user?:{id?:string};access_token?:string};return s.user?.id&&uuid.test(s.user.id)&&s.access_token?{actor:s.user.id,access:s.access_token}:null;
}
export default async function handler(req:Request){
 if(req.method!=='POST')return reply(405,{message:'Method not allowed'});
 const mode=virtualRuntimeMode();
 if(!mode)return reply(503,{message:'Portal disabled'});
 try{
  const raw=await req.text();if(raw.length>24000)return reply(413,{message:'Request too large'});
  const b=JSON.parse(raw);if(!b||typeof b!=='object'||Array.isArray(b)||typeof b.action!=='string')return reply(400,{message:'Invalid request'});
  const db=virtualDb();const check=await db.query('select dmc_virtual.zoho_deployment_mode() as mode');if(check.rows[0].mode!==mode)return reply(503,{message:'Portal disabled'});const hospital=process.env.DMC_VIRTUAL_HOSPITAL_EMAIL;
  const paymentsEnabled=process.env.DMC_VIRTUAL_PAYMENTS_ENABLED==='true'&&(mode==='test'||(mode==='live'&&process.env.DMC_VIRTUAL_LIVE_READY==='true'))&&!!hospital;
  if(b.action.startsWith('staff_')){
   if(!paymentsEnabled)return reply(503,{message:'Payment management is disabled'});
   const action=b.action.slice(6);if(!['list','approve','reject','extend','reoffer'].includes(action))return reply(400,{message:'Invalid action'});
   const auth=await authenticate(b.email,b.password,b.access);if(!auth)return reply(403,{message:'Sign in again'});
   const body=action==='list'?{reference:typeof b.reference==='string'?b.reference.slice(0,80):''}:{payment_id:b.payment_id,reason:b.reason,source:b.source,provider_id:b.provider_id,verified_reference:b.verified_reference,currency:b.currency,amount_minor:b.amount_minor,matched:b.matched===true};
   if(action!=='list'&&(typeof b.payment_id!=='string'||!uuid.test(b.payment_id)))return reply(400,{message:'Invalid payment'});
   const r=await db.query('select dmc_virtual.staff_payment_meeting_view($1,$2,$3::jsonb,$4,$5) as result',[auth.actor,action,JSON.stringify(body),hospital,mode]);
   if(!r.rows[0].result)return reply(403,{message:'Website Team access required'});
   return reply(200,{...r.rows[0].result,access:auth.access});
  }
  if(typeof b.token!=='string'||!/^[a-f0-9]{64}$/.test(b.token))return reply(400,{message:'Invalid link'});
  const hash=createHash('sha256').update(b.token).digest();
  if(['patient','reserve','submit_payment'].includes(b.action)){
   if(!paymentsEnabled){
    if(b.action!=='patient')return reply(503,{message:'Payment is not enabled'});
    const r=await db.query('select dmc_virtual.patient_review($1) as result',[hash]);return r.rows[0].result?reply(200,{...r.rows[0].result,payments_disabled:true}):reply(404,{message:'Link unavailable'});
   }
   if(mode==='live'&&Object.values(checkoutLinks).some(x=>process.env[x.env]!==x.url))return reply(503,{message:'Checkout configuration unavailable. Contact DMC.'});
   if(mode==='live'&&b.action==='reserve'&&process.env.DMC_ZOHO_MEETINGS_ENABLED!=='true')return reply(503,{message:'Reservation temporarily unavailable. If you have paid, contact DMC; do not pay again.'});
   if(b.action==='reserve'&&(typeof b.slot_id!=='string'||!uuid.test(b.slot_id)))return reply(400,{message:'Choose an available slot'});
   if(b.action==='submit_payment'&&(typeof b.reference!=='string'||b.reference.length>128))return reply(400,{message:'Invalid transaction reference'});
   if(b.action==='submit_payment'&&b.return_reservation_id!==undefined&&(typeof b.return_reservation_id!=='string'||!uuid.test(b.return_reservation_id)))return reply(400,{message:'Invalid checkout context. Open your original appointment email.'});
   const r=await db.query('select dmc_virtual.patient_payment($1,$2,$3::jsonb,$4,$5) as result',[hash,b.action,JSON.stringify({slot_id:b.slot_id,reference:b.reference,return_reservation_id:b.return_reservation_id}),hospital,mode]);
   const data=r.rows[0].result;if(!data)return reply(404,{message:'Link unavailable. Contact DMC if you have paid.'});
   if(data.submission_error==='reference_used')return reply(409,{message:'This reference has already been used. Check your receipt or contact DMC. Do not make another payment.'});
   if(mode==='live'&&data.eligible&&data.reservation?.status==='held'&&!data.payment&&data.currency==='NGN'&&process.env.DMC_ZOHO_MEETINGS_ENABLED==='true')data.checkout_url=checkoutLinks[String(data.fee_minor)]?.url;
   return reply(200,data);
  }
  if(!['review','respond'].includes(b.action))return reply(400,{message:'Invalid action'});
  const auth=await authenticate(b.email,b.password,b.access);if(!auth)return reply(403,{message:'Authentication failed; sign in again'});
  if(b.action==='review'){
   const r=await db.query('select dmc_virtual.consultant_review($1,$2) as result',[hash,auth.actor]);return r.rows[0].result?reply(200,{...r.rows[0].result,access:auth.access}):reply(404,{message:'Request unavailable'});
  }
  if(typeof b.available!=='boolean'||!Array.isArray(b.slots)||b.slots.length>336||!b.slots.every((x:unknown)=>typeof x==='string'&&/^\d{4}-\d{2}-\d{2}T\d{2}:(00|30):00\+01:00$/.test(x)&&Date.parse(x)>=Date.now()+30*60*1000))return reply(400,{message:'Offer slots at least 30 minutes in advance'});
  const r=await db.query('select dmc_virtual.consultant_respond($1,$2,$3,$4,$5) as result',[hash,auth.actor,b.available,b.available?b.start:null,b.slots]);return reply(200,r.rows[0].result);
 }catch(e){const code=(e as {code?:string}).code;const message=(e as {message?:string}).message;
  if(code==='23505')return reply(409,{message:'Conflicting reservation or transaction already used. Refresh and contact DMC if necessary.'});
  if(code==='22023')return reply(400,{message:message||'Request unavailable'});
  if(e instanceof SyntaxError||code==='22P02')return reply(400,{message:'Invalid request details'});
  return reply(503,{message:'Unable to process request. Retry or contact DMC.'});
 }
}

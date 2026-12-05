// Server-only Zoho Meeting API adapter. No patient details or clinical information sent.
export type ZohoJob={job_id:string;claim_token:string;reference:string;reservation_id:string;starts_at:string;ends_at:string;consultant_slug:string;presenter_zuid:string};
export type ZohoConfig={accounts:string;meeting:string;clientId:string;secret:string;refresh:string;org:string;presenters:Record<string,string>};
export type Result={outcome:'created'|'retry_safe'|'configuration'|'uncertain';data:Record<string,string>};
const domains=['com','eu','in','com.au','jp','ca','sa','com.cn'];
const validId=(s:unknown):s is string=>typeof s==='string'&&/^\d{1,24}$/.test(s);
export function loadZohoConfig(env:Record<string,string|undefined>):ZohoConfig|null{
 const dc=env.DMC_ZOHO_DC||'';
 if(!domains.includes(dc))return null;
 const clientId=env.DMC_ZOHO_CLIENT_ID,secret=env.DMC_ZOHO_CLIENT_SECRET,refresh=env.DMC_ZOHO_REFRESH_TOKEN,org=env.DMC_ZOHO_ORG_ID;
 if(!clientId||!secret||!refresh||!validId(org))return null;
 try{const presenters=JSON.parse(env.DMC_ZOHO_PRESENTER_MAP||'{}') as Record<string,string>;
 if(!presenters||typeof presenters!=='object'||Array.isArray(presenters)||!Object.keys(presenters).length||!Object.values(presenters).every(validId))return null;
 return {accounts:`https://accounts.zoho.${dc}`,meeting:`https://meeting.zoho.${dc}`,clientId,secret,refresh,org,presenters};}catch{return null;}
}
export function zohoStartTime(iso:string):string{
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Lagos',month:'short',day:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:true}).formatToParts(new Date(iso));
 const part=(k:string)=>parts.find(p=>p.type===k)?.value||'';
 return `${part('month')} ${part('day')}, ${part('year')} ${part('hour')}:${part('minute')} ${part('dayPeriod')}`;
}
export function isJoinUrl(raw:unknown):raw is string{
 if(typeof raw!=='string'||raw.length>2048)return false;
 try{const u=new URL(raw);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&domains.some(dc=>u.hostname===`meeting.zoho.${dc}`||u.hostname===`meet.zoho.${dc}`)&&!/(start|host)/i.test(u.pathname)&&u.pathname!=='/';}catch{return false;}
}
function idFromResponse(value:unknown):string|null{
 if(validId(value))return value;
 if(typeof value==='number'&&Number.isSafeInteger(value)&&value>0)return String(value);
 return null;
}
export async function createZohoMeeting(job:ZohoJob,c:ZohoConfig,send:typeof fetch=fetch):Promise<Result>{
 const fail=(outcome:Result['outcome']):Result=>({outcome,data:{}});
 const presenter=c.presenters[job.consultant_slug];
 if(presenter!==job.presenter_zuid)return fail('configuration');
 if(!validId(presenter)||!/^DMC-VRT-[A-F0-9]{32}$/.test(job.reference)||Date.parse(job.ends_at)-Date.parse(job.starts_at)!==1800000||Date.parse(job.starts_at)<=Date.now()+120000)return fail('configuration');
 let token:string;
 try{
  const response=await send(c.accounts+'/oauth/v2/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({grant_type:'refresh_token',client_id:c.clientId,client_secret:c.secret,refresh_token:c.refresh}),redirect:'error',signal:AbortSignal.timeout(5000)});
  if(!response.ok)return fail(response.status===429||response.status>=500?'retry_safe':'configuration');
  const data=await response.json() as {access_token?:string};if(!data.access_token)return fail('configuration');token=data.access_token;
 }catch{return fail('retry_safe');}
 const topic='DMC virtual consultation '+job.reference;
 // Send presenter as an exact JSON integer, avoiding JS rounding of large Zoho IDs.
 const body='{"session":'+JSON.stringify({topic,agenda:'Scheduled private appointment',startTime:zohoStartTime(job.starts_at),duration:1800000,timezone:'Africa/Lagos'}).replace(/}$/,`,"presenter":${presenter}}`)+'}';
 try{
  const response=await send(c.meeting+'/api/v2/'+c.org+'/sessions.json',{method:'POST',headers:{Authorization:`Zoho-oauthtoken ${token}`,'X-ZSOURCE':'DIFF Medical Centre','Content-Type':'application/json;charset=UTF-8'},body,redirect:'error',signal:AbortSignal.timeout(10000)});
  // Even an ambiguous error can follow a successful provider write. Reconcile; never blindly recreate.
  if(!response.ok)return fail('uncertain');
  const data=await response.json() as {session?:{meetingKey?:unknown;topic?:unknown;presenter?:unknown;joinLink?:unknown;pwd?:unknown;duration?:unknown;timezone?:unknown;startTime?:unknown}};
  const s=data.session;const id=idFromResponse(s?.meetingKey);
  if(!s||!id||s.topic!==topic||idFromResponse(s.presenter)!==presenter||!isJoinUrl(s.joinLink)||Number(s.duration)!==1800000||s.timezone!=='Africa/Lagos'||typeof s.startTime!=='string'||!s.startTime.startsWith(zohoStartTime(job.starts_at)))return fail('uncertain');
  const passcode=typeof s.pwd==='string'&&s.pwd.length<=100&&!s.pwd.includes('*')?s.pwd:'';
  return {outcome:'created',data:{meeting_id:id,presenter,join_url:s.joinLink,passcode,reservation_id:job.reservation_id}};
 }catch{return fail('uncertain');}
}

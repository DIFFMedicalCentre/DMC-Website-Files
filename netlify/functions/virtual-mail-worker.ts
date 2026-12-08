import { virtualRuntimeMode } from '../lib/virtual-preview';
import { createHash, createHmac } from 'node:crypto';
import { virtualDb } from '../lib/virtual-db';
export const config={schedule:'* * * * *'};
const templates:Record<string,{subject:string;text:string;audience:'consultant'|'patient'|'staff'|'none'}>={
 manual_handover_consultant:{subject:'Payment verified — schedule virtual consultation in Zoho',text:'Payment has been independently verified. Create the meeting in your authorised Zoho Meeting account for the time below, invite the patient directly and configure reminders. Verify the current booking before scheduling. Do not forward this email or share host access. If unable to host, contact the Website Team promptly.',audience:'none'},
 zoho_meeting_patient:{subject:'Virtual consultation confirmed',text:'Your payment has been verified and your virtual consultation is confirmed. Open your private patient portal to view the meeting details.',audience:'patient'},
 zoho_meeting_consultant:{subject:'Virtual consultation confirmed — presenter',text:'Your virtual consultation has been scheduled. Sign in to the authorised Zoho Meeting presenter account, locate the scheduled meeting by booking reference, and start it at the scheduled time. Never share a host link with a patient.',audience:'none'},
 zoho_meeting_staff:{subject:'Virtual consultation confirmed — Zoho meeting created',text:'Meeting creation succeeded for the confirmed booking. The patient and presenter notifications have been queued.',audience:'staff'},
 zoho_meeting_attention:{subject:'Action required — Zoho meeting creation needs review',text:'The meeting job requires investigation. Check the job status and search the Zoho account using the booking reference before any retry. Do not create another meeting until the previous attempt has been reconciled.',audience:'staff'},
 consultant_request:{subject:'Consultant availability requested',text:'A virtual consultation request requires your response. Sign in to review and provide availability.',audience:'consultant'},
 reminder_12h:{subject:'Reminder — consultant availability requested',text:'Please respond to the outstanding consultation request.',audience:'consultant'},
 reminder_24h:{subject:'Second reminder — consultant availability requested',text:'Please respond to the outstanding consultation request.',audience:'consultant'},
 consultant_reoffer:{subject:'Replacement consultation availability requested',text:'A paid consultation requires replacement availability. Please sign in and provide suitable times.',audience:'consultant'},
 escalation_48h:{subject:'Consultant response overdue',text:'A consultation request requires staff follow-up.',audience:'staff'},
 expiration_72h:{subject:'Virtual request expired',text:'Your virtual request has expired before consultant availability was received. Please contact DIFF Medical Centre.',audience:'none'},
 patient_continue:{subject:'Consultant availability received',text:'Your consultant has provided availability. Review the offered times and select a suitable slot.',audience:'patient'},
 patient_unavailable:{subject:'Consultant unavailable',text:'Your consultant is unavailable. Please contact DIFF Medical Centre.',audience:'none'},
 payment_conflict:{subject:'Action required — conflicting payment reference',text:'A payment reference overlaps with another booking. Review the secure management portal and independently establish ownership before taking action. A conflict alone is not proof of fraud.',audience:'staff'},
 payment_required:{subject:'Virtual consultation — payment verification required',text:'A patient submitted a payment reference. Independently verify the transaction before approving it. This message is not proof of payment.',audience:'staff'},
 payment_urgent:{subject:'Urgent — short-notice virtual payment verification',text:'A payment claim has a shortened verification deadline because the consultation is approaching. Check the secure management portal immediately. If the hold has expired, reconcile the payment and arrange a replacement slot.',audience:'staff'},
 payment_acknowledged:{subject:'Payment reference received',text:'We received your reference. The Website Team must verify the payment. Please do not make another payment. Open your secure portal to review your reservation status.',audience:'patient'},
 payment_reminder:{subject:'Reminder — pending virtual payment verification',text:'A payment claim requires your review. Use the secure management portal and an independent Flutterwave record.',audience:'staff'},
 payment_overdue:{subject:'Urgent — virtual payment verification overdue',text:'The applicable verification target has passed (short-notice bookings may have an earlier deadline). Review the payment claim promptly.',audience:'staff'},
 payment_escalation:{subject:'Escalation — unresolved virtual payment',text:'A payment claim remains unresolved after 12 elapsed hours. Please review and escalate as necessary.',audience:'staff'},
 payment_release_warning:{subject:'Warning — consultation hold nearing expiry',text:'The provisional hold is due to expire within approximately one hour. Review the claim or record an authorised extension if eligible.',audience:'staff'},
 payment_released:{subject:'Reservation released — payment reconciliation required',text:'The verification hold expired, either at the maximum duration or before the consultation cutoff. Your payment claim is retained. Do not pay again. The team will review the claim and arrange a replacement slot or appropriate reconciliation.',audience:'patient'},
 payment_reconcile:{subject:'Action required — payment reconciliation',text:'The original reservation has been released. Resolve the payment claim and arrange a replacement slot or refer an eligible refund to Finance.',audience:'staff'},
 payment_extended:{subject:'Payment verification hold extended',text:'An authorised staff member extended your provisional reservation. Review the new deadline in your secure portal.',audience:'patient'},
 payment_verified_patient:{subject:'Payment verified — meeting preparation pending',text:'Your payment has been verified and your consultation slot secured. Your consultant will schedule the meeting and send the invitation directly from Zoho Meeting. Contact DMC if the invitation has not arrived. Do not pay again.',audience:'patient'},
 payment_verified_rebook:{subject:'Payment verified — select a replacement time',text:'Your payment is verified. Select an eligible replacement time in your portal without paying again. If no times remain, contact the Website Team.',audience:'patient'},
 payment_reoffer_unavailable:{subject:'Replacement availability update',text:'Your consultant could not provide new availability. Your verified payment remains recorded. Do not pay again. Please contact DIFF Medical Centre for reconciliation.',audience:'patient'},
 payment_meeting_pending:{subject:'Payment verified — meeting preparation required',text:'A verified payment has secured a slot. Monitor the consultant handover delivery and confirm the invitation with the consultant if needed. Email acceptance is not proof of meeting creation.',audience:'staff'},
 payment_review_failed:{subject:'Payment claim review update',text:'The submitted claim could not be approved based on independent review. If you believe you have paid, contact DMC or submit a corrected reference through the portal. Do not pay again until the matter is resolved.',audience:'patient'},
};
const htmlEntities:Record<string,string>={'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const escapeHtml=(v:string)=>v.replace(/[&<>"']/g,c=>htmlEntities[c]||c);
export default async function handler(){
 const mode=virtualRuntimeMode();
 if(!mode) return new Response('Disabled');
 const secret=process.env.DMC_VIRTUAL_LINK_SECRET,base=process.env.DMC_VIRTUAL_PORTAL_URL,key=process.env.RESEND_API_KEY,from=process.env.DMC_FROM_EMAIL,hospital=process.env.DMC_VIRTUAL_HOSPITAL_EMAIL;
 const payments=process.env.DMC_VIRTUAL_PAYMENTS_ENABLED==='true'&&(process.env.DMC_VIRTUAL_PAYMENT_MODE==='test'||(process.env.DMC_VIRTUAL_PAYMENT_MODE==='live'&&process.env.DMC_VIRTUAL_LIVE_READY==='true'));
 const db=virtualDb();
 const deployment=await db.query('select dmc_virtual.manual_handover_mode() as mode');if(deployment.rows[0].mode!==mode)return new Response('Database mode mismatch',{status:503});
 // Keep expiry/reconciliation independent of email provider availability.
 if(payments&&hospital){try{await db.query('select dmc_virtual.payment_maintenance($1)',[hospital]);}catch{return new Response('Payment maintenance failed',{status:503});}}
 // Preserve scheduled payment maintenance even while outbound email is paused.
 if(process.env.DMC_VIRTUAL_MAIL_ENABLED!=='true')return new Response('Virtual mail disabled');
 if(mode==='test'&&!process.env.DMC_VIRTUAL_TEST_MAIL_SINK)return new Response('Test mail sink not configured',{status:503});
 if(!secret||secret.length<64||!base||!key||!from||!hospital)return new Response('Configuration incomplete',{status:503});
 for(let i=0;i<1;i++){
  const r=await db.query('select dmc_virtual.claim_virtual_mail($1) as result',[hospital]);const n=r.rows[0].result;if(!n)break;
  let provider:string|null=null;let retry=true;
  try{
   const template=templates[n.notification_type];
   if(!template){retry=false;}else{
    const token=createHmac('sha256',secret).update(n.id).digest('hex');const hash=createHash('sha256').update(token).digest();
    const p=await db.query('select dmc_virtual.prepare_virtual_link($1,$2,$3) as result',[n.id,n.claim_token,hash]);
    if(!p.rows[0].result){retry=false;}else{
     let ref='';if(payments){const context=await db.query('select dmc_virtual.virtual_mail_reference($1,$2) as result',[n.id,n.claim_token]);ref=context.rows[0].result||'';}
     const link=new URL('/virtual-portal',base);
     const includeLink=template.audience!=='none';
     link.hash=template.audience==='staff'?'management'+(ref?':'+ref:''):template.audience+':'+token;
     const test=mode==='test';
     let timeText='';if(['zoho_meeting_patient','zoho_meeting_consultant','zoho_meeting_staff'].includes(n.notification_type)){const q=await db.query('select dmc_virtual.zoho_mail_time_mode($1,$2,$3) as result',[n.id,n.claim_token,mode]);if(!q.rows[0].result)throw new Error('meeting_context_unavailable');timeText='Consultation: '+new Date(q.rows[0].result).toLocaleString('en-GB',{timeZone:'Africa/Lagos',dateStyle:'medium',timeStyle:'short'})+' WAT';}
     if(n.notification_type==='manual_handover_consultant'){
      const q=await db.query('select dmc_virtual.manual_handover_mail_context($1,$2,$3) as result',[n.id,n.claim_token,mode]);
      const h=q.rows[0].result;
      if(!h){await db.query('select dmc_virtual.finish_virtual_mail($1,$2,$3,$4)',[n.id,n.claim_token,null,false]);continue;}
      ref=h.reference;
      timeText=['Consultant: '+h.consultant,'Patient: '+h.patient,'Patient invitation email: '+h.patient_email,'Consultation: '+new Date(h.starts_at).toLocaleString('en-GB',{timeZone:'Africa/Lagos',dateStyle:'medium',timeStyle:'short'})+' WAT','Duration: 30 minutes','Verified fee: '+new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN'}).format(h.amount_minor/100)].join('\n');
     }
     const subject=(test?'[TEST] ':'')+'DIFF Medical Centre | '+template.subject;
     const text=(test?'TEST — no real payment.\n\n':'')+template.text+(timeText?'\n\n'+timeText:'')+(ref?'\n\nBooking reference: '+ref:'')+(includeLink?'\n\n'+link.toString():'')+'\n\nDIFF Medical Centre';
     // No health details or submitted transaction references are included in staff email.
     const html=`<div style="font-family:Arial,sans-serif;max-width:640px;margin:auto;color:#20364a;background:#fff"><div style="background:#07365a;padding:24px;color:#fff;border-radius:12px 12px 0 0"><p style="font-size:12px;letter-spacing:2px">DIFF MEDICAL CENTRE</p><h2 style="margin:8px 0">${escapeHtml(template.subject)}</h2></div><div style="border:1px solid #dbe5ec;padding:24px"><p style="line-height:1.6">${escapeHtml(template.text)}</p>${timeText?`<p style="white-space:pre-line">${escapeHtml(timeText)}</p>`:''}${test?'<p><strong>TEST — no real payment.</strong></p>':''}${ref?`<p style="font-size:13px;word-break:break-all">Booking reference: ${escapeHtml(ref)}</p>`:''}${includeLink?`<p style="margin:28px 0"><a href="${escapeHtml(link.toString())}" style="display:inline-block;background:#087a80;color:white;border-radius:8px;padding:14px 20px;text-decoration:none;font-weight:bold">Open secure portal</a></p>`:''}<p style="font-size:12px;color:#64748b">For your privacy, do not forward appointment emails or private appointment links.</p></div></div>`;
     const recipient=test?process.env.DMC_VIRTUAL_TEST_MAIL_SINK:n.recipient_email;
     if(!recipient||!/^([^\s@]+)@([^\s@]+\.[^\s@]+)$/.test(recipient))throw new Error('mail_recipient_unavailable');
     const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json','Idempotency-Key':`dmc-virtual-${n.id}`},body:JSON.stringify({from,to:[recipient],subject,text,html}),signal:AbortSignal.timeout(8000)});
     if(response.ok){const data=await response.json() as {id?:string};provider=data.id||null;}else retry=response.status===429||response.status>=500;
    }
   }
  }catch{/* retry; never log patient information or private links */}
  await db.query('select dmc_virtual.finish_virtual_mail($1,$2,$3,$4)',[n.id,n.claim_token,provider,retry]);
 }
 return new Response('Processed');
}

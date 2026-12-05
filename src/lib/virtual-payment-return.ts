// Static Flutterwave checkout is not a signed callback. This is tab-local continuity only.
export const checkoutStorageKey='dmc.virtual.checkout.v1';
const tokenPattern=/^[a-f0-9]{64}$/;
const bookingPattern=/^DMC-VRT-[A-F0-9]{32}$/;
const uuidPattern=/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
const referencePattern=/^[A-Za-z0-9][A-Za-z0-9._:/-]{2,127}$/;
export type CheckoutContext={token:string;booking:string;reservation:string;created:number};
export function readCheckoutContext(raw:string|null,now=Date.now()):CheckoutContext|null{
 try{const v=JSON.parse(raw||'null');if(!v||typeof v.token!=='string'||!tokenPattern.test(v.token)||typeof v.booking!=='string'||!bookingPattern.test(v.booking)||typeof v.reservation!=='string'||!uuidPattern.test(v.reservation)||typeof v.created!=='number'||!Number.isFinite(v.created)||v.created>now||now-v.created>24*60*60*1000)return null;return {token:v.token,booking:v.booking,reservation:v.reservation,created:v.created};}catch{return null;}
}
export function parsePaymentReturn(search:string):{reference:string;transactionId:string}|null{
 const q=new URLSearchParams(search);const statuses=q.getAll('status'),refs=q.getAll('tx_ref'),ids=q.getAll('transaction_id');
 if(statuses.length!==1||statuses[0].toLowerCase()!=='successful'||refs.length!==1||!referencePattern.test(refs[0])||ids.length>1||(ids.length===1&&!/^[0-9]{1,24}$/.test(ids[0])))return null;
 return {reference:refs[0].toUpperCase(),transactionId:ids[0]||''};
}

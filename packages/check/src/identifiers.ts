import { asValue } from './structured.ts';
function segment(value:unknown,pattern:RegExp,label:string):string{
 if(typeof value!=='string'||!pattern.test(value))throw new RangeError(label);
 return value
}
/** Verifies the check digit and formats an already allocated GTIN. No assignment is made. */
export function gtin14(value:string){
 const v=asValue('gtin',segment(value,/^(?:\d{8}|\d{12,14})$/,'GTIN format'));
 if(typeof v!=='string')throw new RangeError('GTIN check digit or length');
 return v
}
/** Deliberately conservative subset of AI 21, safe as one URL path segment. */
export const serial21=(v:string)=>segment(v,/^[A-Za-z0-9][A-Za-z0-9_.-]{0,19}$/,'Expected 1–20 safe serial characters');
/** Builds the HTTPS form for a GTIN and serial, never checks resolver ownership. */
export function digitalLink(resolver:string,gtin:string,serial:string){
 const u=new URL(resolver);
 if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.port||u.pathname!=='/'||!u.hostname.includes('.')||!/^https:\/\/[a-z0-9.-]+\/?$/i.test(resolver))throw new RangeError('Use the bare HTTPS resolver origin');
 return u.origin+'/01/'+gtin14(gtin)+'/21/'+serial21(serial)
}
/** Preview only. Caller supplies an assigned issuing agency code, company identifier and unique suffix.
 * Actual syntax and allocation rules of the issuing agency take precedence. No ID or ISO certification is issued. */
export function issuerPattern(issuer:string,company:string,suffix:string){
 const parts=[segment(issuer,/^[A-Z0-9]{1,6}$/,'Assigned IAC required'),segment(company,/^[A-Z0-9]{1,16}$/,'Assigned CIN required'),segment(suffix,/^[A-Z0-9]{1,24}$/,'Unique suffix required')];
 const candidate=parts.join('');if(candidate.length>35)throw new RangeError('Use a shorter identifier or issuer-specific scheme');
 return {issuer,company,suffix,candidate,assigned:false as const,verified:false as const};
}

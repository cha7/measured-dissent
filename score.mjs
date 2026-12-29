// Synthetic, adjudicated labels only. No model calls or external inputs.
import assert from 'node:assert/strict';

const cases = [
  {truth:'retry-order', lead:['clear','advisory','clear'], audit:['clear','material','clear'],
   leadCauses:['retry-order'], auditCauses:['retry-order']},
  {truth:null, lead:['clear','clear','clear'], audit:['advisory','clear','clear'],
   leadCauses:[], auditCauses:['unsupported-stock-claim']}
];
const serious = rating => ['material','blocking'].includes(rating);
const faulty = cases.filter(c=>c.truth);
const clean = cases.filter(c=>!c.truth);
const hit = (c,role)=>c[role+'Causes'].includes(c.truth);
const fraction = (n,d)=>d ? n+'/'+d : 'not measured';
for (const role of ['lead','audit']) {
  console.log(role, {
    plantedCauseDetected:fraction(faulty.filter(c=>hit(c,role)).length,faulty.length),
    cleanCaseFalseAlarm:fraction(clean.filter(c=>c[role+'Causes'].length).length,clean.length)
  });
}
const ratings=cases.flatMap(c=>c.lead.map((r,i)=>[r,c.audit[i]]));
const result={
  criteria:ratings.length,
  concerns:ratings.filter(pair=>pair.some(r=>r!=='clear')).length,
  disagreements:ratings.filter(([r,a])=>r!==a).length,
  newlySeriousRatings:ratings.filter(([r,a])=>!serious(r)&&serious(a)).length,
  auditOnlyDiscoveries:faulty.filter(c=>!hit(c,'lead')&&hit(c,'audit')).length,
  leadOnlyDiscoveries:faulty.filter(c=>hit(c,'lead')&&!hit(c,'audit')).length,
  sharedDetections:faulty.filter(c=>hit(c,'lead')&&hit(c,'audit')).length
};
assert.deepEqual(result,{criteria:6,concerns:2,disagreements:2,newlySeriousRatings:1,
  auditOnlyDiscoveries:0,leadOnlyDiscoveries:0,sharedDetections:1});
console.log('Synthetic example only',result);

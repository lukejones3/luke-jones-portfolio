// Standalone synthetic work samples. These illustrate design decisions; they are not production extracts.
// No network, credentials, third-party packages or real data.
export const samples = [
  {id:"lander",name:"Lander — publication guard",source:"Lander",problem:"A failed ingestion run should not erase legitimate jobs from the public dataset.",run:function lander() {
  function publish(previous, incoming, complete) {
    if (!complete) return {published:false, jobs:previous.slice()};
    const byId=new Map();
    for (const job of incoming) {
      if (!job.id || !job.verified) continue;
      byId.set(job.id, {id:job.id,title:job.title,verified:true});
    }
    return {published:true,jobs:[...byId.values()].sort((a,b)=>a.id.localeCompare(b.id))};
  }
  const previous=[{id:"J1",title:"Data analyst",verified:true}];
  const failed=publish(previous,[],false);
  const clean=publish(previous,[{id:"J2",title:"Data engineer",verified:true},{id:"J2",title:"Data engineer",verified:true},{id:"J3",title:"Unknown",verified:false}],true);
  return {input:{previous,failedCrawl:[],cleanCrawl:"duplicate and unverified rows"},output:{failed,clean},checks:{"Failed crawl leaves snapshot intact":!failed.published&&failed.jobs[0].id==="J1","Clean crawl deduplicates and excludes unverified rows":clean.published&&clean.jobs.length===1&&clean.jobs[0].id==="J2"}};
}},
  {id:"wyloc",name:"Wyloc — local masking",source:"Wyloc",problem:"A request can be useful without exposing the real identifiers it contains.",run:function wyloc() {
  const mapping={"customer_42":"TOKEN_01","synthetic-key-123":"TOKEN_02"};
  function mask(value) {
    let result=value;
    for(const [original,token] of Object.entries(mapping)) result=result.split(original).join(token);
    return result;
  }
  function restore(value, approved) {
    let result=value;
    for(const [original,token] of Object.entries(mapping)) if(approved.includes(token)) result=result.split(token).join(original);
    return result;
  }
  const request="Investigate customer_42 using synthetic-key-123";
  const outbound=mask(request);
  const providerReply="The issue is associated with TOKEN_01. TOKEN_02";
  const restored=restore(providerReply,["TOKEN_01"]);
  return {input:{request,approvedRestoration:["TOKEN_01"]},output:{outbound,providerReply,restored},checks:{"Original identifiers absent from outbound":!outbound.includes("customer_42")&&!outbound.includes("synthetic-key-123"),"Only approved token restored":restored.includes("customer_42")&&!restored.includes("synthetic-key-123")}};
}},
  {id:"wyloc-demo",name:"Wyloc demo — reject before dispatch",source:"Wyloc demo",problem:"An unsupported request shape must not silently pass through a policy boundary.",run:function wylocDemo() {
  let calls=0;
  function route(request) {
    if(!request||typeof request!=="object"||Object.keys(request).some(k=>!["text","model"].includes(k))||typeof request.text!=="string"||typeof request.model!=="string") return {accepted:false,reason:"unsupported request shape"};
    calls++;
    return {accepted:true,forwardedTo:"local mock"};
  }
  const allowed=route({model:"fixture",text:"fictional request"});
  const rejected=route({model:"fixture",text:"fictional request",opaque:"unknown"});
  return {input:{allowedFields:["text","model"],extraField:"opaque"},output:{allowed,rejected,mockCalls:calls},checks:{"Supported fixture reaches mock":allowed.accepted,"Unknown field denied before dispatch":!rejected.accepted&&calls===1}};
}},
  {id:"wyloc-site",name:"Wyloc website — show the boundary",source:"Wyloc website",problem:"A product page should distinguish what a demonstration proves from what it does not.",run:function wylocSite() {
  const capabilities=[{name:"Local text masking",evidence:"fixture passed",boundary:"synthetic input",status:"demonstrated"},{name:"Managed OS routing",evidence:null,boundary:"real endpoint deployment",status:"not verified"},{name:"Live cloud enforcement",evidence:null,boundary:"live provider",status:"not verified"}];
  const cards=capabilities.map(c=>({heading:c.name,detail:c.boundary,label:c.evidence?`${c.status}: ${c.evidence}`:c.status}));
  return {input:{capabilities},output:{cards},checks:{"Missing proof is not a success state":cards.filter(c=>c.label==="not verified").length===2}};
}},
  {id:"human-repo",name:"Human Repo — source-backed retrieval",source:"Human Repo",problem:"A search result should retain the original source, respect scope and avoid future evidence.",run:function humanRepo() {
  const events=[{id:"E1",scope:"project",at:"2026-01-01T12:00:00Z",kind:"original",text:"Added the retry guard"},{id:"E2",scope:"project",at:"2026-01-02T12:00:00Z",kind:"original",text:"Retry test reproduced the duplicate"},{id:"E3",scope:"project",at:"2026-01-04T12:00:00Z",kind:"summary",text:"Retry guard is obsolete"},{id:"E4",scope:"private",at:"2026-01-01T12:00:00Z",kind:"original",text:"Private fixture about retry"}];
  function search(term,scope,cutoff) {
    return events.filter(e=>e.scope===scope&&Date.parse(e.at)<=Date.parse(cutoff)&&e.kind==="original"&&e.text.toLowerCase().includes(term.toLowerCase())).sort((a,b)=>a.at.localeCompare(b.at)||a.id.localeCompare(b.id));
  }
  const query={term:"retry",scope:"project",cutoff:"2026-01-03T00:00:00Z"};
  const results=search(query.term,query.scope,query.cutoff);
  return {input:{query,events},output:{results},checks:{"Only eligible original receipts returned":results.map(x=>x.id).join(",")==="E1,E2","Unsupported question has no invented answer":search("unicorn","project",query.cutoff).length===0}};
}},
  {id:"model-7",name:"Model 7 — point-in-time features",source:"Model 7",problem:"A historical evaluation cannot use a statistic that was only corrected after the game cutoff.",run:function model7() {
  const records=[{id:"A",player:"P1",observed:"2026-01-02T10:00:00Z",ingested:"2026-01-02T11:00:00Z",minutes:24},{id:"B",player:"P1",observed:"2026-01-02T10:30:00Z",ingested:"2026-01-04T10:00:00Z",minutes:40},{id:"C",player:"P1",observed:"2026-01-05T10:00:00Z",ingested:"2026-01-05T11:00:00Z",minutes:33}];
  const cutoff="2026-01-03T00:00:00Z";
  const eligible=records.filter(r=>Date.parse(r.observed)<=Date.parse(cutoff)&&Date.parse(r.ingested)<=Date.parse(cutoff));
  const minutes=eligible.reduce((s,r)=>s+r.minutes,0)/eligible.length;
  return {input:{cutoff,records},output:{eligibleIds:eligible.map(r=>r.id),averageMinutes:minutes},checks:{"Late ingestion and future observations excluded":eligible.map(r=>r.id).join(",")==="A","Feature computed only from eligible data":minutes===24}};
}},
  {id:"metronome",name:"Metronome — evidence-gated execution",source:"Metronome",problem:"A completed agent message is not proof of a completed task; duplicate delivery must not repeat work.",run:function metronome() {
  function apply(state,event) {
    if(state.seen.includes(event.id)) return state;
    const next={...state,seen:[...state.seen,event.id]};
    if(event.type==="agent_report") return {...next,status:"awaiting_evidence"};
    if(event.type==="verified_receipt"&&event.verified===true&&event.caseId===state.caseId) return {...next,status:"closed",receipt:event.id};
    return next;
  }
  const start={caseId:"case-1",status:"open",seen:[]};
  const report={id:"e1",type:"agent_report",text:"Done"};
  const wrong={id:"e2",type:"verified_receipt",caseId:"another-case",verified:true};
  const good={id:"e3",type:"verified_receipt",caseId:"case-1",verified:true};
  const pending=apply(start,report),stillPending=apply(pending,wrong),closed=apply(stillPending,good),duplicate=apply(closed,good);
  return {input:{start,events:[report,wrong,good,good]},output:{pending,stillPending,closed,duplicate},checks:{"Agent assertion cannot close the case":pending.status==="awaiting_evidence","Wrong case cannot close it":stillPending.status==="awaiting_evidence","Verified outcome closes it":closed.status==="closed","Duplicate delivery is idempotent":duplicate===closed}};
}},
  {id:"plumus",name:"Plumus — inspect the actual requirements",source:"Plumus",problem:"An agent can report success while quietly leaving a requirement unfulfilled.",run:function plumus() {
  const requirements=[{id:"R1",text:"Normalize duplicate records"},{id:"R2",text:"Reject malformed input"},{id:"R3",text:"Test restart recovery"}];
  function review(requirements,receipts) {
    return requirements.map(r=>{const receipt=receipts.find(e=>e.requirement===r.id&&e.kind==="test"&&e.passed===true&&e.source);return {id:r.id,status:receipt?"verified":"open",evidence:receipt?.source??null};});
  }
  const receipts=[{requirement:"R1",kind:"test",passed:true,source:"fixture:test_dedupe"},{requirement:"R2",kind:"claim",passed:true,source:"worker message"}];
  const before=review(requirements,receipts);
  const after=review(requirements,[...receipts,{requirement:"R2",kind:"test",passed:true,source:"fixture:test_malformed"},{requirement:"R3",kind:"test",passed:true,source:"fixture:test_restart"}]);
  return {input:{requirements,workerReport:"Everything is complete",receipts},output:{before,after},checks:{"Worker claim does not substitute for test evidence":before[1].status==="open","Missing requirement remains open":before[2].status==="open","Closure requires evidence for all requirements":after.every(r=>r.status==="verified")}};
}},
  {id:"echoes",name:"Echoes — consent-aware intake",source:"Echoes of Nostalgia",problem:"Permission to submit a story is not permission to publish it.",run:function echoes() {
  function intake(form) {
    if(!form||typeof form.story!=="string"||!form.story.trim()||form.consentStore!==true)return {accepted:false};
    return {accepted:true,status:"private",story:form.story,consentPublish:form.consentPublish===true};
  }
  function publish(record,approved) {
    if(!record.accepted||record.consentPublish!==true||approved!==true)return {...record,status:record.accepted?"private":"rejected"};
    return {...record,status:"published"};
  }
  const first=intake({story:"A fictional childhood memory",consentStore:true,consentPublish:false});
  const second=intake({story:"Another fictional memory",consentStore:true,consentPublish:true});
  return {input:{fictional:true},output:{storageOnly:publish(first,true),permissionOnly:publish(second,false),approved:publish(second,true)},checks:{"Storage consent is not publication consent":publish(first,true).status==="private","Permission without review stays private":publish(second,false).status==="private","Both consent and approval required":publish(second,true).status==="published"}};
}},
  {id:"locomotive",name:"Locomotive — idempotent pack purchase",source:"Locomotive Mobile",problem:"A retried purchase must not charge twice or issue duplicate cards.",run:function locomotive() {
  function purchase(state,request) {
    if(state.orders.includes(request.id))return state;
    if(!Number.isInteger(request.price)||request.price<=0||request.price>state.coins||new Set(request.cards).size!==request.cards.length||request.cards.length!==5)return state;
    return {coins:state.coins-request.price,inventory:[...state.inventory,...request.cards],orders:[...state.orders,request.id]};
  }
  const initial={coins:10000,inventory:[],orders:[]},request={id:"order-1",price:7500,cards:["C1","C2","C3","C4","C5"]};
  const bought=purchase(initial,request),retry=purchase(bought,request);
  return {input:{initial,request},output:{bought,retry},checks:{"One debit and five distinct cards":bought.coins===2500&&bought.inventory.length===5,"Retry does not charge again":retry===bought,"Insufficient funds leave state unchanged":purchase(bought,{...request,id:"order-2"})===bought}};
}},
  {id:"mentrocidus",name:"Mentrocidus — preregister the experiment",source:"Mentrocidus",problem:"Specify controls before a simulation runs so an interesting screenshot cannot become a discovery by itself.",run:function mentrocidus() {
  const plan={question:"Do unseeded patterns persist under a fixed toy rule set?",lawSet:"illustrative-v1",initialization:"random; no inserted organisms",seeds:[11,23,47,71],controls:["shuffled interaction rules","same energy budget"],criterion:"Prespecified causal lineage test and replication across seeds",status:"planned"};
  const preregistration=JSON.stringify(plan);
  return {input:{plan},output:{preregistration,results:null},checks:{"Plan includes controls and multiple seeds":plan.controls.length>=2&&plan.seeds.length>=4,"No result claimed for unrun experiment":plan.status==="planned"}};
}}
];

export function verifySamples() {
  const results = samples.map(sample => ({id:sample.id, ...sample.run()}));
  for(const result of results) for(const [name,pass] of Object.entries(result.checks)) if(!pass) throw new Error(`${result.id}: ${name}`);
  return results;
}

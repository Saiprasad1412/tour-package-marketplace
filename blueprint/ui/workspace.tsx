import Link from "next/link";
import { ArrowUpRight, Compass, Building2, ShieldCheck, UserRound, MapPinned, CalendarDays, CircleHelp } from "lucide-react";
import { resolve,routeBridges,sections,slug,type Section } from "../features/registry";
const icon={Public:Compass,Traveler:UserRound,Partners:Building2,Internal:ShieldCheck};
const kinds=["Public","Traveler","Partners","Internal"] as const;
const observations:Record<string,string[]>={
 "Inventory management":["Capacity available","Soft hold expiry","Overbooking prevention"],
 "Availability calendar":["Departure or service date","Capacity on that date","Blackout dates"],
 "Fraud Monitoring":["Review queue","Evidence and reason code","Reviewer decision"],
 "Emergency Assistance":["Trip reference","Urgency and escalation","Support handoff"],
 "Travel Documents":["Document category","Consent and retention","Verification status"],
 "No-Cost EMI":["Lender and eligibility","Upfront fees and interest subsidy","Total payable and disclosures"],
 "EMI Options":["Provider eligibility","Effective cost and fees","Repayment disclosures"],
 "Payment":["Amount and quote version","Provider handoff","Reconciliation status"],
 "Refund Management":["Original payment","Refund timeline","Decision reason"],
 "Booking Management":["Confirmed inventory","Traveler reference","Change or cancellation"],
 "Privacy Settings":["Consent preferences","Export request","Deletion request"],
 "AI Trip Planner":["Travel preferences","Suggested itinerary","Source and freshness"]
};
const partnerExample=(title:string)=>title.toLowerCase().includes("hotel")?["Munnar demo retreat","Room nights","12 room nights"]:title.toLowerCase().includes("restaurant")?["Kochi demo kitchen","Dining seats","24 covers"]:title.toLowerCase().includes("guide")?["Munnar heritage walk","Guide slots","4 slots"]:title.toLowerCase().includes("transport")?["Kochi airport pickup","Vehicles","3 vehicles"]:title.toLowerCase().includes("adventure")?["Demo kayaking tour","Activity capacity","8 spots"]:title.toLowerCase().includes("experience")?["Demo spice-garden visit","Session capacity","10 spots"]:["Kerala family itinerary","Group departure","10 seats"];
const places=[["Goa","Coast"],["Kerala","Backwaters"],["Manali","Mountains"],["Kashmir","Valley"],["Vizag & Araku","Hills and coast"],["Mysore & Coorg","Heritage and hills"],["Rajasthan","Heritage"],["Andaman Islands","Islands"],["Ladakh","Highlands"],["Tirupati","Devotional"]];
const publicRelated=(t:string)=>t.includes("Trips")||t.includes("Destinations")||t==="Explore";
function Frame({children}:{children:React.ReactNode}){return <><a className="skip" href="#content">Skip to content</a><header><div className="head"><Link href="/" className="brand"><span>T</span> Tour Plan</Link><nav aria-label="Main navigation"><Link href="/packages/">Packages</Link><Link href="/workspace-directory/">Workspace directory</Link><Link href="/map/">Pilot sitemap</Link></nav><span className="pilot">PHASE ONE · DEMO</span></div></header>{children}</>}
function WorkspaceCard({s}:{s:Section}){const Icon=icon[s.kind];return <Link className="workspace-card" href={"/"+s.root+"/"}><Icon size={21} aria-hidden="true"/><strong>{s.title}</strong><span>{s.items.length} screen previews</span></Link>}
export function WorkspaceDirectory(){return <Frame><main id="content" className="directory"><div className="crumb">Tour Plan / Project structure</div><h1>One marketplace, distinct workspaces.</h1><p className="lede">Choose an area to review its screens. All accounts, records and operational actions shown here are fictional.</p>{kinds.map(k=><section key={k}><h2>{k==="Internal"?"Internal teams":k}</h2><div className="role-grid">{sections.filter(s=>s.kind===k).map(s=><WorkspaceCard key={s.root} s={s}/>)}</div></section>)}</main></Frame>}
export function FoundationScreen({path}:{path:string}){
 const page=resolve(path);if(!page)return null;const {s,module}=page;const title=module??s.title;const Icon=icon[s.kind];const partner=partnerExample(s.title);
 const columns=observations[title]??(s.kind==="Partners"?[partner[1],"Request status","Assigned team"]:s.kind==="Internal"?["Review reference","Priority and reason","Assigned team"]:s.kind==="Traveler"?["Trip reference","Latest update","Next step"]:["Availability source","Price disclosure","Next step"]);
 const bridge=module&&routeBridges[module];
 return <Frame><div className="shell"><aside><Link href="/workspace-directory/" className="side-label">WORKSPACE DIRECTORY</Link><div className="navgroup"><p>{s.title}</p><nav aria-label={s.title}><Link href={"/"+s.root+"/"} aria-current={!module?"page":undefined}>Workspace overview</Link>{s.items.map(i=><Link key={i} href={"/"+s.root+"/"+slug(i)+"/"} aria-current={i===module?"page":undefined}>{i}</Link>)}</nav></div></aside>
 <main id="content"><div className="crumb">{s.kind} / {s.title}{module?" / "+module:""}</div><div className="workspace-hero"><Icon size={28} aria-hidden="true"/><h1>{title}</h1><p>{s.sub}</p><span className="tag">UI preview · not connected</span></div>
 {bridge&&<Link className="button" href={bridge}>Open working demo flow <ArrowUpRight size={16} aria-hidden="true"/></Link>}
 {s.kind==="Partners"&&!module&&<div className="metrics"><section className="panel"><p>Example listing</p><strong>{partner[0]}</strong></section><section className="panel"><p>Example inventory</p><strong>{partner[2]}</strong></section><section className="panel"><p>Partner verification</p><strong>In review</strong></section></div>}
 {s.kind==="Internal"&&!module&&<div className="metrics"><section className="panel"><p>Demo work queue</p><strong>3 awaiting review</strong></section><section className="panel"><p>Access model</p><strong>Team scoped</strong></section></div>}
 {s.kind==="Traveler"&&!module&&<div className="metrics"><section className="panel"><CalendarDays aria-hidden="true"/><p>Next example trip</p><strong>Kerala · 15 Feb</strong></section><section className="panel"><CircleHelp aria-hidden="true"/><p>Support case</p><strong>Pickup question</strong></section></div>}
 {s.kind==="Public"&&(!module||publicRelated(title))&&<section className="panel"><h2>Demo destinations</h2><div className="role-grid">{places.map(([p,theme])=><div className="destination" key={p}><MapPinned size={17} aria-hidden="true"/><strong>{p}</strong><span>{theme} · no live availability</span></div>)}</div></section>}
 {module&&["Login","Register","Forgot Password"].includes(module)&&<section className="panel"><h2>Account form preview</h2><fieldset disabled><legend>Not connected</legend>{module==="Register"&&<label>Full name<input autoComplete="name"/></label>}<label>Email<input type="email" autoComplete="email"/></label>{module!=="Forgot Password"&&<label>Password<input type="password" autoComplete={module==="Register"?"new-password":"current-password"}/></label>}<button disabled>{module==="Forgot Password"?"Send reset link":module==="Register"?"Create account":"Sign in"}</button></fieldset><p>No credentials are accepted or stored.</p></section>}
 {module?<section className="panel"><h2>What this screen will show</h2><dl>{columns.map((c,i)=><div key={c}><dt>{c}</dt><dd>{i===0?(s.kind==="Partners"?partner[0]:s.kind==="Traveler"?"Demo trip TP-1024":"Example only"):i===1?"Awaiting verification":"Not connected"}</dd></div>)}</dl><p className="note">No records are written. This screen does not collect documents, send messages, reserve inventory, charge money or change permissions.</p></section>:<section className="panel"><h2>Screen previews</h2><div className="role-grid">{s.items.map(i=><Link key={i} href={"/"+s.root+"/"+slug(i)+"/"}>{i}</Link>)}</div></section>}
 <footer>Phase One · Mock data only · Role previews are not authorization</footer></main></div></Frame>
}

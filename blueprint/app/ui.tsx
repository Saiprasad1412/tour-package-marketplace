"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { groups, type Role } from "./routes";
const roleHome={Traveler:"/",Operator:"/operator/",Admin:"/admin/"};
const money=(n:number)=>"₹"+n.toLocaleString("en-IN");
const href=(p:string)=>p?"/"+p+"/":"/";
const offers=[
 {id:"kochi",title:"Kerala at Your Pace",pickup:"Kochi airport",origin:"Hyderabad travel arranged separately",price:40000,base:24000,travel:14000,extra:2000,tone:"lagoon"},
 {id:"hyderabad",title:"Kerala Getaway",pickup:"Hyderabad departure",origin:"Hyderabad return travel included",price:38000,base:38000,travel:0,extra:0,tone:"sunset"}
];
const sample:Record<string,string[][]>={
"operator":[["Quote Q-204","Today","Needs reply"],["Booking TP-1024","15 Feb","Confirmed"],["February payout","28 Feb","Scheduled"]],
"operator/onboarding":[["Business details","Operator","Submitted"],["Partner agreement","Marketplace","In review"]],
"operator/packages":[["Kerala at Your Pace","Kochi","Draft"],["Kerala Getaway","Hyderabad","Listed"]],
"operator/availability":[["15 Feb · Kerala Getaway","10 seats","Open"],["22 Feb · Kerala Getaway","8 seats","Open"]],
"operator/rates":[["Breakfast add-on","Per person / day","Draft"],["Airport transfer","Once per booking","Included"]],
"operator/quotes":[["Q-204 · 2 adults","Hyderabad → Kerala","Needs reply"]],
"operator/bookings":[["TP-1024","15 Feb","Confirmed"],["TP-1030","22 Feb","Awaiting approval"]],
"operator/partners":[["Demo hotel partner","Munnar stay","Verified"],["Demo local driver","Kochi pickup","Active"]],
"operator/reviews":[["TP-1008 · Kerala","4 / 5","Published"]],
"operator/payouts":[["Statement F-018","₹18,900","Scheduled"]],
"operator/settings":[["Reservations lead","Bookings & quotes","Active"]],
"admin":[["Operator applications","Normal","2 awaiting review"],["Booking exceptions","High","1 open"],["Refund review","Normal","1 open"]],
"admin/operators":[["Demo Kerala Tours","Business documents","In review"]],
"admin/listings":[["Kerala at Your Pace","Confirm advertised pickup","Needs review"]],
"admin/users":[["Demo staff account","Support only","Active"]],
"admin/bookings":[["TP-1030","Operator reply overdue","Open"]],
"admin/refunds":[["RF-014","₹4,000","In review"]],
"admin/support":[["SUP-218 · Pickup clarification","Normal","Assigned"]],
"admin/reviews":[["Review R-150","Reported as off-topic","In review"]],
"admin/payments":[["Settlement S-012","₹38,000","Reconciled"]],
"admin/analytics":[["Quote-to-booking conversion","22% (demo)","February"],["Booking cancellations","3 (demo)","February"]],
"admin/audit":[["Quote changed · Q-204","Operator","Logged"]],
"admin/settings":[["Cancellation rules","Kerala pilot","Draft"]],
"account":[["Kerala Getaway · TP-1024","15 Feb","Confirmed"]],
"account/saved":[["Kerala at Your Pace","2 adults","Estimate"]],
"account/cancellations":[["RF-014","20 Feb","In review"]],
"account/reviews":[["Kerala Getaway","4 / 5","Published"]],
"account/support":[["SUP-218","Pickup clarification","Assigned"]],
"account/profile":[["Preferred pickup city","Trip search defaults","Not configured"]],
"login":[["Email sign-in","Traveler account","Not connected"],["Operator invite","Partner workspace","Not connected"]]
};
const flow=[["packages","Browse"],["compare","Compare"],["customize","Customize"],["quote","Quote"],["checkout","Checkout"],["confirmation","Confirmation"]];
export function Blueprint({path,role}:{path:string;role:Role}){
const [pkg,setPkg]=useState("hyderabad"),[hotel,setHotel]=useState("standard"),[meal,setMeal]=useState("breakfast"),[origin,setOrigin]=useState("any");
useEffect(()=>{const q=new URLSearchParams(window.location.search);if(q.get("pkg")==="kochi")setPkg("kochi");if(q.get("hotel")==="premium")setHotel("premium");if(q.get("meal")==="dinner")setMeal("dinner");},[]);
const offer=offers.find(o=>o.id===(path.startsWith("packages/")?path.split("/")[1]:pkg))??offers[1];
const upgrade=hotel==="premium"?6000:0,dinner=meal==="dinner"?3600:0,total=offer.price+upgrade+dinner;
const step=(p:string,id=pkg)=>href(p)+"?"+new URLSearchParams({pkg:id,hotel,meal}).toString();
const screen=groups[role].find(s=>s.path===path);
const cards=(filter=false)=><div className="offer-grid">{offers.filter(o=>!filter||origin==="any"||o.id===origin).map(o=><article className="offer" key={o.id}><div className={"landscape "+o.tone} aria-hidden="true"><i/><i/><i/></div><div className="offer-inner"><span className="small">{o.pickup}</span><h3>{o.title}</h3><p>{o.origin}</p><p>4 nights · Breakfast · 2 adults</p><strong className="price">{money(o.price)}</strong><span className="small"> {o.id==="kochi"?"estimated for two":"demo total for two"}</span><Link href={href("packages/"+o.id)} className="button ghost">View package</Link></div></article>)}</div>;
const navGroups=Array.from(new Set(groups[role].map(s=>s.group)));
return <><a className="skip" href="#content">Skip to content</a><header><div className="head"><Link href="/" className="brand"><span aria-hidden="true">T</span> Tour Plan</Link><nav aria-label="Role previews">{(Object.keys(roleHome) as Role[]).map(r=><Link key={r} href={roleHome[r]} aria-current={r===role&&path!=="map"?"true":undefined}>{r}</Link>)}<Link href="/workspace-directory/">All workspaces</Link><Link href="/map/" aria-current={path==="map"?"page":undefined}>Site map</Link></nav><span className="pilot">PRIVATE UI PREVIEW</span></div></header>
<div className="shell"><aside><div className="side-label">{role.toUpperCase()} AREA</div><nav aria-label={role+" screens"}>{navGroups.map(g=><div className="navgroup" key={g}><p>{g}</p>{groups[role].filter(s=>s.group===g).map(s=><Link key={s.path} href={href(s.path)} aria-current={path===s.path?"page":undefined}>{s.name}</Link>)}</div>)}</nav></aside>
<main id="content"><div className="crumb">{path==="map"?"Marketplace / Site map":role+" / "+screen?.group}</div>
{path===""?<><section className="hero"><p className="eyebrow">THE FAMILY TRAVEL MARKETPLACE</p><h1>From Hyderabad to Kerala, without the guesswork.</h1><p>Two trips. Same dates. Know the pickup point, inclusions and full family price before you decide.</p><div className="actions"><Link className="button" href="/packages/">Explore packages</Link><Link className="button dark" href="/compare/">Compare trips</Link></div></section><h2>Two ways to see Kerala</h2>{cards()}<h2>Explore the other workspaces</h2><Link className="button" href="/workspace-directory/">Open the full workspace directory</Link><div className="role-grid"><Link href="/operator/">Tour operator dashboard</Link><Link href="/admin/">Admin dashboard</Link><Link href="/map/">All screens</Link></div></>:
path==="map"?<><h1>Marketplace site map</h1><p>See every screen across all three roles. Select any page to open it.</p><div className="map-grid">{(Object.keys(groups) as Role[]).map(r=><section className="panel" key={r}><h2>{r}</h2>{groups[r].map(s=><Link className="map-link" key={s.path} href={href(s.path)}>{s.name}</Link>)}</section>)}</div></>:
<><h1>{screen?.name}</h1><p className="lede">{screen?.why}</p>
{(path==="packages"||path==="compare")&&<><div className="note">Demo fixture: 15–19 February · 4 nights · 2 adults. No real offers.</div>{path==="packages"?<label className="select">Starting point <select value={origin} onChange={e=>setOrigin(e.target.value)}><option value="any">Any starting point</option><option value="kochi">Kochi pickup</option><option value="hyderabad">Hyderabad departure</option></select></label>:null}{cards(path==="packages")}{path==="packages"?<Link className="button" href="/compare/">Compare both packages</Link>:<section className="panel"><h2>What changes the price?</h2><div className="table-wrap"><table><thead><tr><th>Cost for two</th><th>Kochi pickup</th><th>Hyderabad departure</th></tr></thead><tbody><tr><th>Base package</th><td>₹24,000</td><td>₹38,000</td></tr><tr><th>Return travel</th><td>₹14,000 separately</td><td>Included</td></tr><tr><th>Selected extras</th><td>₹2,000</td><td>Included</td></tr><tr><th>Demo total</th><td>₹40,000 estimated</td><td>₹38,000</td></tr></tbody></table></div></section>}</>}
{path.startsWith("packages/")&&<section className="panel"><h2>{offer.title}</h2><dl><dt>Pickup</dt><dd>{offer.pickup}</dd><dt>Route</dt><dd>Kochi · Munnar · Alleppey · Kochi</dd><dt>Included</dt><dd>4 hotel nights, breakfast and local transfers.</dd><dt>Not included</dt><dd>Lunch and dinner; premium hotel upgrades.</dd><dt>Demo total for two</dt><dd>{money(offer.price)}{offer.id==="kochi"?" estimated":""}</dd></dl><Link className="button" href={step("customize",offer.id)}>Customize this trip</Link></section>}
{["customize","quote","checkout","confirmation"].includes(path)&&<><nav className="steps" aria-label="Booking flow">{flow.map(([p,label])=><Link href={step(p)} key={p} aria-current={p===path?"step":undefined}>{label}</Link>)}</nav><section className="panel"><h2>{offer.title}</h2>{path==="customize"&&<div className="selectors"><label>Package <select value={pkg} onChange={e=>setPkg(e.target.value)}>{offers.map(o=><option value={o.id} key={o.id}>{o.title}</option>)}</select></label><label>Hotel <select value={hotel} onChange={e=>setHotel(e.target.value)}><option value="standard">Standard</option><option value="premium">Premium (+₹6,000)</option></select></label><label>Meals <select value={meal} onChange={e=>setMeal(e.target.value)}><option value="breakfast">Breakfast</option><option value="dinner">Breakfast and dinner (+₹3,600)</option></select></label></div>}<dl><dt>Base package</dt><dd>{money(offer.base)}</dd><dt>Return travel</dt><dd>{offer.travel?money(offer.travel):"Included"}</dd><dt>Selected extras</dt><dd>{offer.extra?money(offer.extra):"Included"}</dd><dt>Hotel upgrade</dt><dd>{money(upgrade)}</dd><dt>Dinner add-on</dt><dd>{money(dinner)}</dd><dt><strong>Demo total for two</strong></dt><dd><strong>{money(total)}</strong></dd></dl><p className="note">{path==="confirmation"?"Example reference TP-1024. No reservation exists and no confirmation was sent.":offer.id==="kochi"?"Estimate only: return travel is arranged separately. Availability is fictional.":"Sample amount. Nothing is charged or reserved."}</p>{path==="confirmation"?<Link className="button" href="/account/">Show example My Trips</Link>:<Link className="button" href={step(path==="customize"?"quote":path==="quote"?"checkout":"confirmation")}>{path==="customize"?"Review quote":path==="quote"?"Continue to checkout":"Show example confirmation"}</Link>}</section></>}
{(path==="operator"||path==="admin")&&<div className="metrics">{(role==="Operator"?[["Open quote requests","2"],["Upcoming bookings","5"],["Payout scheduled","₹18,900"]]:[["Approvals pending","2"],["Open booking issues","1"],["Refunds in review","1"]]).map(([l,v])=><article className="panel" key={l}><p>{l}</p><strong>{v}</strong></article>)}</div>}
{screen?.fields&&<section className="panel"><div className="panel-top"><h2>{path==="operator"||path==="admin"?"Work queue":"Example records"}</h2><span className="tag">Sample data</span></div><div className="table-wrap"><table><thead><tr>{screen.fields.map(f=><th key={f} scope="col">{f}</th>)}</tr></thead><tbody>{sample[path]?.map(([a,b,c])=><tr key={a}><th scope="row">{a}</th><td>{b}</td><td><span className="tag">{c}</span></td></tr>)}</tbody></table></div></section>}
{(path==="operator"||path==="admin")&&<div className="role-grid">{groups[role].filter(s=>s.path!==path).map(s=><Link key={s.path} href={href(s.path)}>{s.name}</Link>)}</div>}</>}
<footer>Structure preview · Fictional data · No live login, bookings, or payments</footer></main></div></>
}

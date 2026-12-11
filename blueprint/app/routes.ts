export type Role="Traveler"|"Operator"|"Admin";
export type Screen={path:string;name:string;group:string;why:string;fields?:string[]};
export const groups:Record<Role,Screen[]>={
Traveler:[
{path:"",name:"Home",group:"Explore",why:"Find a family trip without calling multiple agencies."},
{path:"packages",name:"Find packages",group:"Explore",why:"Browse fictional Kerala trips by origin and inclusions."},
{path:"compare",name:"Compare packages",group:"Explore",why:"Compare the total for two travelers on the same dates."},
{path:"packages/kochi",name:"Kochi pickup package",group:"Explore",why:"See pickup, itinerary, hotel, meals and exclusions."},
{path:"packages/hyderabad",name:"Hyderabad departure package",group:"Explore",why:"See which travel is included in the total."},
{path:"customize",name:"Customize trip",group:"Checkout",why:"Review the choices a traveler can change before requesting a quote."},
{path:"quote",name:"Review quote",group:"Checkout",why:"See the complete bill and what still needs confirmation."},
{path:"checkout",name:"Checkout",group:"Checkout",why:"Review the quote before booking. No payment is collected."},
{path:"confirmation",name:"Booking confirmation",group:"Checkout",why:"See what a confirmation would contain after operator acceptance."},
{path:"account",name:"My trips",group:"Your account",why:"Track booking status, vouchers and changes.",fields:["Trip / Reference","Travel date","Status"]},
{path:"account/saved",name:"Saved packages",group:"Your account",why:"Return to shortlisted trips.",fields:["Package","Travelers","Quote status"]},
{path:"account/cancellations",name:"Cancel or request refund",group:"Your account",why:"Review the cancellation policy and refund progress.",fields:["Request","Requested on","Status"]},
{path:"account/reviews",name:"Reviews",group:"Your account",why:"Read example review states and see when a completed traveler can review.",fields:["Trip","Rating","Review status"]},
{path:"account/support",name:"Trip support",group:"Your account",why:"Track a support request and see who handles it.",fields:["Ticket","Topic","Status"]},
{path:"account/profile",name:"Profile",group:"Your account",why:"See where traveler preferences and contact settings will live.",fields:["Setting","Purpose","Status"]},
{path:"login",name:"Sign in / register",group:"Your account",why:"Account entry point. Authentication is not connected.",fields:["Account step","Purpose","Status"]}
],
Operator:[
{path:"operator",name:"Overview",group:"Workspace",why:"See what needs a response and how upcoming trips are doing.",fields:["Work item","Due","Status"]},
{path:"operator/onboarding",name:"Verification",group:"Workspace",why:"Track business and agreement checks before listing.",fields:["Check","Owner","Status"]},
{path:"operator/packages",name:"Packages & drafts",group:"Catalog",why:"Create and manage packages, itinerary, hotels and inclusions.",fields:["Package","Origin","Status"]},
{path:"operator/availability",name:"Availability calendar",group:"Catalog",why:"Manage departure dates, capacity and blackout dates.",fields:["Departure","Capacity","Status"]},
{path:"operator/rates",name:"Pricing & add-ons",group:"Catalog",why:"Manage rate bands, child fares and per-day or one-time extras.",fields:["Rate item","Unit","Status"]},
{path:"operator/quotes",name:"Quote requests",group:"Operations",why:"Reply to custom trips with confirmed prices and an expiry.",fields:["Request","Route","Status"]},
{path:"operator/bookings",name:"Bookings",group:"Operations",why:"Confirm or decline requests and coordinate trip changes.",fields:["Booking","Departure","Status"]},
{path:"operator/partners",name:"Hotels, guides & transfers",group:"Operations",why:"See the local suppliers responsible for each part of a trip.",fields:["Partner","Service","Status"]},
{path:"operator/reviews",name:"Traveler reviews",group:"Operations",why:"Monitor feedback and flag problems for review.",fields:["Trip","Last feedback","Status"]},
{path:"operator/payouts",name:"Payouts & statements",group:"Finance",why:"Reconcile earnings, fees and scheduled payouts.",fields:["Statement","Amount","Status"]},
{path:"operator/settings",name:"Team & settings",group:"Workspace",why:"Manage invitations, roles and business preferences.",fields:["Role","Scope","Status"]}
],
Admin:[
{path:"admin",name:"Overview",group:"Control center",why:"See priority queues for marketplace operations.",fields:["Queue","Priority","Status"]},
{path:"admin/operators",name:"Operator approvals",group:"Trust",why:"Review operator applications and verification status.",fields:["Operator","Verification","Status"]},
{path:"admin/listings",name:"Listing moderation",group:"Trust",why:"Check price clarity, exclusions and misleading listings.",fields:["Listing","Review reason","Status"]},
{path:"admin/users",name:"Users & access",group:"Trust",why:"Manage account access and staff permission boundaries.",fields:["Record","Permission","Status"]},
{path:"admin/bookings",name:"Booking operations",group:"Operations",why:"Handle failed confirmations and trip changes.",fields:["Booking","Issue","Status"]},
{path:"admin/refunds",name:"Refunds & disputes",group:"Operations",why:"Track approval, reconciliation and customer communication.",fields:["Request","Amount","Status"]},
{path:"admin/support",name:"Support queue",group:"Operations",why:"Triage customer and operator cases.",fields:["Ticket","Priority","Status"]},
{path:"admin/reviews",name:"Review moderation",group:"Trust",why:"Review reported feedback without rewriting customer opinions.",fields:["Report","Reason","Status"]},
{path:"admin/payments",name:"Payments & payouts",group:"Finance",why:"Reconcile money movement and investigate mismatches.",fields:["Reference","Amount","Status"]},
{path:"admin/analytics",name:"Marketplace analytics",group:"Control center",why:"Track quote-to-booking conversion and cancellation trends.",fields:["Metric","Sample value","Period"]},
{path:"admin/audit",name:"Audit & activity logs",group:"Control center",why:"Trace changes to price, permissions and refunds.",fields:["Event","Actor role","Result"]},
{path:"admin/settings",name:"Policies & configuration",group:"Control center",why:"See where cancellation, notification and marketplace policies live.",fields:["Policy","Scope","Status"]}
]};
export const all=Object.values(groups).flat();

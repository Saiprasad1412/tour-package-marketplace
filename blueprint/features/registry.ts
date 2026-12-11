import {scope} from "./scope";
export const slug=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export type Section={root:string;title:string;kind:"Public"|"Traveler"|"Partners"|"Internal";sub:string;items:readonly string[]};
const lanes:Record<string,string[]>={
"Operations Team":["Business Overview","Booking Management","Dispute Resolution","System Health"],
"Finance Team":["Payment Management","Refund Management","EMI Management","Commission Management","Partner Settlements"],
"Customer Support Team":["Customer Support","Booking Management","Refund Management","Dispute Resolution"],
"Partner Management Team":["Partner Management","Partner Verification","Hotel Management","Restaurant Management","Guide Management","Transportation Management"],
"Marketing Team":["Coupon Management","Loyalty Management","Marketing Campaigns","Business Analytics"],
"Content Management Team":["Destination Management","Package Management","Content Management","Review Moderation"],
"Risk and Compliance Team":["Fraud Monitoring","User Management","Role and Permission Management","Audit Logs","Feature Flags","Platform Settings"]
};
export const sections:Section[]=[
 ...scope.public.map(g=>({root:"explore/"+slug(g.name),title:g.name,kind:"Public" as const,sub:"Public storefront and trip planning",items:[...g.items,...(g.name==="Travel Services"?["Transport"]:g.name==="Planning and Booking"?["Booking","No-Cost EMI"]:[])]})),
 {root:"customer",title:"Customer workspace",kind:"Traveler",sub:"Your bookings, travel plans and support",items:[...scope.customer,"Booking History","Customer Support","Settings"]},
 ...scope.partnerRoles.map(r=>({root:"partners/"+slug(r.replace(/ partners$/i,"")),title:r,kind:"Partners" as const,sub:"Supply, traveler requests and settlement",items:scope.partnerModules})),
 ...scope.staffRoles.map(r=>({root:"staff/"+slug(r.replace(/ team$/i,"")),title:r,kind:"Internal" as const,sub:"Restricted staff workspace · synthetic preview",items:lanes[r]??scope.staffModules})),
];
export const knownPaths=sections.flatMap(s=>[s.root,...s.items.map(i=>s.root+"/"+slug(i))]);
export function resolve(path:string){
 for(const s of sections){
  if(path===s.root)return {s,module:null};
  if(path.startsWith(s.root+"/")){
   const module=s.items.find(i=>s.root+"/"+slug(i)===path);
   if(module)return {s,module};
  }
 }
 return null;
}
export const routeBridges:Record<string,string>={"Home":"/","Tour Packages":"/packages/","Package Details":"/packages/hyderabad/","Package Comparison":"/compare/","Custom Trip Builder":"/customize/","Booking Summary":"/quote/","Booking":"/quote/","Booking History":"/account/","Customize Trip":"/customize/","Checkout":"/checkout/","Booking Confirmation":"/confirmation/","My Trips":"/account/","Saved Trips":"/account/saved/","Wishlist":"/account/saved/","Refund Status":"/account/cancellations/","Reviews and Ratings":"/account/reviews/","Support Tickets":"/account/support/","Customer Support":"/account/support/","Profile":"/account/profile/"};

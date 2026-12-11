import {all,groups} from "../routes";
import {Blueprint} from "../ui";
import {notFound} from "next/navigation";
export function generateStaticParams(){return [{slug:[]},{slug:["map"]},...all.filter(s=>s.path).map(s=>({slug:s.path.split("/")}))]}
export default async function Page({params}:{params:Promise<{slug?:string[]}>}){
 const path=(await params).slug?.join("/")??"";
 if(path==="map") return <Blueprint path={path} role="Traveler"/>;
 const role=path.startsWith("operator")?"Operator":path.startsWith("admin")?"Admin":"Traveler";
 if(!groups[role].some(s=>s.path===path)) notFound();
 return <Blueprint path={path} role={role}/>;
}

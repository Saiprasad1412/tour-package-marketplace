import {all,groups} from "../routes";
import {Blueprint} from "../ui";
import {knownPaths,resolve} from "../../features/registry";
import {FoundationScreen,WorkspaceDirectory} from "../../ui/workspace";
import {notFound} from "next/navigation";
export function generateStaticParams(){return [{slug:[]},{slug:["map"]},{slug:["workspace-directory"]},...knownPaths.map(p=>({slug:p.split("/")})),...all.filter(s=>s.path).map(s=>({slug:s.path.split("/")}))]}
export default async function Page({params}:{params:Promise<{slug?:string[]}>}){
 const path=(await params).slug?.join("/")??"";
 if(path==="workspace-directory") return <WorkspaceDirectory/>;
 if(resolve(path)) return <FoundationScreen path={path}/>;
 if(path==="map") return <Blueprint path={path} role="Traveler"/>;
 const role=path.startsWith("operator")?"Operator":path.startsWith("admin")?"Admin":"Traveler";
 if(!groups[role].some(s=>s.path===path)) notFound();
 return <Blueprint path={path} role={role}/>;
}

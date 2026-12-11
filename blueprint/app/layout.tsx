import type { Metadata } from "next";
import "./tailwind.css";
import "./style.css";
export const metadata:Metadata={title:"Tour Plan | Marketplace Preview",description:"A clickable traveler, operator and admin blueprint for a family travel marketplace."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

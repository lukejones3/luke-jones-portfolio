import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
const base=process.env.NEXT_PUBLIC_SITE_URL||"https://luke-jones-portfolio.vercel.app";
export default function sitemap():MetadataRoute.Sitemap{return [{url:base,lastModified:new Date(),priority:1},{url:`${base}/resume`,lastModified:new Date(),priority:.8},{url:`${base}/contact`,lastModified:new Date(),priority:.7},...projects.map(p=>({url:`${base}/work/${p.slug}`,lastModified:new Date(),priority:.9}))]}

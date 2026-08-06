import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Check, ExternalLink } from "lucide-react";
import { ArrowLink, ProjectVisual } from "@/components/site";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams(){ return projects.map(({slug})=>({slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params; const p=getProject(slug); return p?{title:p.name,description:p.intro}:{title:"Work"};}

export default async function ProjectPage({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const project=getProject(slug); if(!project) notFound();
  return <article className="case" style={{"--accent":project.accent} as React.CSSProperties}>
    <section className="case-hero shell"><ArrowLink href="/#work" className="back-link"><ArrowLeft size={14}/> All systems</ArrowLink><div className="case-grid"><div><p className="eyebrow">{project.label} · {project.status}</p><h1>{project.name}</h1><p className="case-intro">{project.intro}</p><div className="case-links">{project.links.map(link=><ArrowLink href={link.href} external={link.href.startsWith("http")} className="case-link" key={link.href}>{link.label}<ExternalLink size={14}/></ArrowLink>)}</div></div><ProjectVisual kind={project.slug}/></div></section>
    <section className="case-metrics">{project.metrics.map(m=><div key={m.label}><b>{m.value}</b><span>{m.label}</span></div>)}</section>
    <section className="case-body shell"><aside><span>Thesis</span><p>{project.thesis}</p></aside><div className="case-content"><section><p className="section-label">01 / The problem</p><h2>The visible task was not the real system.</h2><p className="large-copy">{project.problem}</p></section><section><p className="section-label">02 / What I built</p><h2>End to end means the seams too.</h2><div className="build-list">{project.build.map((item,i)=><div key={item}><span>0{i+1}</span><p>{item}</p></div>)}</div></section><section><p className="section-label">03 / Engineering decisions</p><h2>The choices that changed the shape.</h2><div className="decision-grid">{project.decisions.map(d=><article key={d.title}><Check/><h3>{d.title}</h3><p>{d.body}</p></article>)}</div></section><section><p className="section-label">04 / Stack</p><div className="stack-list">{project.stack.map(s=><span key={s}>{s}</span>)}</div></section></div></section>
    <section className="next-case shell"><p>Next system</p>{(()=>{const i=projects.findIndex(p=>p.slug===project.slug);const n=projects[(i+1)%projects.length];return <ArrowLink href={`/work/${n.slug}`} className="next-link">{n.name}</ArrowLink>})()}</section>
  </article>;
}

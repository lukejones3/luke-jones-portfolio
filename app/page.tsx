import { ArrowDown, ArrowRight, Braces, Database, MapPin, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ArrowLink, ProjectVisual } from "@/components/site";
import { projects } from "@/lib/projects";

export default function Home() {
  return <>
    <section className="hero shell">
      <div className="hero-kicker"><span className="pulse"/> Kansas City → Seattle · open to data and applied AI roles</div>
      <h1>Data engineering.<br/><em>Applied AI.</em></h1>
      <div className="hero-bottom">
        <p>Data engineer and independent builder working across production pipelines, applied AI, retrieval, observability, and the product wrapped around them.</p>
        <div className="hero-actions"><ArrowLink href="#work" className="primary-button">See the systems <ArrowDown size={16}/></ArrowLink><ArrowLink href="/resume">Resume</ArrowLink><ArrowLink href="/samples/index.html">Runnable samples</ArrowLink></div>
      </div>
      <div className="hero-grid" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/></div>
    </section>

    <section className="proof-strip" aria-label="Current production evidence">
      <div><b>70k+</b><span>roles classified</span></div><div><b>1.17m</b><span>events normalized</span></div><div><b>12</b><span>ATS ecosystems</span></div><div><b>4</b><span>AI protocol families</span></div><div><b>12,000</b><span>taxonomy tests</span></div>
    </section>

    <section className="work shell" id="work">
      <header className="section-head"><div><span>01 / Selected work</span><h2>Systems I have built.</h2></div><p>Production projects spanning data ingestion, orchestration, retrieval, AI security, APIs, and user-facing products.</p></header>
      <div className="project-list">
        {projects.map((project, index) => <article className="project-card" key={project.slug} style={{"--accent":project.accent} as React.CSSProperties}>
          <div className="project-copy"><span className="project-number">0{index+1}</span><p className="eyebrow">{project.label}</p><h3>{project.name}</h3><p>{project.intro}</p><div className="mini-metrics">{project.metrics.slice(0,2).map(m=><span key={m.label}><b>{m.value}</b>{m.label}</span>)}</div><ArrowLink href={`/work/${project.slug}`}>Open case study</ArrowLink></div>
          <ProjectVisual kind={project.slug}/>
        </article>)}
      </div>
    </section>

    <section className="method shell">
      <header className="section-head"><div><span>02 / How I work</span><h2>Investigate, build, and verify.</h2></div><p>I trace problems across their source systems, implement the solution, and add the monitoring and tests needed to operate it.</p></header>
      <div className="method-track">
        {[{n:"01",icon:<MapPin/>,t:"Locate",p:"Find where the recorded process stops matching reality."},{n:"02",icon:<Database/>,t:"Reconstruct",p:"Trace source, state, timing and dependency until the failure has a shape."},{n:"03",icon:<Braces/>,t:"Build",p:"Replace the workaround with a system people can actually operate."},{n:"04",icon:<ShieldCheck/>,t:"Verify",p:"Add observability, regression evidence and an honest boundary around the claim."}].map(x=><div className="method-step" key={x.n}><span>{x.n}</span>{x.icon}<h3>{x.t}</h3><p>{x.p}</p></div>)}
      </div>
    </section>

    <section className="routes shell">
      <div className="route-intro"><span>03 / Areas of work</span><h2>Data engineering, applied AI, and production systems.</h2></div>
      <div className="route-list">
        <Link href="/work/lander"><span>Data engineering</span><p>Pipelines, models, orchestration, quality, APIs, observability.</p><ArrowRight/></Link>
        <Link href="/work/wyloc"><span>Applied AI</span><p>Agents, retrieval, evaluations, security boundaries, production systems.</p><ArrowRight/></Link>
        <Link href="/work/enterprise-systems"><span>System ownership</span><p>Ambiguous failures, end-to-end diagnosis, useful infrastructure.</p><ArrowRight/></Link>
      </div>
    </section>

    <section className="closing shell"><p>Currently in Kansas City.<br/><span>Relocating to Seattle.</span></p><h2>Interested in working<br/>together?</h2><ArrowLink href="/contact" className="primary-button">Contact me</ArrowLink></section>
  </>;
}

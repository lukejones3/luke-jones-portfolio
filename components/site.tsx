"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => { document.body.dataset.menu = open ? "open" : "closed"; }, [open]);
  return <header className="site-header">
    <Link href="/" className="mark" aria-label="Luke Jones home"><span>LJ</span><i /></Link>
    <nav className={open ? "open" : ""} aria-label="Primary navigation">
      <Link href="/#work" onClick={() => setOpen(false)}>Work</Link>
      <Link href="/resume" onClick={() => setOpen(false)}>Resume</Link>
      <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
      <a href="https://github.com/lukejones3" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13}/></a>
    </nav>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
  </header>;
}

export function Footer() {
  return <footer className="site-footer">
    <div><span className="footer-orbit"/> <strong>Luke Jones</strong><p>Data engineering · applied AI · system ownership</p></div>
    <div className="footer-links"><a href="mailto:jones31luke@gmail.com">Email</a><a href="https://linkedin.com/in/luke-j-78a02121b">LinkedIn</a><a href="https://github.com/lukejones3">GitHub</a></div>
    <small>Built from evidence. No template biography, fake client work, or private corpus data.</small>
  </footer>;
}

export function ArrowLink({ href, children, external = false, className = "arrow-link" }: { href: string; children: React.ReactNode; external?: boolean; className?: string }) {
  return external ? <a className={className} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={16}/></a> : <Link className={className} href={href}>{children}<ArrowUpRight size={16}/></Link>;
}

export function ProjectVisual({ kind }: { kind: string }) {
  if (kind === "lander") return <div className="project-visual lander-v" aria-hidden="true"><div className="pipe-source">10 sources</div><div className="pipe-line"><i/><i/><i/></div><div className="pipe-core"><b>59,000+</b><span>live roles</span></div><div className="pipe-output"><span>match</span><span>salary</span><span>signal</span></div></div>;
  if (kind === "wyloc") return <div className="project-visual wyloc-v" aria-hidden="true"><div className="raw"><code>db://prod</code><code>AKIA••••</code><code>customer_id</code></div><div className="gate"><i/><b>W</b><i/></div><div className="safe"><code>DB_REF_7E</code><code>KEY_12A</code><code>field_91</code></div></div>;
  if (kind === "human-repo") return <div className="project-visual repo-v" aria-hidden="true"><div className="constellation">{Array.from({length:18}).map((_,i)=><i key={i}/>)}</div><div className="repo-center"><b>1.17m</b><span>events</span></div><div className="repo-rings"><i/><i/><i/></div></div>;
  return <div className="project-visual enterprise-v" aria-hidden="true"><div className="trace"><span>exception</span><i/><i/><i/><b>root cause</b></div><div className="monitor"><span/><span/><span/><span/><span/></div></div>;
}

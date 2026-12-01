import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { services } from "@/lib/site";
export const metadata: Metadata = { title: "Services" };
export default function Services(){return <><section className="page-hero"><div className="container"><span className="eyebrow">OUR CAPABILITIES</span><h1>From bold idea<br/>to <span>brilliant reality.</span></h1><p>Strategy, design and engineering that work together to solve meaningful business challenges.</p></div></section><section className="section-pad"><div className="container service-list">{services.map((s,i)=><Reveal key={s.slug}><Link className="service-row" href={`/services/${s.slug}`}><span className="eyebrow">{s.number}</span><div><h2>{s.title}</h2><p>{s.short}</p><div className="tag-row">{s.tags.map(t=><span key={t}>{t}</span>)}</div></div><ArrowUpRight size={24}/></Link></Reveal>)}</div></section><section className="cta-section"><div className="container cta-box"><div><span className="eyebrow">NOT SURE WHERE TO START?</span><h2>Tell us what you're<br/><span>trying to achieve.</span></h2></div><Link href="/contact" className="button button-primary">Let's talk <ArrowUpRight size={17}/></Link></div></section></>}

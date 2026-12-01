import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { posts } from "@/lib/site";
export const metadata: Metadata = { title: "Insights" };
export default function Blog(){return <><section className="page-hero"><div className="container"><span className="eyebrow">THINKING OUT LOUD</span><h1>Ideas worth<br/><span>thinking about.</span></h1><p>Perspectives on technology, product thinking and building better digital experiences.</p></div></section><section className="section-pad"><div className="container blog-grid">{posts.map((p,i)=><Reveal key={p.slug}><Link href={`/blog/${p.slug}`} className="blog-card"><div className={`blog-art blog-art-${i+1}`}><span>INSIGHT / 0{i+1}</span><div className="blog-art-orb"/></div><div className="blog-meta"><span>{p.category}</span><span>{p.date}</span></div><h2>{p.title}</h2><p>{p.excerpt}</p><span className="text-link">Read article <ArrowUpRight size={16}/></span></Link></Reveal>)}</div></section></>}

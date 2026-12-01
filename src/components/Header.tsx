"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { site } from "@/lib/site";
export default function Header() {
  const [open, setOpen] = useState(false);
  return <header className="header"><div className="container nav-wrap">
    <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">C</span><span>{site.name}<small>HUB TECHNOLOGIES</small></span></Link>
    <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    <nav className={open ? "nav-links nav-open" : "nav-links"}>{site.nav.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}<Link className="nav-cta" href="/contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={16} /></Link></nav>
  </div></header>;
}

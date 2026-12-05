"use client";
import Link from "next/link";
import { ArrowUpRight, Linkedin, Github, Instagram } from "lucide-react";
import { site } from "@/lib/site";
export default function Footer() {
  return <footer className="footer"><div className="container">
    <div className="footer-top"><div><Link href="/" className="brand footer-brand">
    {/* <span className="brand-mark">C</span> */}
    <img style={{ height: "40px", width: "auto" }} src="/logotynex2.png" alt="logo" />
    <span>{site.name}<small> TECHNOLOGIES</small></span></Link><p className="footer-note">Technology with purpose.<br/>Built for what comes next.</p></div>
    <div className="footer-links"><div><b>Explore</b><Link href="/about">About us</Link><Link href="/services">Services</Link><Link href="/work">Our work</Link><Link href="/careers">Careers</Link></div><div><b>Get in touch</b><a href={`mailto:${site.email}`}>{site.email}</a><span>{site.location}</span><Link href="/contact">Start a project <ArrowUpRight size={14}/></Link></div></div></div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span><div><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div><div className="socials">
      <a href="https://linkedin.com/company/tynexwave" aria-label="LinkedIn"><Linkedin size={16}/></a>
      {/* <a href="#" aria-label="GitHub"><Github size={16}/></a> */}
      <a href="https://www.instagram.com/tynexwave/" aria-label="Instagram"><Instagram size={16}/></a></div></div>
  </div></footer>;
}

"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Braces,
  Cloud,
  Layers3,
  MoveUpRight,
  Sparkles,
  Workflow,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { services, projects, site } from "@/lib/site";
import TechOrbit from "@/components/TechOrbit";
const Scene = dynamic(() => import("@/components/Scene"), {
  ssr: false,
  loading: () => (
    <div className="scene scene-fallback">
      <div className="fallback-orb" />
    </div>
  ),
});
const icons = [Braces, Bot, Cloud, Layers3];
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-grid" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="status-pill">
              <span /> DIGITAL PARTNER FOR AMBITIOUS TEAMS
            </div>
            <h1>
              Make your next
              <br />
              <span>big idea</span> happen.
            </h1>
            <p className="hero-lede">
              We turn ambitious ideas into beautiful digital experiences,
              intelligent software and technology that moves business forward.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/contact">
                Start a project <ArrowUpRight size={17} />
              </Link>
              <Link className="button button-ghost" href="/services">
                Explore services
              </Link>
            </div>
            <div className="hero-footnote">
              <span>STRATEGY</span>
              <i /> <span>DESIGN</span>
              <i /> <span>ENGINEERING</span>
            </div>
          </div>
          {/* <div className="hero-art">
            <Scene />
            <div className="orbit-label orbit-one">
              Ideas into impact <Sparkles size={14} />
            </div>
            <div className="orbit-label orbit-two">
              Built for tomorrow <MoveUpRight size={14} />
            </div>
            <div className="hero-index">01 / 04</div>
          </div> */}
          <div className="hero-visual">
              <TechOrbit />
            </div>
        </div>
        <a className="scroll-cue" href="#intro">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
      </section>
      <section className="intro-section section-pad" id="intro">
        <div className="container intro-grid">
          <Reveal>
            <span className="eyebrow">01 — WHO WE ARE</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2>
              Good technology should feel <span>effortless.</span>
            </h2>
            <p>
              We are a technology and digital solutions studio helping
              businesses move from complexity to clarity. From the first sketch
              to the final deployment, we bring strategy, creativity and
              engineering together.
            </p>
            <Link className="text-link" href="/about">
              More about us <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
      <section className="services-section section-pad">
        <div className="container">
          <Reveal>
            <SectionTitle
              eyebrow="02 — WHAT WE DO"
              title="Ideas deserve great execution."
              text="A focused set of capabilities to take your business further."
            />
          </Reveal>
          <div className="service-grid">
            {services.map((s, i) => {
              const Icon = icons[i];
              return (
                <Reveal delay={i * 0.07} key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="service-card">
                    <div className="service-card-top">
                      <span>{s.number}</span>
                      <Icon size={24} />
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.short}</p>
                    <div className="tag-row">
                      {s.tags.slice(0, 3).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                    <div className="card-arrow">
                      <ArrowUpRight size={18} />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="manifesto">
        <div className="container manifesto-inner">
          <Reveal>
            <span className="eyebrow">THINK BIG. BUILD WITH PURPOSE.</span>
            <h2>
              Technology is not the destination.
              <br />
              <span>What it makes possible is.</span>
            </h2>
            <Link href="/contact" className="button button-light">
              Let's build something <ArrowUpRight size={17} />
            </Link>
          </Reveal>
          <div className="manifesto-orbit" />
        </div>
      </section>
      <section className="work-section section-pad">
        <div className="container">
          <div className="work-heading">
            <SectionTitle
              eyebrow="03 — SELECTED WORK"
              title="Thoughtful work. Real-world impact."
              text="A glimpse at the kind of digital experiences we love creating."
            />
            <Link className="text-link" href="/work">
              View all work <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="project-grid">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <Link
                  href="/work"
                  className={`project-card project-${p.color}`}
                >
                  <div className="project-visual">
                    <div className="project-window">
                      <div className="window-dots">
                        <i />
                        <i />
                        <i />
                      </div>
                      <div className="visual-lines">
                        <b />
                        <b />
                        <b />
                      </div>
                      <div className="visual-shape" />
                    </div>
                    <span className="project-count">0{i + 1}</span>
                  </div>
                  <div className="project-info">
                    <div>
                      <span className="eyebrow">{p.type}</span>
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                    </div>
                    <ArrowUpRight size={20} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="cta-section">
        <div className="container cta-box">
          <div>
            <span className="eyebrow">HAVE A CHALLENGE IN MIND?</span>
            <h2>
              Let's make something
              <br />
              <span>meaningful.</span>
            </h2>
          </div>
          <Link href="/contact" className="button button-primary">
            Tell us about it <ArrowUpRight size={17} />
          </Link>
          <div className="cta-glow" />
        </div>
      </section>
    </>
  );
}

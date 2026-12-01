
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work",
};

export default function Work() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">SELECTED WORK & IDEAS</span>

          <h1>
            Built with intent.
            <br />
            <span>Designed for impact.</span>
          </h1>

          <p>
            A look at the types of challenges and digital experiences
            we are excited to work on.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container project-grid portfolio-grid">
          {projects.map((p, i) => (
            <Reveal key={p.title}>
              <article className={`project-card project-${p.color}`}>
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
                    <span className="eyebrow">
                      {p.type} · CONCEPT
                    </span>

                    <h3>{p.title}</h3>
                    <p>{p.description}</p>
                  </div>

                  <ArrowUpRight size={20} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="container">
          <p className="portfolio-note">
            The items above are illustrative concept projects for this
            starter website, not claims of completed client work.
            Replace them with verified case studies before launch.
          </p>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-box">
          <div>
            <span className="eyebrow">YOUR PROJECT COULD BE NEXT</span>

            <h2>
              Let&apos;s create your
              <br />
              <span>next success story.</span>
            </h2>
          </div>

          <Link href="/contact" className="button button-primary">
            Start a conversation
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import { projects } from "@/lib/site";
import Image from "next/image";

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
            A look at the types of challenges and digital experiences we are
            excited to work on.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container project-grid portfolio-grid">
          {projects.map((project) => (
            <article style={{padding:"20px"}} className="project-card" key={project.title}>
              <div className="project-image">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div className="project-content">
                <span className="eyebrow">{project.type}</span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <strong>{project.metric}</strong>
              </div>
            </article>
          ))}
        </div>

        {/* <div className="container">
          <p className="portfolio-note">
            The items above are illustrative concept projects for this starter
            website, not claims of completed client work. Replace them with
            verified case studies before launch.
          </p>
        </div> */}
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

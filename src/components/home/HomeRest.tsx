import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectLink } from "@/components/ProjectLink";

export function HomeRest() {
  const rest = projects.filter((project) => !project.featured);

  return (
    <section className="home-rest">
      <div className="archive-entry">
        <p className="label">Also in the archive</p>
        <h2>The archive.</h2>
        <p className="lede">A collection of experiments, ideas, and projects across technology, design, and business.</p>
        <div className="mini-index">
          {rest.map((project) => (
            <ProjectLink key={project.slug} href={`/works/${project.slug}`} color={project.color} className="mini-row">
              <span className="label">{project.number}</span>
              <span className="mini-title">{project.folderTitle}</span>
              <span className="label hide-sm">{project.categoryLabel}</span>
              <span className="label hide-sm">{project.meta}</span>
            </ProjectLink>
          ))}
        </div>
        <div style={{ marginTop: "1.4rem" }}>
          <Link className="text-link" href="/works">
            Open the archive →
          </Link>
        </div>
      </div>

      <div className="about-split">
        <figure>
          <Image
            src="/about/portrait.webp"
            alt="Alisa Lamina outdoors in a herringbone coat and sunglasses, with a Highland cow in the field behind her."
            width={900}
            height={1200}
          />
          <figcaption>A rare moment away from my laptop.</figcaption>
        </figure>
        <div>
          <h2>A little about me</h2>
          <p>I&apos;ve been making things since I was 14. Over time, my interests have moved between creative projects, business, and technology.</p>
          <p>I&apos;m currently studying Management and AI at LUISS and spending a semester at the University of Leeds.</p>
          <p>I like understanding how things work, but I enjoy making them even more.</p>
          <div className="actions">
            <Link href="/about" className="text-link">
              Read more about me
            </Link>
            <a href="#contact" className="text-link">
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

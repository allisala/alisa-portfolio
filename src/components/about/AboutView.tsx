import Image from "next/image";

export function AboutView() {
  return (
    <div className="page-wrap paper-page about-close" style={{ minHeight: "auto", color: "#141414" }}>
      <div className="about-split">
        <figure>
          <Image
            src="/about/portrait.webp"
            alt="Alisa Lamina in a herringbone coat and sunglasses, with a Highland cow in the field behind her."
            width={1200}
            height={1600}
          />
          <figcaption>A rare moment away from my laptop.</figcaption>
        </figure>
        <div>
          <h1>A little about me</h1>
          <p>I&apos;ve been making things since I was 14. Over time, my interests have moved between creative projects, business and technology.</p>
          <p>I&apos;m currently studying Management and AI at LUISS and spending a semester at the University of Leeds.</p>
          <p>I like understanding how things work, but I enjoy making them even more.</p>
          <div className="actions">
            <a href="#contact" className="text-link">
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

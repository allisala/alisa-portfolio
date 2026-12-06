import Image from "next/image";

export function AboutView() {
  return (
    <section className="about-page" aria-labelledby="about-title">
      <div className="about-page-grid">
        <div className="about-page-lead">
        <h1 id="about-title">A little about me</h1>
        <div className="about-page-copy hero-copy">
          <p>
            My interests sit somewhere between computer science, design,
            <br />
            and entrepreneurship.
          </p>
          <p>
            I started building my own projects at 14. What began with
            <br />
            designing digital products gradually grew into an interest
            <br />
            in the technology behind them.
          </p>
          <p>Today, I work with AI, data, and software, bringing a creative perspective to technical problems.</p>
          <a className="text-link" href="#contact">
            Get in touch
          </a>
        </div>
        </div>
        <figure>
          <div className="about-photo">
            <Image
              src="/about/portrait.webp"
              alt="Alisa Lamina in a herringbone coat and sunglasses, with a Highland cow in the field behind her."
              width={1200}
              height={1600}
            />
          </div>
          <figcaption>A rare moment away from my laptop.</figcaption>
        </figure>
      </div>
    </section>
  );
}

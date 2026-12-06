import { StudentCard } from "./StudentCard";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div>
        <h1 id="hero-title" className="hero-title">
          Hi, this is my portfolio
        </h1>
        <div className="hero-copy">
          <p>
            I’m Alisa. I love understanding how things work and exploring how technology can make them work better. My focus is on AI,
            computer science, and building intelligent solutions.
          </p>
          <p>Currently open to work.</p>
        </div>
      </div>
      <StudentCard />
      <p className="scroll-cue">
        Scroll down
        <span aria-hidden="true">
          <svg viewBox="0 0 24 32" width="16" height="28">
            <line x1="12" y1="1" x2="12" y2="20" />
            <polyline points="4,15 12,30 20,15" />
          </svg>
        </span>
      </p>
    </section>
  );
}

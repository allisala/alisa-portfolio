import { isEmail, isHttpUrl, site } from "@/data/site";

export function SiteFooter() {
  const email = isEmail(site.email) ? site.email : "";
  const linkedin = isHttpUrl(site.linkedin) ? site.linkedin : "";
  const github = isHttpUrl(site.github) ? site.github : "";

  return (
    <footer className="site-footer" id="contact">
      <span>Alisa Lamina</span>
      <div className="footer-links">
        {email ? <a href={`mailto:${email}`}>{email}</a> : null}
        {linkedin ? (
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        ) : null}
        {github ? (
          <a href={github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        ) : null}
      </div>
      <span>© {site.year}</span>
    </footer>
  );
}

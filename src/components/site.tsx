import Image from "next/image";
import Link from "next/link";
import { site, services } from "@/lib/content";
import MobileMenu from "./mobile-menu";

const links = [
  ["Our work", "/projects"],
  ["Services", "/services"],
  ["Stone selection", "/stone"],
  ["About us", "/about"],
] as const;
function Brand({ priority = false }: { priority?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label="Baltic Stone home">
      <span className="brand-symbol">
        <Image
          src="/images/logo-current.png"
          alt=""
          width={389}
          height={233}
          priority={priority}
        />
      </span>
      <span className="brand-name">
        Baltic Stone<span>Stonemason Professionals</span>
      </span>
    </Link>
  );
}
export function Header() {
  return (
    <header className="site-header">
      <Brand priority />
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
      <Link className="header-contact" href="/#enquire">
        Request a free quote
      </Link>
      <MobileMenu>
        <nav aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <a href="/contact">Discuss your project</a>
          <a href={`tel:${site.tel}`}>{site.phone}</a>
        </nav>
      </MobileMenu>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-invitation">
        <div>
          <p className="eyebrow">Your next project starts here</p>
          <h2>Ready to talk stone?</h2>
        </div>
        <div className="footer-invitation-action">
          <p>Send us your plans. Let’s work through the details.</p>
          <Link className="button accent" href="/#enquire">
            Request a free quote
          </Link>
        </div>
      </div>
      <div className="footer-columns">
        <div className="footer-identity">
          <Brand />
          <p>
            Stone fabrication and installation in Melbourne. From our factory
            and showroom in Dandenong.
          </p>
          <span className="footer-experience">
            Industry experience since <strong>1984</strong>
          </span>
          <Link className="footer-film-link" href="/#our-film">
            Watch the Baltic Stone film
          </Link>
        </div>
        <nav
          className="footer-link-column"
          aria-labelledby="footer-services-title"
        >
          <h3 id="footer-services-title">Our stonework</h3>
          {services.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              {service.title}
            </Link>
          ))}
          <Link href="/stone">Stone selection & supply</Link>
        </nav>
        <nav
          className="footer-link-column"
          aria-labelledby="footer-explore-title"
        >
          <h3 id="footer-explore-title">Explore Baltic</h3>
          <Link href="/about">Our company</Link>
          <Link href="/projects">Our projects</Link>
          <Link href="/#reviews">Customer reviews</Link>
          <Link href="/contact">Contact us</Link>
        </nav>
        <div className="footer-visit">
          <h3>Visit our showroom</h3>
          <address>
            {site.address}
            <br />
            Melbourne, Australia
          </address>
          <a
            className="footer-directions"
            href="https://www.google.com/maps/search/?api=1&query=3-5+Patrona+St+Dandenong+VIC+3175"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions
          </a>
          <a className="footer-phone" href={`tel:${site.tel}`}>
            {site.phone}
          </a>
          <a className="footer-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>
      <div className="footer-signoff">
        <span>
          © {new Date().getFullYear()} Baltic Stonemason Professionals
        </span>
        <span>Made in Dandenong. Installed across Melbourne.</span>
        <a href="#main">Back to top</a>
      </div>
    </footer>
  );
}
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function SectionHeading({
  label,
  title,
  href,
  link,
}: {
  label: string;
  title: string;
  href?: string;
  link?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
      </div>
      {href && (
        <Link className="text-link" href={href}>
          {link}
        </Link>
      )}
    </div>
  );
}
export function ContactDetails() {
  return (
    <div className="contact-details">
      <div>
        <p className="eyebrow">Call the team</p>
        <a href={`tel:${site.tel}`}>{site.phone}</a>
      </div>
      <div>
        <p className="eyebrow">Email your plans</p>
        <a href={`mailto:${site.email}`}>{site.email}</a>
      </div>
      <div>
        <p className="eyebrow">Visit our showroom</p>
        <p>{site.address}</p>
        <a
          className="text-link"
          href="https://www.google.com/maps/search/?api=1&query=3-5+Patrona+St+Dandenong+VIC+3175"
          target="_blank"
          rel="noopener noreferrer"
        >
          Get directions
        </a>
      </div>
    </div>
  );
}

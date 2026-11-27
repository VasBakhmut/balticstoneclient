import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { JsonLd, SectionHeading } from "@/components/site";
import HeroGallery from "@/components/hero-gallery";
import BrandFilm from "@/components/brand-film";
import HomeEnquiry from "@/components/home-enquiry";
import Reviews from "@/components/reviews";
import Faq, { faqs } from "@/components/faq";
import { businessSchema, services, site } from "@/lib/content";

export const revalidate = 3600;
export const metadata: Metadata = {
  title: { absolute: "Melbourne stonemasons & stone benchtops | Baltic Stone" },
  description:
    "Baltic Stone fabricates and installs kitchen benchtops, bathroom vanities and fireplaces across Melbourne. Dandenong factory and showroom. Industry experience since 1984.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Melbourne stonemasons | Baltic Stone",
    description:
      "Custom stonework from our Dandenong factory. Kitchen benchtops, vanities and fireplaces, made for Melbourne homes.",
    url: "/",
    images: [
      {
        url: "/images/kitchen-wide.jpg",
        width: 1600,
        height: 1067,
        alt: "Baltic Stone kitchen stonework at Brighton East",
      },
    ],
  },
};

export default function Home() {
  return (
    <main id="main" className="home-page">
      <JsonLd data={businessSchema()} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }}
      />
      <section className="hero hero-editorial" aria-label="Melbourne stonework">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Baltic Stonemason Professionals · Melbourne</p>
          <h1>
            Melbourne stonework.
            <br />
            <span>Made for living.</span>
          </h1>
          <p>
            Our Melbourne stonemasons fabricate and install stone benchtops,
            <br className="desktop-break" /> bathroom vanities and fireplaces
            from our Dandenong factory.
          </p>
          <div className="hero-actions">
            <Link className="button accent" href="#enquire">
              Request a free quote
            </Link>
            <Link className="hero-work-link" href="/projects">
              Discover our work
            </Link>
          </div>
        </div>
        <HeroGallery />
        <div className="hero-side-note">
          <span>Stonework with industry experience since 1984</span>
        </div>
        <a className="hero-scroll" href="#our-story">
          Explore Baltic Stone <span aria-hidden="true">↓</span>
        </a>
      </section>

      <section className="credentials" aria-label="About Baltic Stone">
        <p>
          Melbourne stonework<span>Experience dating back to 1984</span>
        </p>
        <p>
          Made in Dandenong<span>Local factory & showroom</span>
        </p>
        <a href="#reviews">
          Recommended by homeowners
          <span>Read our customers’ Google reviews</span>
        </a>
        <a href={`tel:${site.tel}`}>
          Let’s discuss your plans<span>{site.phone}</span>
        </a>
      </section>

      <section className="section story-section" id="our-story">
        <div className="story-heading">
          <p className="eyebrow">From our Dandenong factory</p>
          <h2>
            Who should you choose
            <br />
            for stonework in Melbourne?
          </h2>
          <Link className="text-link" href="/about">
            The people behind the stone
          </Link>
        </div>
        <div className="story-copy">
          <p className="lead">
            Baltic Stonemason Professionals is a Melbourne stone fabrication and
            installation business with industry experience dating back to 1984.
          </p>
          <p>
            Our team makes kitchen islands, bathroom vanity tops, fireplace
            surrounds, hearths, table tops and bars for homes and commercial
            spaces. At our Dandenong factory, CNC equipment handles stone
            cutting, edging, polishing and finishing.
          </p>
          <p>
            Visit our showroom at 3–5 Patrona Street to discuss marble, granite
            and your stone selection. For a quote, send your drawings,
            dimensions and project location to our team.
          </p>
        </div>
        <div className="story-visual">
          <Image
            src="/images/table-top.jpg"
            alt="Stone island surface and waterfall edges shown on the Baltic Stone website"
            fill
            sizes="(max-width:760px) 100vw, 48vw"
          />
          <div className="story-experience">
            <span>Industry experience since</span>
            <strong>1984</strong>
          </div>
        </div>
      </section>

      <section className="section services-visual">
        <SectionHeading
          label="Your space. Our stonework."
          title="What can we make for you?"
          href="/services"
          link="All stonework services"
        />
        <div className="service-photo-grid">
          {services.map((s, i) => (
            <Link
              className="service-photo"
              key={s.slug}
              href={`/services/${s.slug}`}
            >
              <div className="image-wrap">
                <Image
                  src={s.image}
                  alt={`${s.title} by Baltic Stone`}
                  style={{ objectPosition: s.imagePosition }}
                  fill
                  sizes="(max-width:600px) 85vw, (max-width:1000px) 45vw, 24vw"
                />
              </div>
              <div className="service-photo-caption">
                <h3>{s.title}</h3>
                <span>
                  {
                    [
                      "Islands, surfaces & splashbacks",
                      "Vanity tops & stone details",
                      "Surrounds & hearths",
                      "Custom tables & bar surfaces",
                    ][i]
                  }
                </span>
              </div>
              <span className="service-discover">
                Discover {s.title.toLowerCase()}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="signature-project">
        <div className="signature-image">
          <Image
            src="/images/kitchen-wide.jpg"
            alt="Stone kitchen island, benchtops and splashback at Brighton East"
            fill
            sizes="100vw"
          />
          <div className="signature-shade" />
          <div className="signature-title">
            <p className="eyebrow">In focus · Brighton East</p>
            <h2>
              How does stone
              <br />
              bring a home together?
            </h2>
            <Link className="button light" href="/projects/brighton-east">
              Inside the project
            </Link>
          </div>
        </div>
        <div className="project-detail-strip">
          <p>
            Brighton East<span>Residential stonework</span>
          </p>
          <p>
            Kitchen. Bathroom. Fireplace.
            <span>Explore the details throughout the home.</span>
          </p>
          <Link className="text-link" href="/projects">
            Explore our portfolio
          </Link>
        </div>
      </section>

      <section className="section material-story">
        <div className="material-story-copy">
          <p className="eyebrow">A material worth seeing in person</p>
          <h2>
            Which stone
            <br />
            feels right for you?
          </h2>
          <p>
            The grain, the colour, the way a surface catches the light. Bring
            your plans to our Dandenong showroom and look at stone with the team
            who will work with it.
          </p>
          <div className="material-links">
            <Link href="/stone#marble">
              Marble<span>Explore with our team</span>
            </Link>
            <Link href="/stone#granite">
              Granite<span>Explore with our team</span>
            </Link>
          </div>
          <Link className="text-link" href="/stone">
            Stone selection & supply enquiries
          </Link>
        </div>
        <div className="material-editorial-image">
          <Image
            src="/images/table-top-alt.jpg"
            alt="Close view of veining on a stone table top"
            fill
            sizes="(max-width:760px) 100vw, 50vw"
          />
          <span>Stone surface · A closer look at the pattern</span>
        </div>
      </section>

      <section className="workshop-section" id="our-film">
        <div className="workshop-intro section">
          <div>
            <p className="eyebrow">Behind the finished surface</p>
            <h2>
              How do we turn
              <br />
              stone into your space?
            </h2>
          </div>
          <div>
            <p>
              Cutting, edging, polishing and finishing: we carry out stone
              fabrication at our Melbourne factory with automated CNC machinery.
            </p>
            <Link className="text-link" href="/about">
              Inside Baltic Stone
            </Link>
          </div>
        </div>
        <BrandFilm />
      </section>
      <Reviews />
      <Faq />
      <HomeEnquiry />
    </main>
  );
}

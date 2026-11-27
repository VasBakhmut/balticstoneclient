import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactDetails, JsonLd } from "@/components/site";
import { services, site, projects } from "@/lib/content";
import ProjectCard from "@/components/project-card";
const pages = {
  projects: {
    title: "Our stonework",
    description:
      "Explore kitchen, bathroom and fireplace stonework from the Baltic Stone project portfolio, including Brighton East.",
  },
  services: {
    title: "Stonework, made to measure",
    description:
      "Custom stone benchtops, vanities, fireplaces and table tops fabricated in Dandenong and installed across Melbourne.",
  },
  stone: {
    title: "Start with the stone",
    description:
      "Talk to Baltic Stone about marble, granite and stone selection at our Dandenong showroom.",
  },
  about: {
    title: "Melbourne stonework since 1984",
    description:
      "Meet Baltic Stonemason Professionals, with industry experience dating back to 1984 and a factory in Dandenong.",
  },
  contact: {
    title: "Let’s talk about your project",
    description:
      "Contact Baltic Stone for a stonework quote or visit our Dandenong showroom at 3–5 Patrona Street.",
  },
};
type Slug = keyof typeof pages;
export const revalidate = 3600;
export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = pages[slug as Slug];
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: `/${slug}` },
    openGraph: { title: p.title, description: p.description, url: `/${slug}` },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = pages[slug as Slug];
  if (!p) notFound();
  return (
    <main id="main" className="inner-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            {
              "@type": "ListItem",
              position: 2,
              name: p.title,
              item: `${site.url}/${slug}`,
            },
          ],
        }}
      />
      <section className="page-heading section">
        <p className="eyebrow">
          Baltic Stone / {slug === "stone" ? "Stone selection" : slug}
        </p>
        <h1>{p.title}.</h1>
        <p>{p.description}</p>
      </section>
      {slug === "services" && (
        <section className="section service-grid">
          {services.map((s) => (
            <Link
              href={`/services/${s.slug}`}
              className="service-card"
              key={s.slug}
            >
              <div className="image-wrap">
                <Image
                  src={s.image}
                    style={{objectPosition:s.imagePosition}}
                  alt={s.title}
                  fill
                  sizes="(max-width:700px) 100vw, 45vw"
                />
              </div>
              <h2>{s.title}</h2>
              <p>{s.description}</p>
              <span className="text-link">Explore service</span>
            </Link>
          ))}
        </section>
      )}
      {slug === "projects" && (
        <section className="section portfolio-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </section>
      )}
      {slug === "about" && (
        <section className="section about-grid">
          <div className="image-wrap">
            <Image
              src="/images/brighton.jpg"
              alt="Custom stone kitchen fabricated by Baltic Stone"
              fill
              sizes="(max-width:700px) 100vw, 50vw"
              priority
            />
          </div>
          <div>
            <p className="eyebrow">Baltic Stonemason Professionals</p>
            <h2>Who will make your stonework?</h2>
            <p>
              Our Melbourne-based team has industry experience dating back to
              1984. We fabricate and install kitchen benchtops, bathroom
              vanities, table tops, bars and fireplace surrounds.
            </p>
            <p>
              Our factory in Dandenong uses CNC equipment for cutting, edging,
              polishing and finishing. You can visit the showroom to see stone
              in person and discuss your project with us.
            </p>
            <Link className="button dark" href="/contact">
              Meet us at the showroom
            </Link>
          </div>
        </section>
      )}
      {slug === "stone" && (
        <section className="section stone-content">
          <div className="stone-intro">
            <h2>How do you choose the right stone?</h2>
            <p>
              See the colour and veining in person. Bring your plans or
              dimensions to our Dandenong showroom and talk with our team about
              the stone for your kitchen, bathroom or fireplace.
            </p>
          </div>
          <div className="stone-columns">
            <article id="marble">
              <h2>Marble</h2>
              <p>
                Ask our team to show you the marble options for your project.
              </p>
            </article>
            <article id="granite">
              <h2>Granite</h2>
              <p>
                Visit the showroom to explore granite and discuss your
                dimensions.
              </p>
            </article>
          </div>
          <div className="supply-note">
            <p className="eyebrow">Stone supply enquiries</p>
            <h2>Looking for stone for your next project?</h2>
            <p>
              Contact our team to discuss materials and supply availability.
            </p>
            <Link className="button dark" href="/contact">
              Enquire about stone
            </Link>
          </div>
        </section>
      )}
      {slug === "contact" && (
        <section className="section contact-layout">
          <ContactDetails />
          <div className="enquiry-panel">
            <p className="eyebrow">Request a quote</p>
            <h2>Send us your plans.</h2>
            <p>
              Email your drawings or dimensions, the stone you have in mind and
              your project location. Our team can discuss the next steps with
              you.
            </p>
            <a
              className="button dark"
              href={`mailto:${site.email}?subject=Stonework%20project%20enquiry`}
            >
              Email your project
            </a>
            <p className="small-copy">
              Your email app will open so you can attach your plans.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}


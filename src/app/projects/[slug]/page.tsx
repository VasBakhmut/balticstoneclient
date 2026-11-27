import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/site";
import { site, projects } from "@/lib/content";
export const revalidate = 3600;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return p
    ? {
        title: p.title + " stonework",
        description: p.description,
        alternates: { canonical: `/projects/${slug}` },
        openGraph: {
          title: p.title + " | Baltic Stone",
          description: p.description,
          url: `/projects/${slug}`,
          images: [{ url: p.image, alt: p.title }],
        },
      }
    : {};
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <main id="main" className="inner-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: p.title,
          url: `${site.url}/projects/${p.slug}`,
          creator: { "@id": `${site.url}/#business` },
          image: `${site.url}${p.image}`,
        }}
      />
      <section className="section page-heading">
        <Link className="eyebrow" href="/projects">
          Our work / Residential
        </Link>
        <h1>{p.title}.</h1>
        <p>{p.description}</p>
      </section>
      <section className="section project-gallery">
        {p.images.map((image, i) => (
          <figure key={image.src} id={"id" in image ? image.id : undefined}>
            <div className="image-wrap">
              <Image
                src={image.src}
                alt={`${image.caption} at ${p.title}`}
                fill
                sizes="(max-width:760px) 100vw, 50vw"
                priority={i === 0}
              />
            </div>
            <figcaption>{image.caption}</figcaption>
          </figure>
        ))}
      </section>
      <div className="section project-next">
        <Link className="text-link" href="/projects">
          Explore all our work
        </Link>
        <Link className="button dark" href="/contact">
          Discuss your project
        </Link>
      </div>
    </main>
  );
}

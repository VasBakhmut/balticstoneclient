import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/site";
import { services, site } from "@/lib/content";
export const revalidate = 3600;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  return s
    ? {
        title: `${s.title} in Melbourne`,
        description: s.description,
        alternates: { canonical: `/services/${slug}` },
        openGraph: {
          title: `${s.title} in Melbourne`,
          description: s.description,
          url: `/services/${slug}`,
        },
      }
    : {};
}
export default async function Service({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  if (!s) notFound();
  return (
    <main id="main" className="inner-page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.description,
          url: `${site.url}/services/${slug}`,
          areaServed: "Melbourne",
          provider: {
            "@id": `${site.url}/#business`,
            "@type": "LocalBusiness",
            name: site.name,
            telephone: site.tel,
          },
        }}
      />
      <section className="section page-heading">
        <Link className="eyebrow" href="/services">
          Baltic Stone / Services
        </Link>
        <h1>{s.title}.</h1>
        <p>{s.description}</p>
      </section>
      <section className="section about-grid">
        <div className="image-wrap">
          <Image
            src={s.image}
                    style={{objectPosition:s.imagePosition}}
            alt={s.title + " by Baltic Stone"}
            fill
            sizes="(max-width:700px) 100vw, 50vw"
            priority
          />
        </div>
        <div>
          <h2>How can we help with your {s.title.toLowerCase()}?</h2>
          <p>
            Speak with our team about your dimensions, materials and project
            location. We fabricate stone at our Dandenong factory and install
            across Melbourne.
          </p>
          <Link className="button dark" href="/contact">
            Request a quote
          </Link>
          <Link className="text-link standalone" href="/services">
            View all services
          </Link>
        </div>
      </section>
    </main>
  );
}

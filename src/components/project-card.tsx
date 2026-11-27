import Image from "next/image";
import Link from "next/link";
export default function ProjectCard({
  project,
}: {
  project: { slug: string; title: string; category: string; image: string };
}) {
  return (
    <Link href={`/projects/${project.slug}`} className="portfolio-card">
      <div className="image-wrap">
        <Image
          src={project.image}
          alt={project.title + " by Baltic Stone"}
          fill
          sizes="(max-width:760px) 100vw, 45vw"
        />
      </div>
      <div className="caption">
        <h2>{project.title}</h2>
        <span>{project.category}</span>
      </div>
      <span className="text-link">View project</span>
    </Link>
  );
}

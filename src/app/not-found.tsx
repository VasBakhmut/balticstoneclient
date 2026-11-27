import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="inner-page section page-heading">
      <p className="eyebrow">Page not found</p>
      <h1>Let’s get you back.</h1>
      <p>
        We couldn’t find that page. Explore our stonework or contact the team.
      </p>
      <Link className="button dark" href="/">
        Back to home
      </Link>
    </main>
  );
}

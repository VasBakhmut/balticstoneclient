const reviews = [
  {
    name: "Monique Mclellan",
    date: "20 May 2021",
    iso: "2021-05-20",
    quote: "our granite bench top is the crowning glory",
  },
  {
    name: "Aanan Hossain Chowdhury",
    date: "22 July 2022",
    iso: "2022-07-22",
    quote: "Excellent service, great team to work with",
  },
  {
    name: "Fiona Ekins",
    date: "15 May 2021",
    iso: "2021-05-15",
    quote: "Excellent quality and timely installations.",
  },
];
export function Stars() {
  return (
    <span className="review-stars" role="img" aria-label="5 out of 5 stars">
      <svg viewBox="0 0 110 20" aria-hidden="true">
        {[0, 22, 44, 66, 88].map((x) => (
          <path
            key={x}
            transform={`translate(${x} 0)`}
            d="m10 1 2.8 5.7 6.3.9-4.5 4.4 1 6.2L10 15.3l-5.6 2.9 1.1-6.2L1 7.6l6.2-.9Z"
            fill="currentColor"
          />
        ))}
      </svg>
    </span>
  );
}
export default function Reviews() {
  return (
    <section className="section reviews-section" id="reviews">
      <div className="section-heading">
        <div>
          <p className="eyebrow">From our customers</p>
          <h2>
            What is it like
            <br />
            to work with Baltic?
          </h2>
        </div>
        <a
          className="text-link"
          href="https://balticstonegroup.com.au/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read the original Google reviews
        </a>
      </div>
      <div className="reviews-grid">
        {reviews.map((r) => (
          <figure key={r.name} className="review">
            <Stars />
            <blockquote>
              <p>“{r.quote}”</p>
            </blockquote>
            <figcaption>
              <span className="review-initial" aria-hidden="true">
                {r.name[0]}
              </span>
              <span>
                <strong>{r.name}</strong>
                <time dateTime={r.iso}>{r.date} · Google review</time>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="review-source">
        Selected excerpts from Google reviews published on Baltic Stone’s
        original website.
      </p>
    </section>
  );
}

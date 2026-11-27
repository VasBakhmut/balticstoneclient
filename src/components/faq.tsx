import Link from "next/link";
export const faqs = [
  {
    question: "What stonework does Baltic Stone make?",
    answer:
      "Baltic Stone fabricates and installs kitchen benchtops, kitchen islands, bathroom vanities, table tops, bar tops, fireplace surrounds and hearths. Our team works on residential and commercial stonework in Melbourne.",
  },
  {
    question: "Where is the Baltic Stone showroom?",
    answer:
      "Our showroom and factory are at 3–5 Patrona Street, Dandenong VIC 3175. Call (03) 9791 7944 to arrange your visit and discuss the materials for your project.",
  },
  {
    question: "How do I request a stone benchtop quote?",
    answer:
      "Email your plans or dimensions to info@balticstonegroup.com.au. Include your project location, the surfaces you need and any material preferences so our team can discuss your quote.",
  },
  {
    question: "Can I enquire about marble, granite or stone supply?",
    answer:
      "Yes. Contact the Dandenong team to discuss marble, granite and stone supply for your project. Ask about current material availability when you enquire.",
  },
];
export default function Faq() {
  return (
    <section className="section faq-section">
      <div>
        <p className="eyebrow">Before we begin</p>
        <h2>
          What would you
          <br />
          like to know?
        </h2>
        <Link className="text-link" href="/contact">
          Ask our team
        </Link>
      </div>
      <div className="faq-list">
        {faqs.map((f) => (
          <details key={f.question}>
            <summary>
              {f.question}
              <span aria-hidden="true" />
            </summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

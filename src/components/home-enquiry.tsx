import EnquiryForm from "./enquiry-form";
import ShowroomMap from "./showroom-map";
import { site } from "@/lib/content";
export default function HomeEnquiry() {
  return (
    <section className="section home-enquiry" id="enquire">
      <div className="home-enquiry-heading">
        <p className="eyebrow">Let’s make a start</p>
        <h2>What do you have in mind?</h2>
        <p>
          Tell us about your stonework, or visit our Dandenong showroom to talk
          through your plans.
        </p>
      </div>
      <div className="home-enquiry-grid">
        <div className="home-enquiry-form">
          <h3>Discuss your project</h3>
          <EnquiryForm />
        </div>
        <div className="home-showroom">
          <div className="home-showroom-details">
            <h3>Visit Baltic Stone</h3>
            <address>{site.address}</address>
            <a href={`tel:${site.tel}`}>{site.phone}</a>
            <a
              className="text-link"
              href="https://www.google.com/maps/search/?api=1&query=3-5+Patrona+St+Dandenong+VIC+3175"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </div>
          <ShowroomMap />
        </div>
      </div>
    </section>
  );
}

import { ServiceList } from "@/components/sections/ServiceList";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/lib/data";
import { sentenceCase } from "@/lib/utils";

// In the order a pilgrim meets them, each with the view that goes with it.
const views: Record<string, string> = {
  "Flight Bookings": "/register/window.webp",
  "Visa Services": "/register/arch.webp",
  "Premium Hotels": "/services/hotel-suite.jpg",
  "Group Tours": "/services/group-ihram.jpg",
  "Spiritual Guidance": "/register/taraweeh.webp",
  "Personalised Care": "/register/umbrellas.webp",
};

export function Services() {
  const items = Object.entries(views).flatMap(([title, image]) => {
    const service = services.find((s) => s.title === title);
    return service ? [{ title: sentenceCase(title), description: service.description, image }] : [];
  });

  return (
    <section id="services" className="bg-surface py-24 md:py-32">
      <div className="container-x">
        <Reveal>
          <SectionHeading title="Everything handled, start to finish" intro="The things that actually matter on an Umrah, and nothing you will never use." />
        </Reveal>
        <ServiceList items={items} />
      </div>
    </section>
  );
}

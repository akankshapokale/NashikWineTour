import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Grape, Landmark } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { RevealGroup } from "@/components/animations/RevealGroup";
import { TextReveal } from "@/components/animations/TextReveal";

const categories = [
  {
    title: "Wine Tourism",
    description: "Discover Nashik’s beautiful vineyards, renowned wineries and unique wine-tasting experiences.",
    image: "/images/experiences/vineyard-landscape.webp",
    imageAlt: "Vineyard rows stretching across the Nashik wine region",
    href: "/wine-tours",
    action: "Explore Wine Tours",
    icon: Grape,
  },
  {
    title: "Divine & Heritage Tourism",
    description: "Discover the spiritual and cultural side of Nashik. Explore sacred temples, Trimbakeshwar, Panchavati, Ramkund and the city's rich heritage.",
    image: "/divine-tourisom.jpeg",
    imageAlt: "Temple architecture in Nashik",
    href: "/#contact",
    action: "Explore Nashik Darshan",
    icon: Landmark,
  },
];

export function ExploreNashikSection() {
  return (
    <section className="wf-section wf-explore-nashik" aria-labelledby="explore-nashik-title">
      <Container>
        <div className="wf-explore-heading">
          <span aria-hidden="true" />
          <TextReveal><h2 id="explore-nashik-title">Explore Nashik With Us</h2></TextReveal>
          <span aria-hidden="true" />
        </div>
        <RevealGroup className="wf-explore-grid-reveal" targets=".wf-explore-card" stagger={0.15} distance={24} scaleImages>
        <div className="wf-explore-grid">
          {categories.map(({ title, description, image, imageAlt, href, action, icon: Icon }) => (
            <article className="wf-explore-card" key={title}>
              <div className="wf-explore-image">
                <Image src={image} alt={imageAlt} fill sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 570px" />
              </div>
              <div className="wf-explore-icon" aria-hidden="true"><Icon /></div>
              <div className="wf-explore-content">
                <h3>{title}</h3>
                <p>{description}</p>
                <Link className="wf-explore-cta" href={href}>
                  {action}<ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        </RevealGroup>
      </Container>
    </section>
  );
}

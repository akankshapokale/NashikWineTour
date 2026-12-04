import { EditorialPageHero } from "@/components/layout/EditorialPageHero";
import { PageFrame } from "@/components/layout/PageFrame";
import { Container } from "@/components/layout/Container";
import { HomeContactSection } from "@/components/sections/HomeContactSection";
import { RevealGroup } from "@/components/animations/RevealGroup";
import { TextReveal } from "@/components/animations/TextReveal";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { ExploreNashikSection } from "@/components/sections/ExploreNashikSection";
import { HeroVilla, HeroTreesLeft } from "@/components/animations/HeroVilla";

export default function Home() {
  return (
    <PageFrame>
      <aside className="wf-renovation-hero wf-section relative overflow-hidden bg-gradient-to-b from-[#f3eadb] via-[#faf7f0] to-ivory max-md:!py-6" aria-labelledby="renovation-announcement-title">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#e6d5b8]/40 blur-3xl"
          aria-hidden="true"
        />
        <HeroTreesLeft />
        <HeroVilla />
        <Container className="wf-renovation-hero-inner relative z-10">
          <RevealGroup className="wf-renovation-copy" targets=".wf-renovation-label, .wf-renovation-message, .wf-renovation-cta" trigger="mount" stagger={0.13} distance={14} scaleTargets=".wf-renovation-cta">
            <p className="wf-renovation-label">Website Under Renovation &bull; Launching Soon</p>
            <TextReveal className="wf-renovation-title-reveal"><h1 id="renovation-announcement-title" className="wf-renovation-title">
              Our New Experience is Under Renovation.
            </h1></TextReveal>
            <p className="wf-renovation-message">
              We&apos;re crafting a richer online experience for Nashik Wine Tours. While our full website is being upgraded, our wine tours &amp; bookings are open—connect with us directly on WhatsApp.
            </p>
            <WhatsAppLink
              className="wf-renovation-cta"
              message="Hello Nashik Wine Tours, I would like to enquire about your wine tours."
              aria-label="Enquire on WhatsApp"
            >
              <WhatsAppIcon monochrome className="wf-renovation-cta-icon" />
              Book / Enquire on WhatsApp
            </WhatsAppLink>
          </RevealGroup>
        </Container>
      </aside>
      <ExploreNashikSection />
      <EditorialPageHero
        kicker="Wine Tours & Experiences"
        title="Discover Nashik Through Wine"
        description="Curated winery visits and personalised wine tours invite guests to explore the vineyards and wine culture of Nashik Valley."
        image="/images/experiences/winetours1.jpg"
        imageAlt="A curated wine tour experience in Nashik"
      />
      <section className="wf-section wf-home-video bg-ivory py-12 lg:py-18" aria-labelledby="wine-tour-video-title">
        <Container>
          <div className="mx-auto max-w-7xl">
            <RevealGroup className="wf-video-reveal" targets="h2, .wf-video-frame" stagger={0.12} distance={16}>
            <h2 id="wine-tour-video-title" className="wf-display-heading mb-7 text-center font-serif text-3xl font-normal leading-[1.05] text-charcoal sm:text-4xl lg:text-6xl">
              Experience Nashik Through Wine
            </h2>
            <div className="wf-video-frame relative aspect-video w-full overflow-hidden rounded-xl border border-gold/20 bg-charcoal shadow-xl">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/82xNrct6-cI?si=uTc0A8e1LwHnM_66"
                title="Wine tours and experiences in Nashik"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            </RevealGroup>
          </div>
        </Container>
      </section>
      <HomeContactSection />
    </PageFrame>
  );
}

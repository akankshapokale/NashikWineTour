import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/sections/ContactForm";
import { RevealGroup } from "@/components/animations/RevealGroup";

export function HomeContactSection() {
  return (
    <section id="contact" className="wf-home-contact" aria-label="Contact Nashik Wine Tours">
      <Container>
        <div className="wf-home-contact-form">
          <RevealGroup className="wf-contact-heading-reveal" targets=".wf-home-contact-kicker, h2, p:last-child" stagger={0.12} distance={14}>
          <header className="wf-home-contact-heading">
            <p className="wf-home-contact-kicker">Get in touch</p>
            <h2>The Answer is wine!<br />What was the question?</h2>
            <p>Have a question or looking for something special? We&apos;d love to hear from you.</p>
          </header>
          </RevealGroup>
          <Suspense fallback={<div className="wf-contact-form" aria-busy="true" />}>
            <ContactForm showHeading={false} showWhatsApp={false} />
          </Suspense>
        </div>
      </Container>
    </section>
  );
}

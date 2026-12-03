import Image from "next/image";

export default function Home() {
  return (
    <main className="wf-renovation-main">
      <section className="wf-renovation" aria-labelledby="renovation-title">
        <div className="wf-renovation-copy">
          <p className="wf-renovation-kicker">Nashik Wine Tours</p>
          <h1 id="renovation-title">Discover Nashik.<br />Experience More.</h1>
          <span className="wf-renovation-rule" aria-hidden="true" />
          <p className="wf-renovation-message">
            We are currently undergoing website renovations to bring you a more beautiful experience. Stay Connected, We&apos;ll be back soon!
          </p>
        </div>
        <div className="wf-renovation-image">
          <Image
            src="/images/experiences/vineyard-landscape.webp"
            alt="Vineyards in the Nashik Valley"
            fill
            preload
            sizes="(max-width: 767px) 100vw, 48vw"
            className="wf-renovation-photo"
          />
          <div className="wf-renovation-image-caption" aria-hidden="true">Nashik Valley · India</div>
        </div>
      </section>
    </main>
  );
}

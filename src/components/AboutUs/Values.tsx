/** "What we stand for" — pins while four value cards slide in from alternating sides. */
export default function Values() {
  return (
    <section className="au-values-chapter" data-about-values="">
      <div className="au-values-stage">
        <div className="au-values">
          <h2 className="au-values-title">What we stand for.</h2>
          <div className="au-values-grid">
            <article className="au-value-card">
              <h3>Humans with humans, not AI</h3>
              <p>
                Behind every service on Pawfront is a person earning a living. We understand the human need to find work and employment — so
                we build technology that connects people with people, and we value the human labour at the heart of every booking.
              </p>
            </article>
            <article className="au-value-card">
              <h3>Dependable, every time</h3>
              <p>
                Pets are family, so trust is the product. Every provider profile, booking, payment and invoice on Pawfront is built to be
                dependable — because "best value" means nothing without "reliable" in front of it.
              </p>
            </article>
            <article className="au-value-card">
              <h3>Big tools for small businesses</h3>
              <p>
                We give small and independent providers the technology, tools and platform to build and grow a professional business — the
                kind of reach and infrastructure that used to be reserved for the big players.
              </p>
            </article>
            <article className="au-value-card">
              <h3>A level playing field</h3>
              <p>
                Every provider counts, from solo freelancers to full teams: no listing fees, one simple commission, and the same marketplace
                for everyone. You keep what you earn and compete on the quality of your work.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

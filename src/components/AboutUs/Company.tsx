/** "Small team. Swiss made. Founder-led." */
export default function Company() {
  return (
    <section className="au-company">
      <div className="au-company-inner">
        <div className="au-company-copy rv-left" data-reveal="">
          <h2>Small team. Swiss made. Founder-led.</h2>
          <p>
            LitterSoft GmbH is an independent, founder-owned software company based in Zürich. We build Pawfront the way we'd want our own
            pets cared for: carefully, honestly and for the long run - a data-driven, high-tech platform with a very analog purpose.
          </p>
        </div>
        <div className="au-fact-card rv-right" data-reveal="">
          <dl className="au-fact-list">
            <div className="au-fact-row">
              <dt>Company</dt>
              <dd>LitterSoft GmbH</dd>
            </div>
            <div className="au-fact-row">
              <dt>Based in</dt>
              <dd>Mühlackerstrasse 69, 8046 Zürich, Switzerland</dd>
            </div>
            <div className="au-fact-row">
              <dt>Ownership</dt>
              <dd>Independent &amp; founder-owned</dd>
            </div>
            <div className="au-fact-row">
              <dt>Products</dt>
              <dd>Pawfront &middot; Pawfront Partner &middot; Pawfront Professional</dd>
            </div>
            <div className="au-fact-row">
              <dt>Email</dt>
              <dd>hello@littersoft.com</dd>
            </div>
            <div className="au-fact-row">
              <dt>Phone</dt>
              <dd>+41 76 443 84 53</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export default function Regions() {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Geographical Scope</div>
            <h2 className="text-2xl font-bold text-forest mb-3">East African Focus</h2>
            <p className="text-textmuted">
              Farm Lift International has an East African regional focus. The countries listed below are potential programme areas — none are active operations.
            </p>
          </div>

          <div className="border border-cream bg-warmcream rounded-lg p-6 mb-12">
            <div className="inline-flex items-center gap-2 bg-white text-golddark text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded border border-cream mb-4">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true"></span>
              Potential Programme Areas — Not Active
            </div>
            <h3 className="font-bold text-forest mb-3">Regional Status</h3>
            <p className="text-textmuted text-sm leading-relaxed">
              The organisation&apos;s regional approach recognises that agricultural development requires cooperation among farmers, governments, research institutions, development organisations, private-sector partners and local communities. Country-level operations and partnerships must be accurately represented according to their actual establishment and implementation status. No country office, partnership or programme is currently active.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-3">Potential Programme Countries</h3>
              <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
                <li>Kenya</li>
                <li>Uganda</li>
                <li>Tanzania</li>
                <li>Rwanda</li>
                <li>Burundi</li>
                <li>South Sudan</li>
                <li>Democratic Republic of the Congo</li>
                <li>Somalia</li>
              </ul>
              <p className="mt-4 text-xs text-textmuted">Listed as potential programme areas only. Not established operations.</p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-3">Proposed Headquarters</h3>
              <p className="text-textmuted text-sm mb-4">
                Blaine, Minnesota, United States — a proposed headquarters location, not proof of an established legal or operational office.
              </p>
              <h3 className="font-bold text-forest mb-3">Regional Approach</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                Cooperation among farmers, governments, research institutions, development organisations, private-sector partners and local communities across East Africa.
              </p>
            </div>
          </div>

          <div className="bg-forest mt-12 py-6 px-6 rounded-lg">
            <h4 className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Information Integrity</h4>
            <p className="text-warmcream/90 text-sm leading-relaxed">
              No country programme is active or implemented. No offices, partnerships or staff exist in any listed country. Blaine, Minnesota is a proposed headquarters location only. All regional claims are future ambitions subject to verification and establishment.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

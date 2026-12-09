export default function About() {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold text-gold uppercase tracking-wider mb-3">About</div>
            <h2 className="text-2xl font-bold text-forest mb-3">Organisation Overview</h2>
            <p className="text-textmuted">
              Farm Lift International is an international agricultural development NGO focused on empowering farmers, strengthening agricultural communities and contributing to sustainable agricultural development across East Africa.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">Mission</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                To empower farmers and strengthen agricultural communities through sustainable agricultural development, education, innovation, access to resources and strategic partnerships.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">Vision</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                A prosperous East Africa where farmers have the knowledge, resources, opportunities and support necessary to build productive, sustainable and resilient agricultural communities.
              </p>
            </div>
          </div>

          <div className="border border-cream bg-warmcream rounded-lg p-6 mb-12">
            <div className="inline-flex items-center gap-2 bg-white text-golddark text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded border border-cream mb-4">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true"></span>
              Stage of Development: Pre-operational
            </div>
            <h3 className="font-bold text-forest mb-3">Stage of Development</h3>
            <p className="text-textmuted text-sm mb-3">
              Farm Lift International is in a pre-operational stage of development. The organisation has not yet been legally established, and no offices, staff, board members, partners, donors or beneficiaries are in place.
            </p>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-2">
              <li>
                <strong>Proposed Headquarters:</strong> Blaine, Minnesota, United States — a proposed location, not proof of an established legal or operational office.
              </li>
              <li>
                <strong>Geographical Focus:</strong> East Africa (Kenya, Uganda, Tanzania, Rwanda, Burundi, South Sudan, Democratic Republic of the Congo, Somalia) — potential programme areas, not active operations.
              </li>
              <li>
                <strong>Legal Status:</strong> No registration status or tax-exempt status is claimed.
              </li>
              <li>
                <strong>Programmes:</strong> All programmes described are future ambitions, subject to verification, resourcing and partnership.
              </li>
              <li>
                <strong>Claims:</strong> No founders, employees, partnerships, offices, donors, beneficiaries, programme achievements or impact statistics are claimed or implied.
              </li>
            </ul>
          </div>

          <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
            <h3 className="font-bold text-forest mb-3">Target Audiences</h3>
            <p className="text-textmuted text-sm mb-3">
              The organisation intends to serve and engage with:
            </p>
            <ul className="list-disc pl-5 text-textmuted text-sm space-y-1">
              <li>Smallholder farmers and agricultural communities</li>
              <li>International donors and philanthropic foundations</li>
              <li>Governments and development agencies</li>
              <li>Agricultural research institutions and universities</li>
              <li>Agricultural cooperatives and community organisations</li>
              <li>Corporate and private-sector partners</li>
              <li>Volunteers and agricultural professionals</li>
              <li>Youth and women participating in agriculture</li>
            </ul>
          </div>

          <div className="bg-forest mt-12 py-6 px-6 rounded-lg">
            <h4 className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Information Integrity</h4>
            <p className="text-warmcream/90 text-sm leading-relaxed">
              All public-facing organisational claims are based on verified information or clearly identified as future ambitions. No registration status, tax-exempt status, founders, board members, employees, partnerships, offices, donors, beneficiaries, programme achievements or impact statistics are claimed. Country-level programmes must not be described as active operations until established and implemented.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

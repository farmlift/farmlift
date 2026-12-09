export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <section className="bg-[linear-gradient(160deg,#F7F5EC_0%,#F1E8D8_55%,#E8E0CE_100%)] py-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white text-golddark text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded border border-cream mb-5">
              <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true"></span>
              Proposed &bull; Pre-operational
            </div>
            <h1 className="text-4xl font-bold text-forest leading-tight mb-5">
              Empowering Farmers.<br />
              Transforming East Africa.
            </h1>
            <p className="text-lg text-textmuted mb-7 max-w-xl leading-relaxed">
              Farm Lift International is an international agricultural development organisation focused on farmer empowerment, agricultural education, innovation, sustainable agriculture, financial inclusion, and market access across East Africa.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/about"
                className="inline-flex items-center gap-2 bg-forest text-white px-6 py-3 rounded-md font-semibold hover:bg-agri transition-colors"
              >
                About the Organisation
              </a>
              <a
                href="/programmes"
                className="inline-flex items-center gap-2 border-2 border-gold text-golddark px-6 py-3 rounded-md font-semibold hover:bg-cream transition-colors"
              >
                Initial Programmes
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Mission &amp; Vision</div>
            <h2 className="text-2xl font-bold text-forest mb-3">Our Purpose</h2>
            <p className="text-textmuted">Guiding ambitions for agricultural development across East Africa.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#9998;</div>
              <h3 className="font-bold text-forest mb-2">Mission</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                To empower farmers and strengthen agricultural communities through sustainable agricultural development, education, innovation, access to resources and strategic partnerships.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#127775;</div>
              <h3 className="font-bold text-forest mb-2">Vision</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                A prosperous East Africa where farmers have the knowledge, resources, opportunities and support necessary to build productive, sustainable and resilient agricultural communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-warmcream">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Core Areas of Focus</div>
            <h2 className="text-2xl font-bold text-forest mb-3">Development Priorities</h2>
            <p className="text-textmuted">Planned programme areas, to be pursued as resources and partnerships are secured.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#127969;</div>
              <h3 className="font-bold text-forest mb-2">Farmer Empowerment</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                Practical resources, training, agricultural support and community development initiatives for smallholder farmers.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#128222;</div>
              <h3 className="font-bold text-forest mb-2">Agricultural Education</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                Agricultural knowledge, practical training, research, skills development and modern farming education.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#128187;</div>
              <h3 className="font-bold text-forest mb-2">Agricultural Innovation</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                Appropriate technology, digital agriculture, research partnerships and modern agricultural solutions.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#127793;</div>
              <h3 className="font-bold text-forest mb-2">Sustainable Agriculture</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                Climate-smart agriculture, soil conservation, water management, environmental sustainability and resilient farming practices.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#128184;</div>
              <h3 className="font-bold text-forest mb-2">Agricultural Finance</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                Financial inclusion, agricultural enterprise development and improved access to appropriate financial services.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-warmcream text-agri text-xl mb-4">&#127359;</div>
              <h3 className="font-bold text-forest mb-2">Markets &amp; Value Addition</h3>
              <p className="text-textmuted text-sm leading-relaxed">
                Stronger agricultural value chains, market access, post-harvest loss reduction, processing opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Who We Serve</div>
            <h2 className="text-2xl font-bold text-forest mb-3">Target Audiences</h2>
            <p className="text-textmuted">Communities and partners the organisation intends to engage.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">Smallholder Farmers</h3>
              <p className="text-textmuted text-sm leading-relaxed">Farming communities across the East African region.</p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">Donors &amp; Foundations</h3>
              <p className="text-textmuted text-sm leading-relaxed">International donors and philanthropic foundations.</p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">Governments &amp; Agencies</h3>
              <p className="text-textmuted text-sm leading-relaxed">Governments and development agencies.</p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">Research Institutions</h3>
              <p className="text-textmuted text-sm leading-relaxed">Agricultural research institutions and universities.</p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">Cooperatives</h3>
              <p className="text-textmuted text-sm leading-relaxed">Agricultural cooperatives and community organisations.</p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">Youth &amp; Women</h3>
              <p className="text-textmuted text-sm leading-relaxed">Youth and women participating in agriculture.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-forest py-12 px-6">
        <div className="container mx-auto max-w-3xl">
          <h4 className="text-xs font-bold text-gold uppercase tracking-wider mb-4">Information Integrity</h4>
          <p className="text-warmcream/90 text-sm leading-relaxed">
            Farm Lift International is in a pre-operational stage of development. Blaine, Minnesota is a proposed headquarters location, not proof of an established legal or operational office. No registration status, tax-exempt status, founders, board members, employees, partnerships, offices, donors, beneficiaries, programme achievements or impact statistics are claimed. All programmes described are future ambitions, subject to verification, resourcing and partnership.
          </p>
        </div>
      </section>
    </div>
  );
}

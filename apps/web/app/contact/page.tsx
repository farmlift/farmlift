export default function Contact() {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Contact</div>
            <h2 className="text-2xl font-bold text-forest mb-3">Get in Touch</h2>
            <p className="text-textmuted">
              Farm Lift International is pre-operational. No offices or staff are currently in place.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-3">Proposed Headquarters</h3>
              <p className="text-textmuted text-sm mb-4">
                Blaine, Minnesota, United States — a proposed location, not an established office.
              </p>
              <h3 className="font-bold text-forest mb-3">General Enquiries</h3>
              <p className="text-textmuted text-sm">
                Use the contact form below. This channel is monitored as capacity allows.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <div className="contact-notice">
                <h2 className="text-lg font-bold text-forest mb-3">Contact channels are not yet published</h2>
                <p className="text-textmuted text-sm">
                  Farm Lift International is pre-operational. Telephone, email and office contact details will be published once the organisation is established and operational.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-forest mt-12 py-6 px-6 rounded-lg">
            <h4 className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Information Integrity</h4>
            <p className="text-warmcream/90 text-sm leading-relaxed">
              No phone number, email address or physical office is published because no established office or staff exist. Blaine, Minnesota is a proposed headquarters location only. Submissions via this form do not establish any operational presence.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

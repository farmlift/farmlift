export default function Donate() {
  return (
    <div className="flex flex-col flex-1">
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-12">
            <div className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Donate</div>
            <h2 className="text-2xl font-bold text-forest mb-3">Support Farm Lift International</h2>
            <p className="text-textmuted text-sm leading-relaxed">
              Farm Lift International is pre-operational. Donation channels will be published once the organisation is established and operational.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">One-time donation</h3>
              <p className="text-textmuted text-sm mb-4">
                Make a single contribution to support farmer empowerment, agricultural education, and sustainable agriculture programmes across East Africa.
              </p>
              <button
                disabled
                className="w-full py-3 border border-border rounded-md bg-gray-100 text-textmuted font-semibold cursor-not-allowed hover:bg-gray-100 transition-colors"
              >
                Continue to secure checkout
              </button>
              <p className="mt-2 text-[0.8rem] text-textmuted italic">
                Payment provider not yet connected. This button will activate once NardoPay integration is complete.
              </p>
            </div>
            <div className="border border-border rounded-lg p-6 bg-white shadow-sm">
              <h3 className="font-bold text-forest mb-2">Recurring donation</h3>
              <p className="text-textmuted text-sm mb-4">
                Set up a recurring contribution to provide sustained support for agricultural development programmes. Frequency and amount to be confirmed when the donation platform is live.
              </p>
              <button
                disabled
                className="w-full py-3 border border-border rounded-md bg-gray-100 text-textmuted font-semibold cursor-not-allowed hover:bg-gray-100 transition-colors"
              >
                Continue to secure checkout
              </button>
              <p className="mt-2 text-[0.8rem] text-textmuted italic">
                Payment provider not yet connected. This button will activate once NardoPay integration is complete.
              </p>
            </div>
          </div>

          <div className="bg-warmcream border border-border rounded-lg p-6">
            <h4 className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Information Integrity</h4>
            <p className="text-textmuted text-sm leading-relaxed">
              No donation platform is currently operational. No donation amounts, payment methods, or donor records exist. All fundraising capabilities are future ambitions subject to verification and partnership.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

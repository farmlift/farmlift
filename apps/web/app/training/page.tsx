export default function Training() {
  const products = [
    {
      name: "[Product name]",
      price: "[Price]",
      description: "[Description]",
    },
    {
      name: "[Product name]",
      price: "[Price]",
      description: "[Description]",
    },
    {
      name: "[Product name]",
      price: "[Price]",
      description: "[Description]",
    },
  ];

  return (
    <div className="flex flex-col flex-1">
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-3xl">
            <div className="text-center mb-12">
            <div className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Training Materials</div>
            <h2 className="text-2xl font-bold text-forest mb-3">Training Materials</h2>
            <p className="text-textmuted text-sm leading-relaxed">
              Training materials and agricultural education resources will be made available as programmes are developed and implemented.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {products.map((product, idx) => (
              <div key={idx} className="border border-border rounded-lg p-6 bg-white shadow-sm flex flex-col">
                <h3 className="font-bold text-forest mb-2">{product.name}</h3>
                <p className="text-textmuted text-sm mb-4 flex-1">{product.description}</p>
                <div className="mt-auto pt-4 border-t border-border">
                  <div className="text-sm font-semibold text-textdark mb-2">{product.price}</div>
                  <button
                    disabled
                    className="w-full py-2 border border-border rounded-md bg-gray-100 text-textmuted font-semibold cursor-not-allowed hover:bg-gray-100 transition-colors"
                  >
                    Buy
                  </button>
                  <p className="mt-2 text-[0.8rem] text-textmuted italic">
                    Payment provider not yet connected. This button will activate once NardoPay integration is complete.
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-warmcream border border-border rounded-lg p-6 mt-12">
            <h4 className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Information Integrity</h4>
            <p className="text-textmuted text-sm leading-relaxed">
              No training materials are currently available for purchase. No products, prices, or descriptions exist. All training material offerings are future ambitions subject to verification and partnership.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

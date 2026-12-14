import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-forest text-warmcream mt-auto py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="text-lg font-bold text-white tracking-tight mb-2">Farm Lift International</div>
            <div className="text-xs font-semibold text-gold uppercase tracking-wider mb-3">Agricultural Development NGO</div>
            <p className="text-sm text-warmcream/80 max-w-xs leading-relaxed">
              Empowering Farmers. Transforming East Africa.
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-gold uppercase tracking-wider mb-4">Site</h2>
            <ul className="space-y-2 text-sm text-warmcream/80">
              <li><Link href="/" className="hover:text-gold transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-gold transition-colors">About</Link></li>
              <li><Link href="/programmes" className="hover:text-gold transition-colors">Programmes</Link></li>
              <li><Link href="/regions" className="hover:text-gold transition-colors">Regions</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold text-gold uppercase tracking-wider mb-4">Status</h2>
            <ul className="space-y-2 text-sm text-warmcream/80">
              <li>Pre-operational</li>
              <li>Planned programmes</li>
              <li>No active operations</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-golddark/30 pt-8 text-center text-xs text-warmcream/80">
          Farm Lift International &bull; Pre-operational stage &bull; All organisational claims are proposed or future ambitions, not established facts.
        </div>
      </div>
    </footer>
  );
}

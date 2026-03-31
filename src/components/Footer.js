export default function Footer() {
  return (
    <footer className="bg-eco-dark text-white/90 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-10 h-10 bg-eco-green rounded-xl flex items-center justify-center text-white font-bold text-xl">
            E
          </div>
          <span className="font-heading font-semibold text-xl">EcoStep</span>
        </div>

        <p className="max-w-2xl mx-auto mb-6 opacity-80">
          Simple actions. Measurable change. A healthier planet — one step at a time.
        </p>

        <p className="text-sm opacity-70">
          © {new Date().getFullYear()} EcoStep — Supporting UN SDG 13: Climate Action
        </p>
      </div>
    </footer>
  );
}
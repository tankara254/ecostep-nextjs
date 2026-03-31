const impact = [
  { value: "128,400", label: "Tons CO₂ Reduced" },
  { value: "47,300", label: "Active Users" },
  { value: "19,200", label: "Trees Planted" },
  { value: "4.2★", label: "Average Rating" },
];

export default function Impact() {
  return (
    <section className="py-20 lg:py-28 bg-eco-beige/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-16 text-eco-dark">
          Collective <span className="text-eco-green">Impact</span>
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
          {impact.map((item, i) => (
            <div key={i} className="space-y-3">
              <div className="text-5xl lg:text-6xl font-heading font-bold text-eco-green">
                {item.value}
              </div>
              <div className="text-lg lg:text-xl text-eco-dark/80">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
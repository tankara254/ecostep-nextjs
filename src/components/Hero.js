import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-eco-cream via-eco-beige to-eco-sage/20 overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_70%_30%,#34D399_0%,transparent_60%)]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading font-bold mb-6 text-eco-dark">
          EcoStep
        </h1>
        <p className="text-xl sm:text-2xl lg:text-3xl max-w-4xl mx-auto mb-10 text-eco-dark/90">
          Small steps. Big change.<br/>Track, reduce, and celebrate your climate impact.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Button size="lg">Start Your Journey Free</Button>
          <Button variant="outline" size="lg">See How It Works</Button>
        </div>
      </div>
    </section>
  );
}
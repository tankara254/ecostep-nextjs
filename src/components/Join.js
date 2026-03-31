import Button from '@/components/ui/Button';

export default function Join() {
  return (
    <section id="join" className="py-20 lg:py-28 bg-gradient-to-br from-eco-sage/20 to-eco-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold mb-6 text-eco-dark">
          Take Your First EcoStep Today
        </h2>
        <p className="text-xl lg:text-2xl max-w-3xl mx-auto mb-10 text-eco-dark/90">
          Join thousands already reducing their footprint — one mindful choice at a time.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Button size="lg">Create Free Account</Button>
          <Button variant="outline" size="lg">Explore Challenges</Button>
        </div>
      </div>
    </section>
  );
}
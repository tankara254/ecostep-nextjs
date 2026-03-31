import { Leaf, Footprints, Heart, Trophy } from 'lucide-react';

const steps = [
  { icon: Leaf, title: "Daily Eco Actions", desc: "Log transport, food, energy & waste choices" },
  { icon: Footprints, title: "Personal Carbon Tracker", desc: "See your footprint trend in real time" },
  { icon: Heart, title: "Community Challenges", desc: "Join group goals & leaderboards" },
  { icon: Trophy, title: "Rewards & Offsets", desc: "Earn badges + plant real trees" },
];

export default function How() {
  return (
    <section id="how" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl lg:text-5xl font-heading font-bold text-center mb-16 text-eco-dark">
          How <span className="text-eco-green">EcoStep</span> Works
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {steps.map((step, i) => (
            <div
              key={i}
              className="bg-eco-beige rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-eco-sage/30 hover:-translate-y-2"
            >
              <div className="w-14 h-14 bg-eco-sage/20 rounded-xl flex items-center justify-center mb-6">
                <step.icon className="w-8 h-8 text-eco-green" />
              </div>
              <h3 className="text-xl lg:text-2xl font-heading font-semibold mb-4 text-eco-dark">
                {step.title}
              </h3>
              <p className="text-eco-dark/80 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
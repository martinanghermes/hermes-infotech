import { Reveal, Stagger, StaggerItem } from '../components/Reveal';
import { pillars } from '../data/content';
import { Sparkles } from 'lucide-react';

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad relative overflow-hidden">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <Sparkles className="w-4 h-4 accent-text" />
            <span className="text-sm font-medium">Why Choose Us</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Our <span className="accent-text">4 Pillars</span> of Excellence
          </h2>
          <p className="mt-4 text-navy-500/60 dark:text-navy-100/60 max-w-2xl mx-auto">
            What sets Hermes Infotech apart is our commitment to delivering real-world experience,
            and a value-driven approach to every project.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <StaggerItem key={pillar.title}>
                <div className="group h-full glass-card rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-accent-blue/10">
                  <div className="relative mb-5">
                    <div className="w-14 h-14 rounded-xl accent-bg flex items-center justify-center shadow-lg shadow-accent-blue/30 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 text-3xl font-display font-extrabold text-navy-500/10 dark:text-white/10 select-none">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg mb-3">{pillar.title}</h3>
                  <p className="text-sm text-navy-500/60 dark:text-navy-100/60 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

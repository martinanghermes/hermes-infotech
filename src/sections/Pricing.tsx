import { Reveal, Stagger, StaggerItem } from '../components/Reveal';
import { pricingModels } from '../data/content';
import { Wallet } from 'lucide-react';

export function Pricing() {
  return (
    <section id="pricing" className="section-pad relative overflow-hidden bg-navy-50/50 dark:bg-navy-800/30">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <Wallet className="w-4 h-4 accent-text" />
            <span className="text-sm font-medium">Pricing</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Flexible <span className="accent-text">Pricing Options</span>
          </h2>
          <p className="mt-4 text-navy-500/60 dark:text-navy-100/60 max-w-2xl mx-auto">
            Choose the engagement model that best fits your project needs and budget.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pricingModels.map((model) => {
            const Icon = model.icon;
            return (
              <StaggerItem key={model.title}>
                <div className="group h-full glass-card rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-accent-purple/10 relative overflow-hidden">
                  {/* Hover gradient line */}
                  <div className="absolute top-0 left-0 right-0 h-1 accent-bg opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="w-14 h-14 rounded-xl bg-accent-gradient-soft flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 accent-text" />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-3">{model.title}</h3>
                  <p className="text-sm text-navy-500/60 dark:text-navy-100/60 leading-relaxed">
                    {model.description}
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

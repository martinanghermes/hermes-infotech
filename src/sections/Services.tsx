import { Reveal, Stagger, StaggerItem } from '../components/Reveal';
import { services } from '../data/content';
import { Layers } from 'lucide-react';

export function Services() {
  return (
    <section id="services" className="section-pad relative overflow-hidden bg-navy-50/50 dark:bg-navy-800/30">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <Layers className="w-4 h-4 accent-text" />
            <span className="text-sm font-medium">Our Services</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Comprehensive <span className="accent-text">IT Services</span>
          </h2>
          <p className="mt-4 text-navy-500/60 dark:text-navy-100/60 max-w-2xl mx-auto">
            From web and mobile development to cloud and IoT, we cover the full spectrum of IT services.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.title}>
                <div className="group h-full glass-card rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-accent-blue/10 relative overflow-hidden">
                  {/* Background glow on hover */}
                  <div className="absolute -top-12 -right-12 w-32 h-32 bg-accent-gradient-soft rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative">
                    <div className="w-14 h-14 rounded-xl accent-bg flex items-center justify-center shadow-lg shadow-accent-blue/30 group-hover:scale-110 group-hover:rotate-6 transition-transform mb-5">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-lg mb-3">{service.title}</h3>
                    <p className="text-sm text-navy-500/60 dark:text-navy-100/60 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

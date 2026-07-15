import { Reveal, Stagger, StaggerItem } from '../components/Reveal';
import { solutions } from '../data/content';
import { Lightbulb } from 'lucide-react';

export function Solutions() {
  return (
    <section id="solutions" className="section-pad relative overflow-hidden">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <Lightbulb className="w-4 h-4 accent-text" />
            <span className="text-sm font-medium">Our Solutions</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Ready-to-Use <span className="accent-text">Solutions</span>
          </h2>
          <p className="mt-4 text-navy-500/60 dark:text-navy-100/60 max-w-2xl mx-auto">
            Pre-built, customizable solutions to accelerate your digital transformation.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {solutions.map((solution) => {
            const Icon = solution.icon;
            return (
              <StaggerItem key={solution.title}>
                <div className="group h-full relative rounded-2xl overflow-hidden hover:-translate-y-2 transition-all duration-300">
                  {/* Gradient background card */}
                  <div className="absolute inset-0 accent-bg opacity-90 group-hover:opacity-100 transition-opacity" />
                  {/* Decorative shapes */}
                  <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/10 group-hover:scale-150 transition-transform duration-500" />
                  <div className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-white/5 group-hover:scale-150 transition-transform duration-500" />

                  <div className="relative p-6 h-full flex flex-col">
                    <div className="w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <h3 className="font-display font-bold text-lg mb-3 text-white">{solution.title}</h3>
                    <p className="text-sm text-white/80 leading-relaxed flex-grow">
                      {solution.description}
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

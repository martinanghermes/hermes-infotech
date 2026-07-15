import { Reveal } from '../components/Reveal';
import { processSteps } from '../data/content';
import { Workflow } from 'lucide-react';

export function Process() {
  return (
    <section id="process" className="section-pad relative overflow-hidden">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <Workflow className="w-4 h-4 accent-text" />
            <span className="text-sm font-medium">Our Process</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            We Do It Together <span className="accent-text">as a Team</span>
          </h2>
          <p className="mt-4 text-navy-500/60 dark:text-navy-100/60 max-w-2xl mx-auto">
            Our software development process follows a proven 5-step methodology to ensure quality at every stage.
          </p>
        </Reveal>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting line */}
          <div className="absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-blue via-accent-purple to-accent-blue opacity-30" />

          <div className="grid grid-cols-5 gap-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.15} className="relative">
                {/* Node */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-24 h-24 rounded-full glass-card flex items-center justify-center group hover:scale-110 transition-transform">
                    <span className="font-display font-extrabold text-3xl accent-text">{step.step}</span>
                    {/* Pulse ring */}
                    <div className="absolute inset-0 rounded-full accent-bg opacity-0 group-hover:opacity-20 group-hover:scale-125 transition-all" />
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="font-display font-bold text-base mb-2">{step.title}</h3>
                  <p className="text-xs text-navy-500/60 dark:text-navy-100/60 leading-relaxed px-2">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="lg:hidden relative pl-8">
          {/* Vertical line */}
          <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-blue via-accent-purple to-accent-blue opacity-30" />

          <div className="flex flex-col gap-8">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.1}>
                <div className="relative">
                  {/* Node */}
                  <div className="absolute -left-8 top-0 w-6 h-6 rounded-full accent-bg flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-accent-blue/30">
                    {step.step}
                  </div>
                  <div className="glass-card rounded-xl p-4 ml-2">
                    <h3 className="font-display font-bold text-base mb-2">{step.title}</h3>
                    <p className="text-sm text-navy-500/60 dark:text-navy-100/60 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { Reveal, Stagger, StaggerItem } from '../components/Reveal';
import { mobileOptClients, webDevClients, clientGradients } from '../data/content';
import { Briefcase, Smartphone, Globe } from 'lucide-react';

export function Portfolio() {
  return (
    <section id="portfolio" className="section-pad relative overflow-hidden">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <Briefcase className="w-4 h-4 accent-text" />
            <span className="text-sm font-medium">Portfolio</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Our <span className="accent-text">Client Portfolio</span>
          </h2>
          <p className="mt-4 text-navy-500/60 dark:text-navy-100/60 max-w-2xl mx-auto">
            We've partnered with leading brands across industries to deliver outstanding digital solutions.
          </p>
        </Reveal>

        {/* Mobile App Optimization Clients */}
        <Reveal delay={0.1} className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg accent-bg flex items-center justify-center">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl">
              Mobile App Optimization Clients
            </h3>
          </div>
          <Stagger className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {mobileOptClients.map((client, i) => (
              <StaggerItem key={client}>
                {/* TODO: Replace this placeholder block with actual client logo image.
                    Use: <img src="/logos/{client}.png" alt={client} className="w-full h-full object-contain" /> */}
                <div className={`aspect-square rounded-xl bg-gradient-to-br ${clientGradients[i % clientGradients.length]} flex items-center justify-center p-3 hover:scale-105 hover:shadow-lg transition-all cursor-default`}>
                  <span className="text-white font-display font-bold text-xs sm:text-sm text-center leading-tight">
                    {client}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>

        {/* Web Development Clients */}
        <Reveal delay={0.15}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg accent-bg flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl">
              Web Development Clients
            </h3>
          </div>
          <Stagger className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {webDevClients.map((client, i) => (
              <StaggerItem key={client}>
                {/* TODO: Replace this placeholder block with actual client logo image.
                    Use: <img src="/logos/{client}.png" alt={client} className="w-full h-full object-contain" /> */}
                <div className={`aspect-[4/3] rounded-xl bg-gradient-to-br ${clientGradients[i % clientGradients.length]} flex items-center justify-center p-3 hover:scale-105 hover:shadow-lg transition-all cursor-default`}>
                  <span className="text-white font-display font-bold text-xs sm:text-sm text-center leading-tight">
                    {client}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Reveal>
      </div>
    </section>
  );
}

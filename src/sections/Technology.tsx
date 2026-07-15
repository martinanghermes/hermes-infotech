import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from '../components/Reveal';
import { techCategories } from '../data/content';
import { Cpu, Smartphone, Cloud, Globe, Database, Code2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const categoryIcons: Record<string, LucideIcon> = {
  Mobile: Smartphone,
  'Programming Languages': Code2,
  Cloud: Cloud,
  Web: Globe,
  Database: Database,
};

export function Technology() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="technology" className="section-pad relative overflow-hidden bg-navy-50/50 dark:bg-navy-800/30">
      <div className="container-max">
        <Reveal className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <Cpu className="w-4 h-4 accent-text" />
            <span className="text-sm font-medium">Technology Expertise</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Our <span className="accent-text">Tech Stack</span>
          </h2>
          <p className="mt-4 text-navy-500/60 dark:text-navy-100/60 max-w-2xl mx-auto">
            We work with a wide range of technologies across mobile, web, cloud, and database platforms.
          </p>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10">
            {techCategories.map((cat, index) => {
              const Icon = categoryIcons[cat.name] || Cpu;
              return (
                <button
                  key={cat.name}
                  onClick={() => setActiveTab(index)}
                  className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    activeTab === index
                      ? 'accent-bg text-white shadow-lg shadow-accent-blue/30'
                      : 'glass hover:scale-105'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {cat.name}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {techCategories[activeTab].items.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass-card rounded-xl p-4 text-center hover:-translate-y-1 hover:shadow-lg hover:shadow-accent-blue/10 transition-all group cursor-default"
                >
                  <div className="w-10 h-10 mx-auto mb-3 rounded-lg bg-accent-gradient-soft flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-sm font-bold accent-text">{item.charAt(0)}</span>
                  </div>
                  <span className="text-sm font-medium text-navy-500/80 dark:text-navy-100/80">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

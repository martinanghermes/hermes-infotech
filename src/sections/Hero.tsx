import { motion } from 'framer-motion';
import { ArrowRight, Mail, Hexagon, Triangle, Square, Circle, Box } from 'lucide-react';

export function Hero() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-12"
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-blue/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-purple/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-gradient-soft rounded-full blur-3xl" />
      </div>

      <div className="container-max section-pad !py-12 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left: Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-medium">Singapore Based IT Services Company</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-tight tracking-tight"
          >
            Singapore's Trusted{' '}
            <span className="accent-text">IT Services Partner</span>
            <br />
            <span className="text-2xl sm:text-3xl lg:text-4xl">Built by Industry Veterans</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 text-base sm:text-lg text-navy-500/70 dark:text-navy-100/70 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Hermes Infotech is a Singapore based IT Services company founded by a passionate team
            of experienced Industry Veterans. Our unique onsite-offshore model, hunger for
            excellence, reliability, and value-driven approach helps us grow rapidly as a leading
            IT partner.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <button
              onClick={() => scrollTo('#services')}
              className="group px-7 py-3.5 accent-bg text-white font-semibold rounded-xl shadow-lg shadow-accent-blue/30 hover:shadow-xl hover:shadow-accent-blue/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              Explore Our Services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo('#contact')}
              className="px-7 py-3.5 glass font-semibold rounded-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Contact Us
            </button>
          </motion.div>
        </motion.div>

        {/* Right: Animated floating geometric shapes / 3D-style globe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="relative h-[400px] sm:h-[500px] lg:h-[600px] flex items-center justify-center"
        >
          {/* Central rotating ring (globe feel) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full border-2 border-accent-blue/30"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full accent-bg shadow-lg shadow-accent-blue/50" />
          </motion.div>
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full border-2 border-dashed border-accent-purple/30"
          >
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 rounded-full bg-accent-purple shadow-lg shadow-accent-purple/50" />
          </motion.div>

          {/* Central glass sphere */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute w-40 h-40 sm:w-48 sm:h-48 rounded-full glass flex items-center justify-center shadow-2xl"
          >
            {/* TODO: Replace with your logo SVG or 3D globe image */}
            <Hexagon className="w-16 h-16 sm:w-20 sm:h-20 accent-bg text-white p-2 rounded-2xl" />
          </motion.div>

          {/* Floating geometric shapes */}
          <motion.div
            animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-8 right-8 sm:top-12 sm:right-16"
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 accent-bg rounded-2xl shadow-xl shadow-accent-blue/30 flex items-center justify-center">
              <Triangle className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute bottom-12 left-4 sm:left-12"
          >
            <div className="w-14 h-14 sm:w-18 sm:h-18 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl shadow-xl shadow-emerald-500/30 flex items-center justify-center">
              <Box className="w-7 h-7 text-white" />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -18, 0], x: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute top-1/2 -left-2 sm:left-4"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full shadow-xl shadow-amber-500/30 flex items-center justify-center">
              <Circle className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 15, 0], rotate: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
            className="absolute bottom-1/3 right-2 sm:right-8"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-rose-400 to-pink-600 rounded-lg shadow-xl shadow-rose-500/30 flex items-center justify-center">
              <Square className="w-7 h-7 text-white" />
            </div>
          </motion.div>

          {/* Small dots */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ y: [0, -15, 0], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
              className="absolute w-2 h-2 rounded-full accent-bg"
              style={{
                top: `${15 + i * 12}%`,
                left: `${10 + (i % 3) * 30}%`,
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-current/30 flex items-start justify-center p-1.5"
        >
          <div className="w-1 h-2 rounded-full accent-bg" />
        </motion.div>
      </motion.div>
    </section>
  );
}

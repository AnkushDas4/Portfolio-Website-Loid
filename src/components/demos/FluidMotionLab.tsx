import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { FluidSimulationCard } from './FluidSimulationCard';
import { AnimeStaggerGridCard } from './AnimeStaggerGridCard';
import { AnimeSvgMorphCard } from './AnimeSvgMorphCard';
import { GooeyMercuryCard } from './GooeyMercuryCard';

export const FluidMotionLab: React.FC = () => {
  return (
    <section
      id="motion-lab"
      className="pt-10 sm:pt-12 pb-4 sm:pb-6 relative w-full border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Physics & Motion</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Fluid &amp; Anime.js Lab
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm md:text-base mt-1 max-w-2xl">
            Real-time GPU Navier-Stokes fluid dynamics, Anime.js v5 staggered grid ripples, vector morphing, and SVG gooey metaball physics.
          </p>
        </div>

        {/* Featured Full-Width WebGL Fluid Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="mb-6 sm:mb-8"
        >
          <FluidSimulationCard />
        </motion.div>

        {/* 3-Column Interactive Physics & Anime.js Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}
          >
            <AnimeStaggerGridCard />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            <AnimeSvgMorphCard />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.15 }}
          >
            <GooeyMercuryCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FluidMotionLab;

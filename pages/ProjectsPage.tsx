
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { VISIBLE_PROJECTS, PROJECT_CATEGORIES } from '../constants';
import { Project } from '../types';
import Magnetic from '../components/Magnetic';
import FitText from '../components/FitText';

const EASE = [0.76, 0, 0.24, 1] as const;
const ALL = 'All Work';

const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.7, delay: index * 0.06, ease: EASE }}
    className="group"
  >
    <Link to={`/project/${project.id}`} className="hover-target flex flex-col gap-5">
      <div className="flex justify-between items-end px-1">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-30">{project.category}</span>
        <span className="text-[10px] font-bold opacity-20">#{project.number}</span>
      </div>

      <div className="relative overflow-hidden aspect-[16/10] rounded-2xl bg-neutral-200">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
      </div>

      <div className="px-1">
        <div className="flex items-center gap-3 mb-3">
          <h3 className="text-2xl md:text-3xl font-syne font-bold tracking-tight group-hover:translate-x-1 transition-transform duration-500">
            {project.title}
          </h3>
          <svg
            className="opacity-30 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-500"
            width="16" height="16" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
          >
            <path d="M1 11L11 1M11 1H1M11 1V11" stroke="black" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-3 py-1.5 border border-black/10 rounded-full text-[9px] uppercase tracking-[0.15em] text-black/50"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-sm text-black/50 font-light leading-relaxed max-w-md">
          {project.description}
        </p>

        <div className="flex items-center gap-3 mt-5 text-[10px] font-bold uppercase tracking-[0.25em] text-black/25">
          <span>{project.location}</span>
          <span className="w-1 h-1 rounded-full bg-black/20" />
          <span>{project.date}</span>
        </div>
      </div>
    </Link>
  </motion.div>
);

const ProjectsPage: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState(ALL);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Projects | Faraz Mahmood';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  const filters = useMemo(() => [ALL, ...PROJECT_CATEGORIES], []);

  const countFor = (filter: string) =>
    filter === ALL
      ? VISIBLE_PROJECTS.length
      : VISIBLE_PROJECTS.filter((p) => p.category === filter).length;

  const filteredProjects = useMemo(
    () =>
      activeFilter === ALL
        ? VISIBLE_PROJECTS
        : VISIBLE_PROJECTS.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  return (
    <div className="bg-[#e5e5e5] min-h-screen">
      {/* Header */}
      <section className="px-6 md:px-12 lg:px-24 pt-40 md:pt-60 pb-16 md:pb-24">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-y-10">
            <div className="md:col-span-8">
              <motion.h2
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, ease: EASE }}
                className="text-[10px] font-bold uppercase tracking-[0.6em] opacity-30 mb-8"
              >
                Selected Case Studies
              </motion.h2>
              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.2, ease: EASE }}
                  className="leading-[0.8]"
                >
                  <FitText className="font-syne font-bold tracking-tighter leading-[0.8]" maxVw={11} maxVwMobile={16}>
                    PROJECTS
                  </FitText>
                </motion.h1>
              </div>
            </div>
            <div className="md:col-span-4 md:text-right md:pb-4">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: EASE }}
                className="text-base md:text-lg font-medium max-w-[300px] md:ml-auto leading-tight opacity-40"
              >
                AI platforms, SaaS products, and web experiences shipped end to end.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 md:px-12 lg:px-24 pb-12">
        <div className="max-w-[1440px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
            className="flex flex-wrap gap-3 border-t border-black/10 pt-10"
          >
            {filters.map((filter) => (
              <Magnetic key={filter} >
                <button
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`hover-target px-5 py-2.5 border rounded-full text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 ${
                    activeFilter === filter
                      ? 'bg-black text-white border-black'
                      : 'border-black/15 text-black/50 hover:border-black hover:text-black'
                  }`}
                >
                  {filter} ({countFor(filter)})
                </button>
              </Magnetic>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-12 lg:px-24 pb-32">
        <div className="max-w-[1440px] mx-auto">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <p className="text-center py-24 text-lg text-black/40 font-light">
              Nothing in this category yet.
            </p>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#111111] px-6 md:px-12 lg:px-24 py-24 md:py-40 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: EASE }}
        >
          <h2 className="text-4xl md:text-6xl font-syne font-bold text-white mb-6 tracking-tight">
            Got something to build?
          </h2>
          <p className="text-base md:text-lg text-white/40 font-light mb-12 max-w-xl mx-auto">
            AI products, full-stack platforms, or the marketing engine that gets them seen.
          </p>
          <Magnetic>
            <Link
              to="/#contact"
              className="hover-target inline-flex items-center gap-4 bg-[#d9ff3f] text-black px-10 py-5 rounded-full text-sm font-bold uppercase tracking-widest hover:scale-105 transition-transform duration-300"
            >
              Start a Conversation
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M1 11L11 1M11 1H1M11 1V11" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </Magnetic>
        </motion.div>
      </section>
    </div>
  );
};

export default ProjectsPage;

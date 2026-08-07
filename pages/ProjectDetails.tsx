
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PROJECTS, VISIBLE_PROJECTS } from '../constants';
import { ProcessPhase } from '../types';
import Magnetic from '../components/Magnetic';
import FitText from '../components/FitText';

const EASE = [0.76, 0, 0.24, 1] as const;

const ProcessCard: React.FC<{ phase: ProcessPhase; index: number }> = ({ phase, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ delay: index * 0.15, duration: 0.8, ease: EASE }}
    className="relative rounded-3xl bg-white/[0.03] border border-white/10 overflow-hidden min-h-[300px] flex flex-col p-8 group hover:border-[#d9ff3f]/30 transition-colors duration-500"
  >
    <div className="flex items-center justify-between mb-auto">
      <span className="w-12 h-12 rounded-full border border-white/15 flex items-center justify-center text-xs font-bold text-white/60">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="text-sm font-medium text-white/40">{phase.hours}</span>
    </div>

    <h3 className="text-3xl md:text-4xl font-syne font-bold mt-8 mb-6 text-white">{phase.phase}</h3>

    <div className="flex flex-wrap gap-2">
      {phase.tasks.map((task) => (
        <span
          key={task}
          className="px-4 py-2 border border-white/10 rounded-full text-xs text-white/50 font-light"
        >
          {task}
        </span>
      ))}
    </div>
  </motion.div>
);

const SectionLabel: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <motion.h2
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className={`text-[10px] font-bold uppercase tracking-[0.6em] text-white/30 ${className}`}
  >
    {children}
  </motion.h2>
);

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Look up across every case study so a hidden one still resolves by direct URL,
  // but only ever advance to the ones that are actually listed.
  const project = PROJECTS.find((p) => p.id === id);
  const nextProject = project
    ? VISIBLE_PROJECTS[(VISIBLE_PROJECTS.findIndex((p) => p.id === id) + 1) % VISIBLE_PROJECTS.length]
    : null;

  useEffect(() => {
    if (!project) return;
    const previousTitle = document.title;
    document.title = `${project.title} | Faraz Mahmood`;
    return () => {
      document.title = previousTitle;
    };
  }, [project]);

  if (!project) {
    return (
      <section className="min-h-screen bg-[#111111] flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-syne font-bold text-white mb-6 tracking-tighter">
            Project Not Found
          </h1>
          <button
            onClick={() => navigate('/projects')}
            className="hover-target text-sm font-bold uppercase tracking-widest text-[#d9ff3f] border-b border-[#d9ff3f]/40 pb-1"
          >
            ← Back to Projects
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <div className="bg-[#111111] text-white overflow-x-hidden">
      <style>{`
        @keyframes marquee-fwd { from { transform: translate3d(0,0,0); } to { transform: translate3d(-50%,0,0); } }
        @keyframes marquee-rev { from { transform: translate3d(-50%,0,0); } to { transform: translate3d(0,0,0); } }
        .marquee-fwd { display:flex; width:max-content; animation: marquee-fwd 60s linear infinite; will-change:transform; }
        .marquee-rev { display:flex; width:max-content; animation: marquee-rev 60s linear infinite; will-change:transform; }
        .marquee-fwd:has(.marquee-card:hover), .marquee-rev:has(.marquee-card:hover) { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) {
          .marquee-fwd, .marquee-rev { animation: none; }
        }
      `}</style>

      {/* Title + Tags */}
      <section className="px-6 md:px-12 lg:px-20 pt-32 md:pt-52 pb-12 md:pb-20">
        <div className="max-w-[1600px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-8"
          >
            <Link
              to="/projects"
              className="hover-target text-[10px] font-bold uppercase tracking-[0.4em] text-white/30 hover:text-[#d9ff3f] transition-colors duration-300"
            >
              ← All Projects
            </Link>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, ease: EASE }}
              className="text-center leading-[0.85] pb-4"
            >
              <FitText
                className="font-syne font-bold leading-[0.85] tracking-tighter"
                maxVw={11}
                maxVwMobile={13}
              >
                {project.title}
              </FitText>
            </motion.h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap gap-3 justify-center mt-8 md:mt-12"
          >
            {project.tags.map((tag, index) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + index * 0.08, duration: 0.5, ease: EASE }}
                className="px-4 py-2 md:px-6 md:py-3 border border-white/15 rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium text-white/50"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 1, ease: EASE }}
        className="px-4 md:px-12 lg:px-20 pb-16 md:pb-28"
      >
        <div className="max-w-[1600px] mx-auto">
          <div className="relative w-full aspect-[4/3] md:aspect-[16/8] rounded-2xl md:rounded-3xl overflow-hidden bg-white/5">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </motion.section>

      {/* Overview */}
      <section className="px-6 md:px-12 lg:px-20 py-12 md:py-28">
        <div className="max-w-[1600px] mx-auto">
          <SectionLabel className="mb-8 md:mb-12">Project Overview</SectionLabel>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: EASE }}
            className="text-xl md:text-3xl lg:text-4xl leading-[1.45] font-light text-white/80 max-w-[1400px]"
          >
            {project.overview}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-white/10"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 block mb-2">Date</span>
              <span className="text-sm font-medium">{project.date}</span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 block mb-2">Location</span>
              <span className="text-sm font-medium">{project.location}</span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 block mb-2">Category</span>
              <span className="text-sm font-medium">{project.category}</span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/30 block mb-2">Case</span>
              <span className="text-sm font-medium">#{project.number}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Design Process */}
      <section className="px-6 md:px-12 lg:px-20 py-12 md:py-24">
        <div className="max-w-[1600px] mx-auto">
          <div className="text-center mb-12 md:mb-24">
            <SectionLabel className="mb-8">The Approach</SectionLabel>
            <div className="overflow-hidden">
              <motion.h3
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE }}
                className="leading-[0.85]"
              >
                <FitText className="font-syne font-bold tracking-tighter leading-[0.85]" maxVw={8} maxVwMobile={13}>
                  DESIGN PROCESS
                </FitText>
              </motion.h3>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 md:gap-10">
            {project.designProcess.map((phase, index) => (
              <ProcessCard key={phase.phase} phase={phase} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Initial Concepts */}
      <section className="py-16 md:py-32 overflow-hidden">
        <div className="px-6 md:px-12 lg:px-20 mb-10 md:mb-16">
          <SectionLabel>Initial Concepts</SectionLabel>
        </div>

        <div className="overflow-hidden mb-6">
          <div className="marquee-fwd">
            {[...project.concepts, ...project.concepts].map((concept, index) => (
              <div
                key={`fwd-${index}`}
                className="marquee-card relative shrink-0 w-[75vw] md:w-[420px] aspect-[16/10] rounded-xl overflow-hidden group mx-2 md:mx-3 bg-white/5"
              >
                <img
                  src={concept}
                  alt={`${project.title} concept ${(index % project.concepts.length) + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="marquee-rev">
            {[...project.concepts, ...project.concepts].reverse().map((concept, index) => (
              <div
                key={`rev-${index}`}
                className="marquee-card relative shrink-0 w-[75vw] md:w-[420px] aspect-[16/10] rounded-xl overflow-hidden group mx-2 md:mx-3 bg-white/5"
              >
                <img
                  src={concept}
                  alt={`${project.title} concept ${(index % project.concepts.length) + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            <SectionLabel className="mb-8 md:mb-12">The Challenge</SectionLabel>
            <p className="text-lg md:text-3xl lg:text-4xl leading-[1.45] font-light text-white/80 mb-12 md:mb-16">
              {project.challenge}
            </p>

            <Magnetic>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-target inline-flex items-center gap-3 px-8 py-4 border border-white/30 rounded-full text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#d9ff3f] hover:text-black hover:border-[#d9ff3f] transition-all duration-300"
              >
                View Live Experience
                <svg width="14" height="14" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M1 11L11 1M11 1H1M11 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24">
        {project.gallery.map((img, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.8, ease: EASE }}
            className="relative w-full aspect-video overflow-hidden bg-white/5"
          >
            <img
              src={img}
              alt={`${project.title} gallery ${index + 1}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </section>

      {/* Responsive */}
      {project.responsive.length > 0 && (
        <section className="py-16 md:py-32 overflow-hidden">
          <div className="px-6 md:px-12 lg:px-20 mb-10 md:mb-16">
            <SectionLabel>Responsive</SectionLabel>
          </div>

          <div className="overflow-hidden">
            <div className="marquee-fwd">
              {[...project.responsive, ...project.responsive].map((src, i) => (
                <div
                  key={i}
                  className="marquee-card relative shrink-0 w-[45vw] md:w-[260px] aspect-[9/16] rounded-xl overflow-hidden group mx-2 md:mx-3 bg-white/5"
                >
                  <img
                    src={src}
                    alt={`${project.title} mobile ${(i % project.responsive.length) + 1}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* The Impact */}
      <section className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: EASE }}
          >
            <SectionLabel className="mb-8 md:mb-12">The Impact</SectionLabel>
            <p className="text-lg md:text-3xl lg:text-4xl leading-[1.45] font-light text-white/80">
              {project.impact}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="px-6 md:px-12 lg:px-20 py-16 md:py-24">
        <div className="max-w-[1600px] mx-auto">
          <SectionLabel className="mb-8 md:mb-12">Tech Stack</SectionLabel>

          <div className="flex flex-wrap gap-3">
            {project.techStack.map((tech, index) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4, ease: EASE }}
                className="px-5 py-3 border border-white/15 rounded-full text-xs md:text-sm font-medium text-white/70 hover:border-[#d9ff3f]/40 hover:text-white transition-colors duration-300"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project */}
      {nextProject && (
        <section className="px-6 md:px-12 lg:px-20 pt-16 md:pt-32 pb-24 md:pb-40 border-t border-white/10">
          <div className="max-w-[1600px] mx-auto text-center">
            <SectionLabel className="mb-8">Next Project</SectionLabel>

            {/* Block, not inline-block: FitText measures this as its available width. */}
            <Link to={`/project/${nextProject.id}`} className="hover-target group block w-full">
              <div className="overflow-hidden">
                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: EASE }}
                  className="leading-[0.9] group-hover:text-[#d9ff3f] transition-colors duration-500"
                >
                  <FitText className="font-syne font-bold tracking-tighter leading-[0.9]" maxVw={8} maxVwMobile={13}>
                    {nextProject.title}
                  </FitText>
                </motion.h2>
              </div>

              <div className="mt-10 flex justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border border-white/30 flex items-center justify-center group-hover:border-[#d9ff3f] group-hover:rotate-45 transition-all duration-500">
                  <svg width="22" height="22" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M1 11L11 1M11 1H1M11 1V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default ProjectDetails;

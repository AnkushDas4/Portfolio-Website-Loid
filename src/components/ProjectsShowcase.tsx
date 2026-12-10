import React, { useState, useCallback } from 'react';
import { FolderGit2, ArrowUpRight, Github, Layers, Monitor, Network, Lock } from 'lucide-react';
import { PORTFOLIO_DATA, Project } from '../data/portfolioData';
import { GyroTiltCard } from './demos/GyroTiltCard';
import { ProjectModal, ProjectModalTab } from './ProjectModal';
import { TechDependencyGraphModal } from './TechDependencyGraphModal';
import { ProjectIcon } from './ProjectIcon';
import { sound } from '../utils/audio';
import { getExternalLinkProps } from '../utils/projectLinks';

export const ProjectsShowcase: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [initialTab, setInitialTab] = useState<ProjectModalTab>('architecture');
  const [graphOpen, setGraphOpen] = useState<boolean>(false);

  const openModal = useCallback((project: Project, tab: ProjectModalTab) => {
    setInitialTab(tab);
    setSelectedProject(project);
    sound.playClickSound();
  }, []);

  const handleCloseProject = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleCloseGraph = useCallback(() => {
    setGraphOpen(false);
  }, []);

  const handleInspectProjectFromGraph = useCallback((projectId: string) => {
    const found = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    setGraphOpen(false);
    if (found) {
      setInitialTab('architecture');
      setSelectedProject(found);
    }
  }, []);

  return (
    <section id="projects" className="pt-10 sm:pt-12 pb-4 sm:pb-6 relative w-full border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="w-full max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-8 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-400 mb-2">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>// 02. Selected Work</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Shipped Software
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm md:text-base mt-1">
              Tools, Android apps, and protocols I&apos;ve built and shipped — from mobile IDEs to multi-agent relays.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.playClickSound();
              setGraphOpen(true);
            }}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-[#0f121a] border border-slate-200/90 dark:border-slate-800 hover:border-blue-400/60 dark:hover:border-cyan-400/50 text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-cyan-400 text-xs sm:text-sm font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_4px_12px_rgba(37,99,235,0.08)] dark:hover:shadow-[0_4px_12px_rgba(34,211,238,0.08)] transition-[border-color,box-shadow,color,background-color] duration-200 cursor-pointer shrink-0 whitespace-nowrap min-h-[42px]"
          >
            <Network className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
            <span>Dependency Graph</span>
          </button>
        </div>

        {/* 2-Column Wide Grid for Modern Screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <div key={project.id} className="h-full flex">
              <GyroTiltCard
                maxTilt={5}
                className="group overflow-hidden h-full flex flex-col justify-between w-full"
              >
                <div className="relative p-5 sm:p-7 md:p-8 h-full flex flex-col justify-between">
                  {/* Faded Top-Corner Real Project Icon Watermark */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-3 -right-3 opacity-20 dark:opacity-20 group-hover:opacity-35 transition-opacity duration-300 -rotate-12 [mask-image:radial-gradient(circle_at_top_right,black_20%,transparent_76%)]"
                  >
                    <ProjectIcon
                      projectId={project.id}
                      projectName={project.name}
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl text-blue-600 dark:text-cyan-400"
                    />
                  </div>

                  <div className="relative z-10">
                    {/* Header & Direct Links */}
                    <div className="flex items-start justify-between gap-3 mb-2.5 sm:mb-3">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-baseline gap-2">
                        <span className="font-mono text-xs text-blue-600 dark:text-cyan-400 font-semibold">
                          [{String(idx + 1).padStart(2, '0')}]
                        </span>
                        <span>{project.name}</span>
                      </h3>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {project.isPrivateRepo ? (
                          <span
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-slate-100/90 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60"
                            title="Source repository is private"
                          >
                            <Lock className="w-3 h-3 shrink-0" />
                            <span>Private</span>
                          </span>
                        ) : (
                          <>
                            <a
                              {...getExternalLinkProps(project.githubUrl)}
                              onClick={() => sound.playClickSound()}
                              className="relative z-20 p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                              title="GitHub Repository"
                              aria-label="GitHub Repository"
                            >
                              <Github className="w-4 h-4" />
                            </a>

                            <a
                              {...getExternalLinkProps(project.url)}
                              onClick={() => sound.playClickSound()}
                              className="relative z-20 p-2 rounded-lg text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center cursor-pointer"
                              title="Live Demo / Website"
                              aria-label="Live Demo / Website"
                            >
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Tagline */}
                    <p className="text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2.5 sm:mb-3">
                      {project.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4 sm:mb-5">
                      {project.description}
                    </p>

                    {/* Key Highlights */}
                    <ul className="space-y-1.5 sm:space-y-2 mb-5 sm:mb-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      {project.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <span className="text-blue-500 font-bold shrink-0 leading-relaxed">•</span>
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Action Bar: Tech Tags + Preview & Architecture Triggers */}
                  <div className="relative z-10 pt-4 sm:pt-5 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 mt-auto">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[11px] sm:text-xs font-medium bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                      {/* Website Iframe Preview Trigger */}
                      <button
                        type="button"
                        onClick={() => openModal(project, 'preview')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-800/75 hover:bg-slate-100 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 text-xs font-semibold border border-slate-200/80 dark:border-slate-700/60 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer min-h-[36px]"
                      >
                        <Monitor className="w-3.5 h-3.5 shrink-0" />
                        <span>Preview</span>
                      </button>

                      {/* Architecture Deep Dive Trigger */}
                      <button
                        type="button"
                        onClick={() => openModal(project, 'architecture')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-400 text-xs font-bold border border-blue-200/80 dark:border-blue-800/50 transition-colors duration-200 cursor-pointer shadow-[0_2px_8px_rgba(0,0,0,0.04)] min-h-[36px]"
                      >
                        <Layers className="w-3.5 h-3.5 shrink-0" />
                        <span>Architecture</span>
                      </button>

                      {!project.isPrivateRepo && (
                        <a
                          {...getExternalLinkProps(project.url)}
                          onClick={() => sound.playClickSound()}
                          className="relative z-20 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 inline-flex items-center gap-1 px-2 py-1.5 rounded-lg hover:bg-white/75 dark:hover:bg-slate-800/75 transition-colors min-h-[36px] cursor-pointer"
                        >
                          <span>Visit</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </GyroTiltCard>
            </div>
          ))}
        </div>

        {/* Deep Dive Architecture & Live Website Iframe Preview Modal */}
        <ProjectModal
          project={selectedProject}
          initialTab={initialTab}
          onClose={handleCloseProject}
        />

        {/* Ecosystem Tech Stack Dependency Graph Modal */}
        <TechDependencyGraphModal
          open={graphOpen}
          onClose={handleCloseGraph}
          onInspectProject={handleInspectProjectFromGraph}
        />
      </div>
    </section>
  );
};

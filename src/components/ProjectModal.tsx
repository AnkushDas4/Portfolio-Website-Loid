import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Layers,
  ShieldCheck,
  Activity,
  GitBranch,
  ArrowUpRight,
  Github,
  ExternalLink,
  Monitor,
  Smartphone,
  RotateCw,
  Lock,
  Loader2,
} from 'lucide-react';
import { Project } from '../data/portfolioData';
import { ProjectIcon } from './ProjectIcon';
import { sound } from '../utils/audio';
import { getExternalLinkProps } from '../utils/projectLinks';

export type ProjectModalTab = 'architecture' | 'security' | 'benchmarks' | 'flow' | 'preview';

interface ProjectModalProps {
  project: Project | null;
  initialTab?: ProjectModalTab;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  initialTab = 'architecture',
  onClose,
}) => {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <ProjectModalDialog
          key={`${project.id}-${initialTab}`}
          project={project}
          initialTab={initialTab}
          onClose={onClose}
        />
      )}
    </AnimatePresence>,
    document.body
  );
};

interface ProjectModalDialogProps {
  project: Project;
  initialTab: ProjectModalTab;
  onClose: () => void;
}

const ProjectModalDialog: React.FC<ProjectModalDialogProps> = ({
  project,
  initialTab,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<ProjectModalTab>(initialTab);
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [previewKey, setPreviewKey] = useState<number>(0);
  const [iframeLoaded, setIframeLoaded] = useState<boolean>(false);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    setActiveTab(initialTab);
    setPreviewViewport('desktop');
    setIframeLoaded(false);
    setPreviewKey((k) => k + 1);
    sound.playActivateHum();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [project.id, initialTab]);

  const arch = project.architecture;
  const isPrivateRepo = Boolean(project.isPrivateRepo);
  const isGithubOnlyUrl = project.url.includes('github.com');

  const tabs: {
    id: ProjectModalTab;
    label: string;
    fullLabel: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'architecture', label: 'Stack', fullLabel: 'Stack & Layers', icon: Layers },
    { id: 'security', label: 'Security', fullLabel: 'Security Model', icon: ShieldCheck },
    { id: 'benchmarks', label: 'Metrics', fullLabel: 'Benchmarks', icon: Activity },
    { id: 'flow', label: 'Flow', fullLabel: 'Data Flow', icon: GitBranch },
    { id: 'preview', label: 'Preview', fullLabel: 'Live Preview', icon: Monitor },
  ];

  const handleReloadPreview = () => {
    sound.playClickSound();
    setIframeLoaded(false);
    setPreviewKey((k) => k + 1);
  };

  const liveLinkProps = getExternalLinkProps(project.url);
  const githubLinkProps = getExternalLinkProps(project.githubUrl);

  return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="fixed inset-0 z-[9990] flex flex-col justify-end sm:justify-center sm:items-center p-0 sm:p-4 md:p-6 overflow-hidden"
      >
        {/* Frosted Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => {
            sound.playClickSound();
            onCloseRef.current();
          }}
          className="fixed inset-0 z-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window: Native Bottom Sheet Drawer on Mobile, Centered Modal on Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 28 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 w-full max-w-4xl h-[90dvh] max-h-[90dvh] sm:h-auto sm:max-h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0c0f17] border-t sm:border border-slate-200 dark:border-slate-800 shadow-2xl shadow-blue-500/10 flex flex-col overflow-hidden"
        >
          {/* Mobile Sheet Handle */}
          <div className="sm:hidden w-full flex items-center justify-center pt-2.5 pb-1 shrink-0 bg-white dark:bg-[#0c0f17]">
            <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
          </div>

          {/* Modal Header: Fixed at top */}
          <div className="relative z-20 flex items-start justify-between p-3.5 sm:p-5 sm:px-8 bg-white/95 dark:bg-[#0c0f17]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shrink-0">
            <div className="pr-2 min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2 mb-1">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/50 shrink-0">
                  <ProjectIcon projectId={project.id} projectName={project.name} className="w-3.5 h-3.5 rounded-sm" />
                  <span>{activeTab === 'preview' ? 'Live Site' : 'Architecture'}</span>
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500 shrink-0">•</span>
                <span className="text-xs font-semibold text-slate-500 truncate">{project.name}</span>
              </div>
              <h2
                id="project-modal-title"
                className="text-lg sm:text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate"
              >
                {project.name}
              </h2>
              <p className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 mt-0.5 truncate">
                {project.tagline}
              </p>
            </div>

            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              {isPrivateRepo ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60 text-xs font-semibold">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Private Repo</span>
                </span>
              ) : (
                <>
                  <a
                    {...githubLinkProps}
                    onClick={() => sound.playClickSound()}
                    className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                    title="GitHub Repo"
                    aria-label="GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    {...liveLinkProps}
                    onClick={() => sound.playClickSound()}
                    className="p-2 rounded-xl text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors min-h-[36px] min-w-[36px] flex items-center justify-center"
                    title="Live Website"
                    aria-label="Live Website"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  sound.playClickSound();
                  onCloseRef.current();
                }}
                className="p-2 rounded-xl text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center ml-0.5"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Segmented Control 5-Column Grid Tabs */}
          <div className="relative z-20 p-2 sm:px-8 sm:py-2.5 bg-slate-50/70 dark:bg-[#0c0f17]/70 border-b border-slate-100 dark:border-slate-800/80 shrink-0">
            <div className="grid grid-cols-5 gap-1 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl" role="tablist">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      sound.playClickSound();
                      if (tab.id === 'preview' && activeTab !== 'preview') {
                        setIframeLoaded(false);
                      }
                      setActiveTab(tab.id);
                    }}
                    className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-1.5 sm:py-2 px-1 rounded-lg text-xs font-bold transition-colors cursor-pointer select-none min-h-[36px] ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/25'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="text-[10px] sm:text-xs truncate">
                      <span className="sm:hidden">{tab.label}</span>
                      <span className="hidden sm:inline">{tab.fullLabel}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Content Body: Independently Scrollable */}
          <div className="relative z-10 flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6 overscroll-contain">
            {/* Tab 1: Stack & Layers */}
            {activeTab === 'architecture' && arch?.layers && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 sm:space-y-4"
              >
                <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                  How It&apos;s Built
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  {arch.layers.map((layer, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-50 dark:bg-[#121622] border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 truncate">
                            {layer.name}
                          </span>
                          <span className="px-2 py-0.5 rounded text-[10px] sm:text-[11px] font-mono font-semibold bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0">
                            {layer.tech}
                          </span>
                        </div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">
                          {layer.role}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          {layer.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tab 2: Security Model */}
            {activeTab === 'security' && arch?.securitySpec && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 sm:space-y-4"
              >
                <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                  Security &amp; Privacy
                </div>
                <div className="space-y-2.5 sm:space-y-3">
                  {arch.securitySpec.map((sec, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-50 dark:bg-[#121622] border border-slate-200/80 dark:border-slate-800/80 flex items-start gap-3"
                    >
                      <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">
                          {sec.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {sec.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tab 3: Benchmarks */}
            {activeTab === 'benchmarks' && arch?.benchmarks && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 sm:space-y-4"
              >
                <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                  Measured Numbers
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  {arch.benchmarks.map((b, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-slate-50 dark:bg-[#121622] border border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between"
                    >
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-0.5">
                        {b.label}
                      </div>
                      <div className="text-xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-mono tracking-tight my-1">
                        {b.value}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">
                        {b.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tab 4: Data Flow */}
            {activeTab === 'flow' && arch?.dataFlow && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-3 sm:space-y-4"
              >
                <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                  How Data Moves
                </div>
                <div className="relative pl-6 sm:pl-8 space-y-3.5 sm:space-y-6 border-l-2 border-blue-500/30 ml-3 sm:ml-4">
                  {arch.dataFlow.map((step) => (
                    <div key={step.step} className="relative">
                      <div className="absolute -left-[35px] sm:-left-[43px] top-0.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-blue-600 text-white text-[10px] sm:text-xs font-bold flex items-center justify-center ring-4 ring-white dark:ring-[#0c0f17]">
                        {step.step}
                      </div>
                      <div className="p-3 sm:p-4 rounded-xl bg-slate-50 dark:bg-[#121622] border border-slate-200/80 dark:border-slate-800/80">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">
                          {step.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Tab 5: Live Website Iframe Preview */}
            {activeTab === 'preview' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400">
                    Website Preview
                  </div>

                  {!isGithubOnlyUrl && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          sound.playClickSound();
                          setPreviewViewport('desktop');
                        }}
                        className={`p-1.5 rounded-lg text-xs inline-flex items-center gap-1 transition-colors cursor-pointer ${
                          previewViewport === 'desktop'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                        title="Desktop viewport"
                        aria-label="Desktop viewport"
                      >
                        <Monitor className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Desktop</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          sound.playClickSound();
                          setPreviewViewport('mobile');
                        }}
                        className={`p-1.5 rounded-lg text-xs inline-flex items-center gap-1 transition-colors cursor-pointer ${
                          previewViewport === 'mobile'
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                        }`}
                        title="Mobile viewport"
                        aria-label="Mobile viewport"
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Mobile</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleReloadPreview}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                        title="Reload preview"
                        aria-label="Reload preview"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Browser Window Frame */}
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#090c12] overflow-hidden shadow-inner">
                  {/* Browser Chrome Bar */}
                  <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-50 dark:bg-[#121622] border-b border-slate-200 dark:border-slate-800">
                    <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    </div>

                    <div className="flex-1 min-w-0 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white dark:bg-[#0b0d13] border border-slate-200/80 dark:border-slate-800 text-[11px] font-mono text-slate-600 dark:text-slate-300">
                      <Lock className="w-3 h-3 text-emerald-500 shrink-0" />
                      <span className="truncate">
                        {isPrivateRepo ? 'private://github.com/repository' : project.url}
                      </span>
                    </div>

                    {!isPrivateRepo && (
                      <a
                        {...liveLinkProps}
                        onClick={() => sound.playClickSound()}
                        className="relative z-20 inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-colors shrink-0 cursor-pointer"
                      >
                        <span>Open</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  {/* Iframe Viewport, Private Repo Notice, or GitHub Fallback */}
                  {isPrivateRepo ? (
                    <div className="h-[340px] sm:h-[420px] flex flex-col items-center justify-center p-6 text-center space-y-3 bg-white dark:bg-[#0b0d13]">
                      <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/60">
                        <Lock className="w-7 h-7" />
                      </div>
                      <div className="space-y-1.5 max-w-sm">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          Private Source Repository
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          {project.name}&apos;s repository has been made private, so live preview and source browsing are disabled. Inspect the Architecture, Security, and Flow tabs for system details.
                        </p>
                      </div>
                    </div>
                  ) : isGithubOnlyUrl ? (
                    <div className="h-[340px] sm:h-[420px] flex flex-col items-center justify-center p-6 text-center space-y-3 bg-white dark:bg-[#0b0d13]">
                      <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200">
                        <Github className="w-7 h-7" />
                      </div>
                      <div className="space-y-1 max-w-sm">
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                          Source Repository Preview
                        </h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                          This project links directly to its GitHub repository, which blocks iframe embedding. Open it in a new tab to browse the codebase.
                        </p>
                      </div>
                      <a
                        {...liveLinkProps}
                        onClick={() => sound.playClickSound()}
                        className="relative z-20 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                      >
                        <span>Open Repository</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  ) : (
                    <div className="relative bg-slate-200/50 dark:bg-[#07090e] flex justify-center p-0 sm:p-2">
                      <div
                        className={`relative bg-white dark:bg-[#0b0d13] overflow-hidden transition-all duration-300 ${
                          previewViewport === 'mobile'
                            ? 'w-[375px] max-w-full rounded-xl border border-slate-300 dark:border-slate-700 shadow-lg'
                            : 'w-full rounded-lg'
                        } h-[360px] sm:h-[440px]`}
                      >
                        {!iframeLoaded && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-50/90 dark:bg-[#0b0d13]/90 z-10 pointer-events-none">
                            <Loader2 className="w-5 h-5 animate-spin text-blue-600 dark:text-blue-400" />
                            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                              Loading {project.name}...
                            </span>
                          </div>
                        )}
                        <iframe
                          key={`${project.id}-${previewKey}`}
                          src={project.url}
                          title={`${project.name} live website preview`}
                          onLoad={() => setIframeLoaded(true)}
                          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                          referrerPolicy="no-referrer-when-downgrade"
                          className="w-full h-full border-0 bg-white"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {!isGithubOnlyUrl && (
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
                    If a site doesn&apos;t render inside the frame due to browser X-Frame-Options policies, use{' '}
                    <a
                      {...liveLinkProps}
                      onClick={() => sound.playClickSound()}
                      className="text-blue-600 dark:text-blue-400 underline hover:no-underline cursor-pointer"
                    >
                      Open in New Tab
                    </a>
                    .
                  </p>
                )}
              </motion.div>
            )}
          </div>

          {/* Modal Fixed Footer with Action CTA */}
          <div className="relative z-20 p-3.5 sm:p-5 sm:px-8 bg-slate-50/95 dark:bg-[#0a0d14]/95 backdrop-blur-md border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-3 shrink-0">
            <div className="hidden sm:flex flex-wrap gap-1 max-w-[65%]">
              {project.tech.slice(0, 3).map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60"
                >
                  {t}
                </span>
              ))}
            </div>

            {isPrivateRepo ? (
              <span className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-bold min-h-[42px]">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>Private Source Repository</span>
              </span>
            ) : (
              <a
                {...liveLinkProps}
                onClick={() => sound.playClickSound()}
                className="relative z-30 w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-colors min-h-[42px] cursor-pointer"
              >
                <span>Open Live Site</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            )}
          </div>
        </motion.div>
      </div>
  );
};

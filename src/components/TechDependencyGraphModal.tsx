import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Network,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ArrowUpRight,
  Layers,
  GitMerge,
  ChevronRight,
  Move,
} from 'lucide-react';
import {
  GRAPH_NODES,
  GRAPH_EDGES,
  GraphNode,
  GraphDomain,
} from '../data/dependencyGraphData';
import { ProjectIcon } from './ProjectIcon';
import { sound } from '../utils/audio';

interface TechDependencyGraphModalProps {
  open: boolean;
  onClose: () => void;
  onInspectProject?: (projectId: string) => void;
}

const DOMAIN_COLORS: Record<
  Exclude<GraphDomain, 'all'>,
  {
    stroke: string;
    activeStroke: string;
    fillLight: string;
    fillDark: string;
    badge: string;
    dot: string;
    label: string;
  }
> = {
  web: {
    stroke: '#0ea5e9',
    activeStroke: '#22d3ee',
    fillLight: 'rgba(240, 249, 255, 0.92)',
    fillDark: 'rgba(12, 25, 42, 0.9)',
    badge: 'text-sky-600 dark:text-cyan-400 bg-sky-50 dark:bg-cyan-950/50 border-sky-200/80 dark:border-cyan-800/50',
    dot: 'bg-sky-500 dark:bg-cyan-400',
    label: 'Web & Edge',
  },
  mobile: {
    stroke: '#6366f1',
    activeStroke: '#818cf8',
    fillLight: 'rgba(238, 242, 255, 0.92)',
    fillDark: 'rgba(19, 22, 46, 0.9)',
    badge: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200/80 dark:border-indigo-800/50',
    dot: 'bg-indigo-500 dark:bg-indigo-400',
    label: 'Mobile & Native',
  },
  systems: {
    stroke: '#10b981',
    activeStroke: '#34d399',
    fillLight: 'rgba(236, 253, 245, 0.92)',
    fillDark: 'rgba(10, 31, 26, 0.9)',
    badge: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200/80 dark:border-emerald-800/50',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
    label: 'Systems & Crypto',
  },
};

const SVG_WIDTH = 1120;
const SVG_HEIGHT = 680;

export const TechDependencyGraphModal: React.FC<TechDependencyGraphModalProps> = ({
  open,
  onClose,
  onInspectProject,
}) => {
  const [domainFilter, setDomainFilter] = useState<GraphDomain>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  // Node positions (draggable)
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>(() =>
    Object.fromEntries(GRAPH_NODES.map((n) => [n.id, { x: n.x, y: n.y }]))
  );

  // Pan & Zoom state
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const svgRef = useRef<SVGSVGElement | null>(null);
  const dragStateRef = useRef<{
    type: 'node' | 'pan';
    nodeId?: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);
  const rafRef = useRef<number | null>(null);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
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
  }, [open]);

  const handleResetView = useCallback(() => {
    sound.playClickSound();
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setPositions(Object.fromEntries(GRAPH_NODES.map((n) => [n.id, { x: n.x, y: n.y }])));
  }, []);

  // Precompute adjacency and counts
  const nodeMap = useMemo(
    () => Object.fromEntries(GRAPH_NODES.map((n) => [n.id, n])),
    []
  );

  const connectionCountMap = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const edge of GRAPH_EDGES) {
      counts[edge.source] = (counts[edge.source] || 0) + 1;
      counts[edge.target] = (counts[edge.target] || 0) + 1;
    }
    return counts;
  }, []);

  const topHubNodes = useMemo(() => {
    return GRAPH_NODES.filter((n) => n.kind === 'tech')
      .sort((a, b) => (connectionCountMap[b.id] || 0) - (connectionCountMap[a.id] || 0))
      .slice(0, 6);
  }, [connectionCountMap]);

  const activeFocusId = hoveredNodeId ?? selectedNodeId;

  // Connected set for activeFocusId
  const activeNeighborSet = useMemo(() => {
    if (!activeFocusId) return null;
    const set = new Set<string>([activeFocusId]);
    for (const edge of GRAPH_EDGES) {
      if (edge.source === activeFocusId) set.add(edge.target);
      if (edge.target === activeFocusId) set.add(edge.source);
    }
    return set;
  }, [activeFocusId]);

  // Domain filter matching set
  const domainActiveSet = useMemo(() => {
    if (domainFilter === 'all') return null;
    const set = new Set<string>();
    for (const node of GRAPH_NODES) {
      if (node.domain === domainFilter) set.add(node.id);
    }
    for (const edge of GRAPH_EDGES) {
      const sNode = nodeMap[edge.source];
      const tNode = nodeMap[edge.target];
      if (sNode?.domain === domainFilter || tNode?.domain === domainFilter) {
        set.add(edge.source);
        set.add(edge.target);
      }
    }
    return set;
  }, [domainFilter, nodeMap]);

  // Selected Node details for Inspector
  const selectedNode: GraphNode | null = selectedNodeId ? nodeMap[selectedNodeId] ?? null : null;

  const selectedConnections = useMemo(() => {
    if (!selectedNode) return [];
    return GRAPH_EDGES.filter(
      (e) => e.source === selectedNode.id || e.target === selectedNode.id
    ).map((e) => {
      const otherId = e.source === selectedNode.id ? e.target : e.source;
      return {
        edge: e,
        node: nodeMap[otherId],
      };
    }).filter((item) => Boolean(item.node));
  }, [selectedNode, nodeMap]);

  // Shared-stack sibling projects when a project node is selected
  const sharedProjects = useMemo(() => {
    if (!selectedNode || selectedNode.kind !== 'project') return [];
    const myTechs = new Set(
      GRAPH_EDGES.filter((e) => e.source === selectedNode.id || e.target === selectedNode.id)
        .map((e) => (e.source === selectedNode.id ? e.target : e.source))
        .filter((id) => nodeMap[id]?.kind === 'tech')
    );

    return GRAPH_NODES.filter((n) => n.kind === 'project' && n.id !== selectedNode.id)
      .map((proj) => {
        const shared: string[] = [];
        for (const e of GRAPH_EDGES) {
          const other = e.source === proj.id ? e.target : e.target === proj.id ? e.source : null;
          if (other && myTechs.has(other)) {
            shared.push(nodeMap[other].label);
          }
        }
        return { project: proj, shared };
      })
      .filter((item) => item.shared.length > 0)
      .sort((a, b) => b.shared.length - a.shared.length);
  }, [selectedNode, nodeMap]);

  // Coordinate helper for pointer -> SVG units
  const getSvgDeltaScale = () => {
    if (!svgRef.current) return { sx: 1, sy: 1 };
    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return { sx: 1, sy: 1 };
    const viewW = SVG_WIDTH / zoom;
    const viewH = SVG_HEIGHT / zoom;
    return {
      sx: viewW / rect.width,
      sy: viewH / rect.height,
    };
  };

  const handleBackgroundPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    dragStateRef.current = {
      type: 'pan',
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: pan.x,
      origY: pan.y,
      moved: false,
    };
  };

  const handleNodePointerDown = (e: React.PointerEvent<SVGGElement>, nodeId: string) => {
    e.stopPropagation();
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const pos = positions[nodeId];
    if (!pos) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    dragStateRef.current = {
      type: 'node',
      nodeId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX: pos.x,
      origY: pos.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const drag = dragStateRef.current;
    if (!drag) return;
    const dxPx = e.clientX - drag.startClientX;
    const dyPx = e.clientY - drag.startClientY;
    if (!drag.moved && Math.hypot(dxPx, dyPx) > 4) {
      drag.moved = true;
    }
    if (!drag.moved) return;

    const { sx, sy } = getSvgDeltaScale();
    const dx = dxPx * sx;
    const dy = dyPx * sy;

    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      if (!dragStateRef.current) return;
      if (drag.type === 'pan') {
        setPan({
          x: Math.max(-360, Math.min(360, drag.origX - dx)),
          y: Math.max(-240, Math.min(240, drag.origY - dy)),
        });
      } else if (drag.type === 'node' && drag.nodeId) {
        const clampedX = Math.max(72, Math.min(SVG_WIDTH - 72, drag.origX + dx));
        const clampedY = Math.max(42, Math.min(SVG_HEIGHT - 42, drag.origY + dy));
        setPositions((prev) => ({
          ...prev,
          [drag.nodeId!]: { x: clampedX, y: clampedY },
        }));
      }
    });
  };

  const handlePointerUp = () => {
    const drag = dragStateRef.current;
    dragStateRef.current = null;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (drag && !drag.moved) {
      if (drag.type === 'node' && drag.nodeId) {
        sound.playClickSound();
        setSelectedNodeId((prev) => (prev === drag.nodeId ? null : drag.nodeId!));
      } else if (drag.type === 'pan') {
        setSelectedNodeId(null);
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.12 : -0.12;
    setZoom((z) => Number(Math.max(0.75, Math.min(1.85, z + delta)).toFixed(2)));
  };

  const viewBoxString = useMemo(() => {
    const w = SVG_WIDTH / zoom;
    const h = SVG_HEIGHT / zoom;
    const x = (SVG_WIDTH - w) / 2 + pan.x;
    const y = (SVG_HEIGHT - h) / 2 + pan.y;
    return `${x} ${y} ${w} ${h}`;
  }, [zoom, pan]);

  const projectCount = useMemo(() => GRAPH_NODES.filter((n) => n.kind === 'project').length, []);
  const techCount = useMemo(() => GRAPH_NODES.filter((n) => n.kind === 'tech').length, []);

  const modalNode = (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[9990] flex flex-col justify-end sm:justify-center sm:items-center p-0 sm:p-4 md:p-6 overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dependency-graph-title"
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

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.985 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-7xl h-[91dvh] sm:h-[88dvh] rounded-t-3xl sm:rounded-3xl bg-white/95 dark:bg-[#0c0f17]/95 backdrop-blur-xl border-t sm:border border-slate-200/90 dark:border-slate-800/90 ring-1 ring-inset ring-white/60 dark:ring-white/[0.06] shadow-2xl shadow-blue-500/10 flex flex-col overflow-hidden"
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden w-full flex items-center justify-center pt-2.5 pb-1 shrink-0">
              <div className="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
            </div>

            {/* Modal Header */}
            <div className="relative z-20 flex flex-col lg:flex-row lg:items-center justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 border-b border-slate-200/80 dark:border-slate-800/80 shrink-0">
              <div className="flex items-start justify-between gap-3 min-w-0">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-cyan-400 mb-0.5">
                    <Network className="w-3.5 h-3.5 shrink-0" />
                    <span>Sednium Architecture</span>
                  </div>
                  <h2
                    id="dependency-graph-title"
                    className="text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate"
                  >
                    Tech Stack Dependency Graph
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span>{projectCount} projects</span>
                    <span aria-hidden="true">·</span>
                    <span>{techCount} stack components</span>
                    <span aria-hidden="true">·</span>
                    <span>{GRAPH_EDGES.length} dependencies</span>
                  </p>
                </div>

                {/* Mobile Close Button */}
                <button
                  type="button"
                  onClick={() => {
                    sound.playClickSound();
                    onClose();
                  }}
                  className="lg:hidden p-2 rounded-xl text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center shrink-0"
                  aria-label="Close dependency graph"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Filter & Viewport Controls */}
              <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2 sm:gap-3">
                {/* Domain Filter Segmented Control */}
                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'web', label: 'Web & Edge' },
                      { id: 'mobile', label: 'Mobile' },
                      { id: 'systems', label: 'Systems & Crypto' },
                    ] as { id: GraphDomain; label: string }[]
                  ).map((item) => {
                    const isActive = domainFilter === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          sound.playClickSound();
                          setDomainFilter(item.id);
                        }}
                        className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap min-h-[32px] ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/25'
                            : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>

                {/* Zoom & Reset Controls */}
                <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClickSound();
                      setZoom((z) => Number(Math.max(0.75, z - 0.15).toFixed(2)));
                    }}
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center"
                    title="Zoom out"
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-1.5 text-[11px] font-mono font-semibold tabular-nums text-slate-600 dark:text-slate-300 min-w-[42px] text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      sound.playClickSound();
                      setZoom((z) => Number(Math.min(1.85, z + 0.15).toFixed(2)));
                    }}
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center"
                    title="Zoom in"
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleResetView}
                    className="p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center"
                    title="Reset graph layout & zoom"
                    aria-label="Reset graph layout and zoom"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Desktop Close Button */}
                <button
                  type="button"
                  onClick={() => {
                    sound.playClickSound();
                    onClose();
                  }}
                  className="hidden lg:flex p-2 rounded-xl text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[40px] min-w-[40px] items-center justify-center"
                  aria-label="Close dependency graph"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Body Split: Interactive Graph Canvas + Inspector Panel */}
            <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
              {/* Interactive SVG Canvas */}
              <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] bg-slate-50/70 dark:bg-[#07090f] overflow-hidden select-none">
                {/* Floating Hint Pill Bar */}
                <div className="pointer-events-none absolute top-3 left-3 z-10 hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-[#0f131d]/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 text-[11px] text-slate-600 dark:text-slate-300 shadow-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <Move className="w-3 h-3 text-blue-500 dark:text-cyan-400" />
                    <span>Drag nodes or pan canvas</span>
                  </span>
                  <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
                  <span>Click any node to trace dependencies</span>
                </div>

                {/* Floating Domain Legend */}
                <div className="pointer-events-none absolute bottom-3 left-3 z-10 flex flex-wrap items-center gap-3 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-[#0f131d]/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 text-[11px] text-slate-600 dark:text-slate-300 shadow-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-sky-500 dark:bg-cyan-400" />
                    <span>Web &amp; Edge</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                    <span>Mobile</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400" />
                    <span>Systems &amp; Crypto</span>
                  </span>
                </div>

                <svg
                  ref={svgRef}
                  viewBox={viewBoxString}
                  onPointerDown={handleBackgroundPointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  onWheel={handleWheel}
                  className="w-full h-full touch-none cursor-grab active:cursor-grabbing"
                >
                  <defs>
                    <pattern
                      id="dep-graph-grid"
                      width="32"
                      height="32"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 32 0 L 0 0 0 32"
                        fill="none"
                        stroke="currentColor"
                        className="text-slate-200/70 dark:text-slate-800/45"
                        strokeWidth="1"
                      />
                    </pattern>

                    <marker
                      id="arrow-project-link"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#10b981" />
                    </marker>
                  </defs>

                  {/* Architectural Grid Background */}
                  <rect
                    x={-400}
                    y={-300}
                    width={SVG_WIDTH + 800}
                    height={SVG_HEIGHT + 600}
                    fill="url(#dep-graph-grid)"
                  />

                  {/* Subtle Architectural Band Guides */}
                  <g className="pointer-events-none">
                    <line
                      x1="28"
                      y1="212"
                      x2={SVG_WIDTH - 28}
                      y2="212"
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800/80"
                      strokeDasharray="4 6"
                      strokeWidth="1"
                    />
                    <line
                      x1="28"
                      y1="452"
                      x2={SVG_WIDTH - 28}
                      y2="452"
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800/80"
                      strokeDasharray="4 6"
                      strokeWidth="1"
                    />
                    <text
                      x="28"
                      y="36"
                      className="fill-slate-400 dark:fill-slate-600 text-[10px] font-mono font-semibold tracking-widest uppercase"
                    >
                      Web, UI &amp; Edge Layer
                    </text>
                    <text
                      x="28"
                      y="236"
                      className="fill-slate-400 dark:fill-slate-600 text-[10px] font-mono font-semibold tracking-widest uppercase"
                    >
                      Sednium Projects
                    </text>
                    <text
                      x="28"
                      y="476"
                      className="fill-slate-400 dark:fill-slate-600 text-[10px] font-mono font-semibold tracking-widest uppercase"
                    >
                      Native, Systems &amp; Cryptography
                    </text>
                  </g>

                  {/* Dependency Edges */}
                  <g>
                    {GRAPH_EDGES.map((edge) => {
                      const sPos = positions[edge.source];
                      const tPos = positions[edge.target];
                      const sNode = nodeMap[edge.source];
                      const tNode = nodeMap[edge.target];
                      if (!sPos || !tPos || !sNode || !tNode) return null;

                      const isDirectlyActive =
                        activeFocusId !== null &&
                        (edge.source === activeFocusId || edge.target === activeFocusId);

                      const matchesDomain =
                        !domainActiveSet ||
                        (domainActiveSet.has(edge.source) &&
                          domainActiveSet.has(edge.target) &&
                          (sNode.domain === domainFilter || tNode.domain === domainFilter));

                      const isDimmed =
                        (activeFocusId !== null && !isDirectlyActive) ||
                        (activeFocusId === null && domainFilter !== 'all' && !matchesDomain);

                      const accentDomain =
                        tNode.kind === 'tech' ? tNode.domain : sNode.domain;
                      const strokeColor = edge.isProjectLink
                        ? '#10b981'
                        : DOMAIN_COLORS[accentDomain].activeStroke;

                      // Compute smooth path
                      let d = '';
                      if (edge.isProjectLink) {
                        const midX = (sPos.x + tPos.x) / 2;
                        const arcY = Math.min(sPos.y, tPos.y) - 68;
                        d = `M ${sPos.x} ${sPos.y - 26} Q ${midX} ${arcY} ${tPos.x} ${tPos.y - 26}`;
                      } else {
                        const midY = (sPos.y + tPos.y) / 2;
                        d = `M ${sPos.x} ${sPos.y} C ${sPos.x} ${midY}, ${tPos.x} ${midY}, ${tPos.x} ${tPos.y}`;
                      }

                      return (
                        <g key={edge.id} style={{ opacity: isDimmed ? 0.14 : 1 }}>
                          <path
                            d={d}
                            fill="none"
                            stroke={
                              isDirectlyActive || edge.isProjectLink
                                ? strokeColor
                                : 'currentColor'
                            }
                            className={
                              isDirectlyActive || edge.isProjectLink
                                ? undefined
                                : 'text-slate-300 dark:text-slate-700'
                            }
                            strokeWidth={isDirectlyActive ? 2.4 : edge.isProjectLink ? 2 : 1.3}
                            strokeOpacity={
                              isDirectlyActive
                                ? 0.95
                                : edge.isProjectLink
                                ? 0.75
                                : 0.7
                            }
                            markerEnd={edge.isProjectLink ? 'url(#arrow-project-link)' : undefined}
                          />

                          {/* Animated Packet Flow on Active or Protocol Bridge Edges */}
                          {(isDirectlyActive || (edge.isProjectLink && !isDimmed)) && (
                            <path
                              d={d}
                              fill="none"
                              stroke={strokeColor}
                              strokeWidth={isDirectlyActive ? 2.6 : 2}
                              strokeDasharray="5 7"
                              strokeLinecap="round"
                            >
                              <animate
                                attributeName="stroke-dashoffset"
                                from="24"
                                to="0"
                                dur="1.15s"
                                repeatCount="indefinite"
                              />
                            </path>
                          )}
                        </g>
                      );
                    })}
                  </g>

                  {/* Graph Nodes */}
                  <g>
                    {GRAPH_NODES.map((node) => {
                      const pos = positions[node.id];
                      if (!pos) return null;

                      const isSelected = selectedNodeId === node.id;
                      const isHovered = hoveredNodeId === node.id;
                      const isNeighbor = activeNeighborSet?.has(node.id) ?? false;
                      const matchesDomain = !domainActiveSet || domainActiveSet.has(node.id);

                      const isDimmed =
                        (activeFocusId !== null && !isNeighbor) ||
                        (activeFocusId === null && !matchesDomain);

                      const domainStyle = DOMAIN_COLORS[node.domain];
                      const count = connectionCountMap[node.id] || 0;

                      if (node.kind === 'project') {
                        const w = 136;
                        const h = 58;
                        return (
                          <g
                            key={node.id}
                            transform={`translate(${pos.x - w / 2}, ${pos.y - h / 2})`}
                            onPointerDown={(e) => handleNodePointerDown(e, node.id)}
                            onMouseEnter={() => setHoveredNodeId(node.id)}
                            onMouseLeave={() => setHoveredNodeId((prev) => (prev === node.id ? null : prev))}
                            className="cursor-pointer transition-opacity duration-200"
                            style={{ opacity: isDimmed ? 0.2 : 1 }}
                            role="button"
                            tabIndex={0}
                            aria-label={`${node.label}, ${count} dependencies`}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                sound.playClickSound();
                                setSelectedNodeId((prev) => (prev === node.id ? null : node.id));
                              }
                            }}
                          >
                            {/* Halo Ring when selected/hovered */}
                            {(isSelected || isHovered) && (
                              <rect
                                x={-4}
                                y={-4}
                                width={w + 8}
                                height={h + 8}
                                rx={18}
                                fill="none"
                                stroke={domainStyle.activeStroke}
                                strokeOpacity={isSelected ? 0.75 : 0.45}
                                strokeWidth={2}
                              />
                            )}

                            <rect
                              width={w}
                              height={h}
                              rx={14}
                              className="fill-white/95 dark:fill-[#111623]/95 stroke-slate-300 dark:stroke-slate-700/90"
                              stroke={
                                isSelected || isHovered
                                  ? domainStyle.activeStroke
                                  : undefined
                              }
                              strokeWidth={isSelected || isHovered ? 2 : 1.4}
                            />

                            {/* Top subtle accent line */}
                            <line
                              x1={18}
                              y1={1}
                              x2={w - 18}
                              y2={1}
                              stroke={domainStyle.activeStroke}
                              strokeOpacity={isSelected || isHovered ? 0.9 : 0.45}
                              strokeWidth={1.5}
                              strokeLinecap="round"
                            />

                            <foreignObject x={0} y={0} width={w} height={h} className="pointer-events-none">
                              <div className="w-full h-full px-2.5 flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-slate-100/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/70 flex items-center justify-center shrink-0 overflow-hidden p-1">
                                  <ProjectIcon
                                    projectId={node.projectId || ''}
                                    projectName={node.label}
                                    className="w-full h-full rounded text-blue-600 dark:text-cyan-400"
                                  />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <div className="text-[11px] font-bold text-slate-900 dark:text-white truncate leading-tight">
                                    {node.label}
                                  </div>
                                  <div className="text-[9.5px] font-medium text-slate-500 dark:text-slate-400 truncate mt-0.5 tabular-nums">
                                    {count} links
                                  </div>
                                </div>
                              </div>
                            </foreignObject>
                          </g>
                        );
                      }

                      // Tech Component Node
                      const w = 122;
                      const h = 40;
                      return (
                        <g
                          key={node.id}
                          transform={`translate(${pos.x - w / 2}, ${pos.y - h / 2})`}
                          onPointerDown={(e) => handleNodePointerDown(e, node.id)}
                          onMouseEnter={() => setHoveredNodeId(node.id)}
                          onMouseLeave={() => setHoveredNodeId((prev) => (prev === node.id ? null : prev))}
                          className="cursor-pointer transition-opacity duration-200"
                          style={{ opacity: isDimmed ? 0.18 : 1 }}
                          role="button"
                          tabIndex={0}
                          aria-label={`${node.label}, used by ${count} projects`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              sound.playClickSound();
                              setSelectedNodeId((prev) => (prev === node.id ? null : node.id));
                            }
                          }}
                        >
                          {(isSelected || isHovered) && (
                            <rect
                              x={-3}
                              y={-3}
                              width={w + 6}
                              height={h + 6}
                              rx={14}
                              fill="none"
                              stroke={domainStyle.activeStroke}
                              strokeOpacity={isSelected ? 0.75 : 0.45}
                              strokeWidth={1.8}
                            />
                          )}

                          <rect
                            width={w}
                            height={h}
                            rx={11}
                            className="fill-white/90 dark:fill-[#121726]/90"
                            stroke={
                              isSelected || isHovered || isNeighbor
                                ? domainStyle.activeStroke
                                : domainStyle.stroke
                            }
                            strokeOpacity={isSelected || isHovered || isNeighbor ? 0.95 : 0.42}
                            strokeWidth={isSelected || isHovered ? 1.8 : 1.2}
                          />

                          <foreignObject x={0} y={0} width={w} height={h} className="pointer-events-none">
                            <div className="w-full h-full px-2.5 flex items-center justify-between gap-1.5">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span
                                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${domainStyle.dot}`}
                                />
                                <span className="text-[10.5px] font-semibold text-slate-800 dark:text-slate-100 truncate">
                                  {node.label}
                                </span>
                              </div>
                              <span className="text-[9.5px] font-mono font-bold tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                                ×{count}
                              </span>
                            </div>
                          </foreignObject>
                        </g>
                      );
                    })}
                  </g>
                </svg>
              </div>

              {/* Inspector Sidebar / Mobile Details Drawer */}
              <aside className="w-full lg:w-[340px] xl:w-[370px] max-h-[38vh] lg:max-h-none border-t lg:border-t-0 lg:border-l border-slate-200/80 dark:border-slate-800/80 bg-white/85 dark:bg-[#0e121b]/90 backdrop-blur-md overflow-y-auto p-4 sm:p-5 space-y-4 shrink-0 overscroll-contain">
                {selectedNode ? (
                  <>
                    {/* Selected Node Header */}
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                          {selectedNode.kind === 'project' && selectedNode.projectId ? (
                            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/70 p-1.5 flex items-center justify-center shrink-0">
                              <ProjectIcon
                                projectId={selectedNode.projectId}
                                projectName={selectedNode.label}
                                className="w-full h-full rounded text-blue-600 dark:text-cyan-400"
                              />
                            </div>
                          ) : (
                            <div
                              className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${DOMAIN_COLORS[selectedNode.domain].badge}`}
                            >
                              <GitMerge className="w-4 h-4" />
                            </div>
                          )}
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                              <span>{selectedNode.kind === 'project' ? 'Project' : DOMAIN_COLORS[selectedNode.domain].label}</span>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{selectedNode.subtitle}</span>
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate">
                              {selectedNode.label}
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            sound.playClickSound();
                            setSelectedNodeId(null);
                          }}
                          className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                        >
                          Clear
                        </button>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {selectedNode.description}
                      </p>

                      {selectedNode.kind === 'project' && selectedNode.projectId && onInspectProject && (
                        <button
                          type="button"
                          onClick={() => {
                            sound.playClickSound();
                            onInspectProject(selectedNode.projectId!);
                          }}
                          className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm shadow-blue-500/20 transition-colors cursor-pointer min-h-[40px]"
                        >
                          <Layers className="w-3.5 h-3.5 shrink-0" />
                          <span>Open Architecture &amp; Preview</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      )}
                    </div>

                    {/* Direct Connections List */}
                    <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/80 space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <span>
                          {selectedNode.kind === 'project'
                            ? 'Stack Dependencies'
                            : 'Connected Sednium Projects'}
                        </span>
                        <span className="font-mono tabular-nums">{selectedConnections.length}</span>
                      </div>

                      <div className="space-y-1.5">
                        {selectedConnections.map(({ edge, node }) => (
                          <button
                            key={edge.id}
                            type="button"
                            onClick={() => {
                              sound.playClickSound();
                              setSelectedNodeId(node.id);
                            }}
                            className="w-full text-left p-2.5 rounded-xl bg-slate-50/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800/90 border border-slate-200/70 dark:border-slate-800 transition-colors flex items-center justify-between gap-2 cursor-pointer group/item"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {node.kind === 'project' && node.projectId ? (
                                <div className="w-6 h-6 rounded-md bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 p-0.5 flex items-center justify-center shrink-0">
                                  <ProjectIcon
                                    projectId={node.projectId}
                                    projectName={node.label}
                                    className="w-full h-full rounded-sm text-blue-600 dark:text-cyan-400"
                                  />
                                </div>
                              ) : (
                                <span
                                  className={`w-2 h-2 rounded-full shrink-0 ${DOMAIN_COLORS[node.domain].dot}`}
                                />
                              )}
                              <div className="min-w-0">
                                <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                                  {node.label}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                  {edge.relation}
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover/item:text-blue-500 dark:group-hover/item:text-cyan-400 shrink-0 transition-colors" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Shared-Stack Peer Projects */}
                    {sharedProjects.length > 0 && (
                      <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800/80 space-y-2">
                        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                          Shared Infrastructure With
                        </div>
                        <div className="space-y-1.5">
                          {sharedProjects.map(({ project, shared }) => (
                            <button
                              key={project.id}
                              type="button"
                              onClick={() => {
                                sound.playClickSound();
                                setSelectedNodeId(project.id);
                              }}
                              className="w-full text-left p-2.5 rounded-xl bg-slate-50/70 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800/80 border border-slate-200/70 dark:border-slate-800/80 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-slate-900 dark:text-white">
                                  {project.label}
                                </span>
                                <span className="text-[11px] font-mono tabular-nums text-blue-600 dark:text-cyan-400">
                                  {shared.length} shared
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                                {shared.join(' · ')}
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  /* Default Overview State */
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight">
                        Ecosystem Overview
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Click any project or stack node to inspect shared runtimes, crypto layers, and cross-platform links across Sednium.
                      </p>
                    </div>

                    {/* Core Bridges */}
                    <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800/80">
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Core Cross-Project Bridges
                      </div>
                      <div className="space-y-2">
                        <button
                          type="button"
                          onClick={() => {
                            sound.playClickSound();
                            setSelectedNodeId('proj-onyxchat');
                          }}
                          className="w-full text-left p-2.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/25 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/40 transition-colors cursor-pointer"
                        >
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            OnyxChat → S.H.I.E.L.D. Privacy
                          </div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                            Uses a 6-layer privacy design so messages stay locked on your phone with zero server storage.
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            sound.playClickSound();
                            setSelectedNodeId('tech-kotlin');
                          }}
                          className="w-full text-left p-2.5 rounded-xl bg-sky-50/60 dark:bg-cyan-950/25 hover:bg-sky-50 dark:hover:bg-cyan-950/40 border border-sky-200/80 dark:border-cyan-800/40 transition-colors cursor-pointer"
                        >
                          <div className="text-xs font-bold text-slate-900 dark:text-white">
                            Kryptonide, Blade &amp; OnyxChat → Native Android
                          </div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                            All three mobile apps share a native Kotlin and Jetpack Compose foundation tuned for phones.
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Most Connected Stack Hubs */}
                    <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800/80">
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Most Shared Components
                      </div>
                      <div className="space-y-1.5">
                        {topHubNodes.map((hub) => {
                          const count = connectionCountMap[hub.id] || 0;
                          const style = DOMAIN_COLORS[hub.domain];
                          return (
                            <button
                              key={hub.id}
                              type="button"
                              onClick={() => {
                                sound.playClickSound();
                                setSelectedNodeId(hub.id);
                              }}
                              className="w-full text-left px-3 py-2 rounded-xl bg-slate-50/80 dark:bg-slate-900/70 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200/70 dark:border-slate-800 transition-colors flex items-center justify-between gap-2 cursor-pointer"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span className={`w-2 h-2 rounded-full shrink-0 ${style.dot}`} />
                                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                                  {hub.label}
                                </span>
                              </div>
                              <span className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                                {count} projects
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </aside>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modalNode, document.body);
};

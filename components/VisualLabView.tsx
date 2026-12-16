'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  Activity,
  GitBranch,
  Plus,
  RotateCw,
  Save,
  Trash2,
  Zap,
} from 'lucide-react';
import { computeEngineeringPlot } from '@/lib/study-engine';
import type {
  BlockEdge,
  BlockNode,
  CircuitComponentKind,
  CircuitComponentNode,
  CircuitWire,
  SavedDiagram,
  Subject,
} from '@/lib/types';

interface VisualLabViewProps {
  subjects: Subject[];
  diagrams: SavedDiagram[];
  initialDiagramId?: string;
  initialTopicId: string;
  onSaveDiagram: (diagram: SavedDiagram) => void;
}

type LabTab = 'circuit' | 'block' | 'plotter';

export function VisualLabView({
  subjects,
  diagrams,
  initialDiagramId,
  initialTopicId,
  onSaveDiagram,
}: VisualLabViewProps) {
  const initialTarget = diagrams.find((d) => d.id === initialDiagramId) ?? diagrams[0];
  const idCounterRef = useRef(100);
  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}-${idCounterRef.current}`;
  };

  const [labTab, setLabTab] = useState<LabTab>(
    initialTarget?.kind === 'block' ? 'block' : 'circuit'
  );
  const [linkedTopicId, setLinkedTopicId] = useState(initialTarget?.topicId ?? initialTopicId);
  const [diagramTitle, setDiagramTitle] = useState(
    initialTarget?.title ?? 'RC Low-Pass Filter Schematic'
  );
  const [saveNotice, setSaveNotice] = useState('');

  // Circuit designer state
  const [activeDiagId, setActiveDiagId] = useState<string>(initialTarget?.id ?? 'diag-rc-lpf');
  const [components, setComponents] = useState<CircuitComponentNode[]>(
    initialTarget?.components ?? [
      { id: 'c1', kind: 'voltage_source', label: 'Vin(t)', value: '1 Vrms', x: 100, y: 180, rotation: 0 },
      { id: 'c2', kind: 'resistor', label: 'R1', value: '1.59 kΩ', x: 240, y: 100, rotation: 0 },
      { id: 'c3', kind: 'capacitor', label: 'C1', value: '100 nF', x: 380, y: 180, rotation: 90 },
      { id: 'c4', kind: 'ground', label: 'GND', value: '0 V', x: 240, y: 270, rotation: 0 },
    ]
  );
  const [wires, setWires] = useState<CircuitWire[]>(initialTarget?.wires ?? []);
  const [selectedCompId, setSelectedCompId] = useState<string>(
    initialTarget?.components?.[0]?.id ?? 'c2'
  );
  const [wireStart, setWireStart] = useState<{ x: number; y: number } | null>(null);
  const [wireDrawMode, setWireDrawMode] = useState(false);

  // Block diagram state
  const [blocks, setBlocks] = useState<BlockNode[]>(
    initialTarget?.blocks ?? [
      { id: 'b1', kind: 'terminal', label: 'R(s)', expression: 'Reference', x: 70, y: 150 },
      { id: 'b2', kind: 'sum', label: 'Σ', expression: '+ / -', x: 180, y: 150 },
      { id: 'b3', kind: 'block', label: 'Gc(s)', expression: 'Kp + Ki/s', x: 310, y: 150 },
      { id: 'b4', kind: 'block', label: 'Gp(s)', expression: '1/(s²+2s+4)', x: 470, y: 150 },
      { id: 'b5', kind: 'terminal', label: 'C(s)', expression: 'Output', x: 630, y: 150 },
      { id: 'b6', kind: 'block', label: 'H(s)', expression: '1', x: 390, y: 250 },
    ]
  );
  const [edges, setEdges] = useState<BlockEdge[]>(
    initialTarget?.edges ?? [
      { id: 'e1', fromId: 'b1', toId: 'b2', label: '+' },
      { id: 'e2', fromId: 'b2', toId: 'b3', label: 'E(s)' },
      { id: 'e3', fromId: 'b3', toId: 'b4', label: 'U(s)' },
      { id: 'e4', fromId: 'b4', toId: 'b5', label: 'Y(s)' },
      { id: 'e5', fromId: 'b5', toId: 'b6', label: 'fb' },
      { id: 'e6', fromId: 'b6', toId: 'b2', label: '-' },
    ]
  );
  const [selectedBlockId, setSelectedBlockId] = useState<string>(
    initialTarget?.blocks?.[0]?.id ?? 'b4'
  );

  // Graph plotter state
  const [plotMode, setPlotMode] = useState<
    'bode_lpf' | 'step_second_order' | 'fourier_rect' | 'diode_iv'
  >('bode_lpf');
  const [paramA, setParamA] = useState(1000);
  const [paramB, setParamB] = useState(1);

  const allTopics = useMemo(
    () =>
      subjects.flatMap((s) =>
        s.chapters.flatMap((c) => c.topics.map((t) => ({ topic: t, subjectCode: s.code })))
      ),
    [subjects]
  );

  const handleLoadDiagram = (diagId: string) => {
    const target = diagrams.find((d) => d.id === diagId);
    if (!target) return;
    setActiveDiagId(target.id);
    setDiagramTitle(target.title);
    setLinkedTopicId(target.topicId);
    if (target.kind === 'circuit' && target.components) {
      setLabTab('circuit');
      setComponents(target.components);
      setWires(target.wires ?? []);
      setSelectedCompId(target.components[0]?.id ?? '');
    } else if (target.kind === 'block' && target.blocks) {
      setLabTab('block');
      setBlocks(target.blocks);
      setEdges(target.edges ?? []);
      setSelectedBlockId(target.blocks[0]?.id ?? '');
    }
  };

  const selectedComp = components.find((c) => c.id === selectedCompId);
  const selectedBlock = blocks.find((b) => b.id === selectedBlockId);

  const addCircuitComponent = (kind: CircuitComponentKind) => {
    const count = components.length + 1;
    const defaults: Record<CircuitComponentKind, { label: string; value: string }> = {
      resistor: { label: `R${count}`, value: '1 kΩ' },
      capacitor: { label: `C${count}`, value: '10 µF' },
      inductor: { label: `L${count}`, value: '10 mH' },
      voltage_source: { label: `V${count}`, value: '5 V' },
      opamp: { label: `U${count}`, value: 'Op-Amp' },
      diode: { label: `D${count}`, value: 'Si 0.7V' },
      ground: { label: 'GND', value: '0 V' },
    };
    const newNode: CircuitComponentNode = {
      id: nextId('c'),
      kind,
      label: defaults[kind].label,
      value: defaults[kind].value,
      x: 160 + ((count * 40) % 280),
      y: 120 + ((count * 40) % 160),
      rotation: 0,
    };
    setComponents((prev) => [...prev, newNode]);
    setSelectedCompId(newNode.id);
  };

  const handleCircuitSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!wireDrawMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 640;
    const rawY = ((e.clientY - rect.top) / rect.height) * 340;
    const snapX = Math.round(rawX / 20) * 20;
    const snapY = Math.round(rawY / 20) * 20;

    if (!wireStart) {
      setWireStart({ x: snapX, y: snapY });
    } else {
      setWires((prev) => [
        ...prev,
        { id: nextId('w'), fromX: wireStart.x, fromY: wireStart.y, toX: snapX, toY: snapY },
      ]);
      setWireStart(null);
    }
  };

  const handleSaveCurrentDiagram = () => {
    const diagram: SavedDiagram =
      labTab === 'circuit'
        ? {
            id: activeDiagId || nextId('diag'),
            topicId: linkedTopicId,
            title: diagramTitle.trim() || 'Untitled Circuit Schematic',
            kind: 'circuit',
            source: 'User Edited',
            components,
            wires,
            updatedAt: new Date().toISOString(),
          }
        : {
            id: activeDiagId || nextId('diag'),
            topicId: linkedTopicId,
            title: diagramTitle.trim() || 'Untitled Block Diagram',
            kind: 'block',
            source: 'User Edited',
            blocks,
            edges,
            updatedAt: new Date().toISOString(),
          };
    onSaveDiagram(diagram);
    setSaveNotice('Saved to topic');
    setTimeout(() => setSaveNotice(''), 2000);
  };

  // Engineering plot calculation
  const plotData = useMemo(
    () => computeEngineeringPlot(plotMode, paramA, paramB),
    [plotMode, paramA, paramB]
  );

  const svgPlotPath = useMemo(() => {
    const pts = plotData.points;
    if (pts.length === 0) return { path: '', xMin: 0, xMax: 1, yMin: 0, yMax: 1 };
    const xVals = pts.map((p) => p.x);
    const yVals = pts.map((p) => p.y);
    const xMin = Math.min(...xVals);
    const xMax = Math.max(...xVals);
    const rawYMin = Math.min(...yVals);
    const rawYMax = Math.max(...yVals);
    const pad = Math.max(0.1, (rawYMax - rawYMin) * 0.1);
    const yMin = rawYMin - pad;
    const yMax = rawYMax + pad;

    const w = 600;
    const h = 260;
    const left = 54;
    const top = 20;
    const plotW = w - left - 20;
    const plotH = h - top - 36;

    const coords = pts.map((p) => {
      const px = left + ((p.x - xMin) / Math.max(1e-6, xMax - xMin)) * plotW;
      const py = top + plotH - ((p.y - yMin) / Math.max(1e-6, yMax - yMin)) * plotH;
      return `${px.toFixed(1)},${py.toFixed(1)}`;
    });

    return {
      path: `M ${coords.join(' L ')}`,
      xMin,
      xMax,
      yMin,
      yMax,
    };
  }, [plotData]);

  const handleSwitchPlotMode = (
    mode: 'bode_lpf' | 'step_second_order' | 'fourier_rect' | 'diode_iv'
  ) => {
    setPlotMode(mode);
    if (mode === 'bode_lpf') {
      setParamA(1000);
      setParamB(1);
    } else if (mode === 'step_second_order') {
      setParamA(0.35);
      setParamB(4);
    } else if (mode === 'fourier_rect') {
      setParamA(2.0);
      setParamB(1.0);
    } else {
      setParamA(1.0);
      setParamB(25.9);
    }
  };

  const renderComponentGlyph = (comp: CircuitComponentNode) => {
    const isSel = comp.id === selectedCompId;
    const stroke = isSel ? '#0284c7' : '#0f172a';
    return (
      <g
        key={comp.id}
        transform={`translate(${comp.x}, ${comp.y}) rotate(${comp.rotation})`}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedCompId(comp.id);
        }}
        className="cursor-pointer"
      >
        <rect
          x={-36}
          y={-22}
          width={72}
          height={44}
          rx={6}
          fill={isSel ? '#f0f9ff' : '#ffffff'}
          stroke={isSel ? '#0284c7' : '#cbd5e1'}
          strokeWidth={isSel ? 2 : 1}
        />
        {comp.kind === 'resistor' && (
          <path
            d="M -26 0 L -16 0 L -12 -7 L -6 7 L 0 -7 L 6 7 L 12 -7 L 16 0 L 26 0"
            fill="none"
            stroke={stroke}
            strokeWidth={2}
          />
        )}
        {comp.kind === 'capacitor' && (
          <g stroke={stroke} strokeWidth={2}>
            <line x1={-24} y1={0} x2={-4} y2={0} />
            <line x1={-4} y1={-11} x2={-4} y2={11} />
            <line x1={4} y1={-11} x2={4} y2={11} />
            <line x1={4} y1={0} x2={24} y2={0} />
          </g>
        )}
        {comp.kind === 'inductor' && (
          <path
            d="M -24 0 L -16 0 Q -12 -10 -8 0 Q -4 -10 0 0 Q 4 -10 8 0 Q 12 -10 16 0 L 24 0"
            fill="none"
            stroke={stroke}
            strokeWidth={2}
          />
        )}
        {comp.kind === 'voltage_source' && (
          <g stroke={stroke} strokeWidth={2} fill="none">
            <circle cx={0} cy={0} r={12} />
            <text x={-4} y={-2} fontSize={10} fill={stroke} stroke="none">
              +
            </text>
            <text x={-3} y={9} fontSize={10} fill={stroke} stroke="none">
              -
            </text>
          </g>
        )}
        {comp.kind === 'opamp' && (
          <polygon points="-16,-14 -16,14 18,0" fill="none" stroke={stroke} strokeWidth={2} />
        )}
        {comp.kind === 'diode' && (
          <g stroke={stroke} strokeWidth={2} fill="none">
            <line x1={-22} y1={0} x2={-8} y2={0} />
            <polygon points="-8,-9 -8,9 8,0" fill={stroke} />
            <line x1={8} y1={-9} x2={8} y2={9} />
            <line x1={8} y1={0} x2={22} y2={0} />
          </g>
        )}
        {comp.kind === 'ground' && (
          <g stroke={stroke} strokeWidth={2}>
            <line x1={0} y1={-12} x2={0} y2={0} />
            <line x1={-12} y1={0} x2={12} y2={0} />
            <line x1={-8} y1={5} x2={8} y2={5} />
            <line x1={-4} y1={10} x2={4} y2={10} />
          </g>
        )}
        <text
          x={0}
          y={-27}
          textAnchor="middle"
          fontSize={11}
          fontWeight={600}
          fill="#0f172a"
        >
          {comp.label} ({comp.value})
        </text>
      </g>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-950">
            Visual Lab
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Editable circuit schematics, control block diagrams, and real-time engineering plots
          </p>
        </div>

        <div className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setLabTab('circuit')}
            className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
              labTab === 'circuit' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Circuit</span>
            <span className="hidden sm:inline">Circuit Designer</span>
          </button>
          <button
            type="button"
            onClick={() => setLabTab('block')}
            className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
              labTab === 'block' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
            }`}
          >
            <GitBranch className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Blocks</span>
            <span className="hidden sm:inline">Block Diagram</span>
          </button>
          <button
            type="button"
            onClick={() => setLabTab('plotter')}
            className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 sm:py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
              labTab === 'plotter' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-600'
            }`}
          >
            <Activity className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Plotter</span>
            <span className="hidden sm:inline">Graph Plotter</span>
          </button>
        </div>
      </div>

      {labTab !== 'plotter' && (
        <div className="bg-white border border-slate-200 rounded-xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
          <select
            aria-label="Load saved diagram"
            value={activeDiagId}
            onChange={(e) => handleLoadDiagram(e.target.value)}
            className="w-full sm:w-auto h-10 sm:h-9 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm sm:text-xs font-medium text-slate-800"
          >
            {diagrams.map((d) => (
              <option key={d.id} value={d.id}>
                Saved: {d.title}
              </option>
            ))}
          </select>

          <input
            type="text"
            value={diagramTitle}
            onChange={(e) => setDiagramTitle(e.target.value)}
            aria-label="Diagram title"
            className="w-full sm:flex-1 sm:min-w-[200px] h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-xs font-medium"
          />

          <select
            aria-label="Link diagram to topic"
            value={linkedTopicId}
            onChange={(e) => setLinkedTopicId(e.target.value)}
            className="w-full sm:w-auto h-10 sm:h-9 px-3 rounded-lg border border-slate-200 bg-slate-50 text-sm sm:text-xs text-slate-700 sm:max-w-[240px]"
          >
            {allTopics.map(({ topic, subjectCode }) => (
              <option key={topic.id} value={topic.id}>
                {subjectCode} — {topic.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleSaveCurrentDiagram}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 h-10 sm:h-9 rounded-lg text-sm sm:text-xs font-medium bg-sky-600 text-white hover:bg-sky-700"
          >
            <Save className="w-3.5 h-3.5" />
            {saveNotice || 'Save to Topic'}
          </button>
        </div>
      )}

      {labTab === 'circuit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive SVG Schematic Canvas */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap sm:overflow-visible">
                {(
                  [
                    ['resistor', '+ Resistor'],
                    ['capacitor', '+ Capacitor'],
                    ['inductor', '+ Inductor'],
                    ['voltage_source', '+ Source'],
                    ['opamp', '+ Op-Amp'],
                    ['diode', '+ Diode'],
                    ['ground', '+ Ground'],
                  ] as Array<[CircuitComponentKind, string]>
                ).map(([kind, label]) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => addCircuitComponent(kind)}
                    className="shrink-0 px-3 min-h-[40px] sm:min-h-0 sm:py-1 rounded-md border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    {label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  setWireDrawMode((m) => !m);
                  setWireStart(null);
                }}
                className={`w-full sm:w-auto px-3 min-h-[40px] sm:min-h-0 sm:py-1 rounded-md text-xs font-medium border shrink-0 ${
                  wireDrawMode
                    ? 'bg-sky-600 border-sky-600 text-white'
                    : 'bg-white border-slate-200 text-slate-700'
                }`}
              >
                {wireDrawMode
                  ? wireStart
                    ? 'Click end point...'
                    : 'Wire Tool Active'
                  : 'Draw Wire'}
              </button>
            </div>

            <div className="border border-slate-200 rounded-lg bg-slate-50 overflow-hidden">
              <svg
                viewBox="0 0 640 340"
                className="w-full h-[230px] sm:h-[340px] block"
                onClick={handleCircuitSvgClick}
                data-testid="circuit-canvas"
              >
                <defs>
                  <pattern id="grid20" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="1" cy="1" r="1" fill="#cbd5e1" />
                  </pattern>
                </defs>
                <rect width="640" height="340" fill="url(#grid20)" />

                {wires.map((w) => (
                  <line
                    key={w.id}
                    x1={w.fromX}
                    y1={w.fromY}
                    x2={w.toX}
                    y2={w.toY}
                    stroke="#334155"
                    strokeWidth={2}
                  />
                ))}

                {wireStart && (
                  <circle cx={wireStart.x} cy={wireStart.y} r={4} fill="#0284c7" />
                )}

                {components.map(renderComponentGlyph)}
              </svg>
            </div>
          </div>

          {/* Component Inspector */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <h2 className="font-display text-sm font-semibold text-slate-950">
              Component Inspector
            </h2>
            {selectedComp ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Designator</label>
                  <input
                    type="text"
                    value={selectedComp.label}
                    onChange={(e) =>
                      setComponents((prev) =>
                        prev.map((c) =>
                          c.id === selectedComp.id ? { ...c, label: e.target.value } : c
                        )
                      )
                    }
                    className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Value / Rating</label>
                  <input
                    type="text"
                    value={selectedComp.value}
                    onChange={(e) =>
                      setComponents((prev) =>
                        prev.map((c) =>
                          c.id === selectedComp.id ? { ...c, value: e.target.value } : c
                        )
                      )
                    }
                    className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm font-mono"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-2">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">X Position</label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Decrease component X position"
                        onClick={() =>
                          setComponents((prev) =>
                            prev.map((c) =>
                              c.id === selectedComp.id ? { ...c, x: Math.max(40, c.x - 20) } : c
                            )
                          )
                        }
                        className="px-2.5 h-10 sm:h-9 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 hover:bg-slate-50 shrink-0"
                      >
                        -20
                      </button>
                      <input
                        type="number"
                        step={20}
                        min={40}
                        max={600}
                        value={selectedComp.x}
                        onChange={(e) =>
                          setComponents((prev) =>
                            prev.map((c) =>
                              c.id === selectedComp.id ? { ...c, x: Number(e.target.value) } : c
                            )
                          )
                        }
                        className="w-full min-w-0 h-10 sm:h-9 px-2 rounded-lg border border-slate-200 text-base sm:text-sm font-mono text-center"
                      />
                      <button
                        type="button"
                        aria-label="Increase component X position"
                        onClick={() =>
                          setComponents((prev) =>
                            prev.map((c) =>
                              c.id === selectedComp.id ? { ...c, x: Math.min(600, c.x + 20) } : c
                            )
                          )
                        }
                        className="px-2.5 h-10 sm:h-9 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 hover:bg-slate-50 shrink-0"
                      >
                        +20
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Y Position</label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Decrease component Y position"
                        onClick={() =>
                          setComponents((prev) =>
                            prev.map((c) =>
                              c.id === selectedComp.id ? { ...c, y: Math.max(40, c.y - 20) } : c
                            )
                          )
                        }
                        className="px-2.5 h-10 sm:h-9 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 hover:bg-slate-50 shrink-0"
                      >
                        -20
                      </button>
                      <input
                        type="number"
                        step={20}
                        min={40}
                        max={300}
                        value={selectedComp.y}
                        onChange={(e) =>
                          setComponents((prev) =>
                            prev.map((c) =>
                              c.id === selectedComp.id ? { ...c, y: Number(e.target.value) } : c
                            )
                          )
                        }
                        className="w-full min-w-0 h-10 sm:h-9 px-2 rounded-lg border border-slate-200 text-base sm:text-sm font-mono text-center"
                      />
                      <button
                        type="button"
                        aria-label="Increase component Y position"
                        onClick={() =>
                          setComponents((prev) =>
                            prev.map((c) =>
                              c.id === selectedComp.id ? { ...c, y: Math.min(300, c.y + 20) } : c
                            )
                          )
                        }
                        className="px-2.5 h-10 sm:h-9 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 hover:bg-slate-50 shrink-0"
                      >
                        +20
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setComponents((prev) =>
                        prev.map((c) =>
                          c.id === selectedComp.id
                            ? { ...c, rotation: (c.rotation + 90) % 360 }
                            : c
                        )
                      )
                    }
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 sm:h-9 rounded-lg border border-slate-200 text-xs font-medium hover:bg-slate-50"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    Rotate 90°
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setComponents((prev) => prev.filter((c) => c.id !== selectedComp.id));
                      setSelectedCompId('');
                    }}
                    aria-label="Delete selected component"
                    className="inline-flex items-center justify-center px-3.5 h-10 sm:h-9 rounded-lg border border-rose-200 text-rose-700 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Click any component on the canvas to inspect and edit its label, value, or position.
              </p>
            )}
          </div>
        </div>
      )}

      {labTab === 'block' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-600">
                Signal Flow & Control System Blocks
              </span>
              <button
                type="button"
                onClick={() => {
                  const nb: BlockNode = {
                    id: `b-${Date.now()}`,
                    kind: 'block',
                    label: `G${blocks.length}(s)`,
                    expression: 'K / (s + 1)',
                    x: 240,
                    y: 70,
                  };
                  setBlocks((prev) => [...prev, nb]);
                  setSelectedBlockId(nb.id);
                }}
                className="inline-flex items-center gap-1 px-3 min-h-[40px] sm:min-h-0 sm:py-1.5 rounded-md border border-slate-200 text-xs font-medium hover:bg-slate-50"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Block
              </button>
            </div>

            <div className="border border-slate-200 rounded-lg bg-slate-50 overflow-hidden">
              <svg viewBox="0 0 700 320" className="w-full h-[220px] sm:h-[320px] block" data-testid="block-canvas">
                <defs>
                  <marker
                    id="arrowHead"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="3"
                    orient="auto"
                  >
                    <polygon points="0 0, 8 3, 0 6" fill="#475569" />
                  </marker>
                </defs>
                {edges.map((edge) => {
                  const from = blocks.find((b) => b.id === edge.fromId);
                  const to = blocks.find((b) => b.id === edge.toId);
                  if (!from || !to) return null;
                  const midX = (from.x + to.x) / 2;
                  const midY = (from.y + to.y) / 2 - 8;
                  return (
                    <g key={edge.id}>
                      <line
                        x1={from.x}
                        y1={from.y}
                        x2={to.x}
                        y2={to.y}
                        stroke="#475569"
                        strokeWidth={1.75}
                        markerEnd="url(#arrowHead)"
                      />
                      {edge.label && (
                        <text
                          x={midX}
                          y={midY}
                          textAnchor="middle"
                          fontSize={11}
                          fill="#0f172a"
                        >
                          {edge.label}
                        </text>
                      )}
                    </g>
                  );
                })}
                {blocks.map((b) => {
                  const sel = b.id === selectedBlockId;
                  return (
                    <g
                      key={b.id}
                      transform={`translate(${b.x}, ${b.y})`}
                      onClick={() => setSelectedBlockId(b.id)}
                      className="cursor-pointer"
                    >
                      {b.kind === 'sum' ? (
                        <circle
                          r={20}
                          fill={sel ? '#f0f9ff' : '#ffffff'}
                          stroke={sel ? '#0284c7' : '#0f172a'}
                          strokeWidth={sel ? 2 : 1.5}
                        />
                      ) : (
                        <rect
                          x={-54}
                          y={-26}
                          width={108}
                          height={52}
                          rx={b.kind === 'terminal' ? 18 : 6}
                          fill={sel ? '#f0f9ff' : '#ffffff'}
                          stroke={sel ? '#0284c7' : '#0f172a'}
                          strokeWidth={sel ? 2 : 1.5}
                        />
                      )}
                      <text
                        y={b.expression && b.kind !== 'sum' ? -4 : 4}
                        textAnchor="middle"
                        fontSize={12}
                        fontWeight={600}
                        fill="#0f172a"
                      >
                        {b.label}
                      </text>
                      {b.expression && b.kind !== 'sum' && (
                        <text y={14} textAnchor="middle" fontSize={10} fill="#475569">
                          {b.expression}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
            <h2 className="font-display text-sm font-semibold text-slate-950">Block Editor</h2>
            {selectedBlock ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Block Label</label>
                  <input
                    type="text"
                    value={selectedBlock.label}
                    onChange={(e) =>
                      setBlocks((prev) =>
                        prev.map((b) =>
                          b.id === selectedBlock.id ? { ...b, label: e.target.value } : b
                        )
                      )
                    }
                    className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Transfer Function</label>
                  <input
                    type="text"
                    value={selectedBlock.expression ?? ''}
                    onChange={(e) =>
                      setBlocks((prev) =>
                        prev.map((b) =>
                          b.id === selectedBlock.id ? { ...b, expression: e.target.value } : b
                        )
                      )
                    }
                    className="w-full h-10 sm:h-9 px-3 rounded-lg border border-slate-200 text-base sm:text-sm font-mono"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-2">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">X</label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Decrease block X position"
                        onClick={() =>
                          setBlocks((prev) =>
                            prev.map((b) =>
                              b.id === selectedBlock.id ? { ...b, x: Math.max(40, b.x - 20) } : b
                            )
                          )
                        }
                        className="px-2.5 h-10 sm:h-9 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 hover:bg-slate-50 shrink-0"
                      >
                        -20
                      </button>
                      <input
                        type="number"
                        step={20}
                        value={selectedBlock.x}
                        onChange={(e) =>
                          setBlocks((prev) =>
                            prev.map((b) =>
                              b.id === selectedBlock.id ? { ...b, x: Number(e.target.value) } : b
                            )
                          )
                        }
                        className="w-full min-w-0 h-10 sm:h-9 px-2 rounded-lg border border-slate-200 text-base sm:text-sm font-mono text-center"
                      />
                      <button
                        type="button"
                        aria-label="Increase block X position"
                        onClick={() =>
                          setBlocks((prev) =>
                            prev.map((b) =>
                              b.id === selectedBlock.id ? { ...b, x: Math.min(660, b.x + 20) } : b
                            )
                          )
                        }
                        className="px-2.5 h-10 sm:h-9 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 hover:bg-slate-50 shrink-0"
                      >
                        +20
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Y</label>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Decrease block Y position"
                        onClick={() =>
                          setBlocks((prev) =>
                            prev.map((b) =>
                              b.id === selectedBlock.id ? { ...b, y: Math.max(40, b.y - 20) } : b
                            )
                          )
                        }
                        className="px-2.5 h-10 sm:h-9 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 hover:bg-slate-50 shrink-0"
                      >
                        -20
                      </button>
                      <input
                        type="number"
                        step={20}
                        value={selectedBlock.y}
                        onChange={(e) =>
                          setBlocks((prev) =>
                            prev.map((b) =>
                              b.id === selectedBlock.id ? { ...b, y: Number(e.target.value) } : b
                            )
                          )
                        }
                        className="w-full min-w-0 h-10 sm:h-9 px-2 rounded-lg border border-slate-200 text-base sm:text-sm font-mono text-center"
                      />
                      <button
                        type="button"
                        aria-label="Increase block Y position"
                        onClick={() =>
                          setBlocks((prev) =>
                            prev.map((b) =>
                              b.id === selectedBlock.id ? { ...b, y: Math.min(280, b.y + 20) } : b
                            )
                          )
                        }
                        className="px-2.5 h-10 sm:h-9 rounded-lg border border-slate-200 text-xs font-mono text-slate-700 hover:bg-slate-50 shrink-0"
                      >
                        +20
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">Select a block to edit its expression.</p>
            )}
          </div>
        </div>
      )}

      {labTab === 'plotter' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-semibold text-slate-950">
                  {plotData.title}
                </h2>
                <p className="text-xs font-mono text-slate-500 mt-0.5 tabular-nums">
                  {plotData.annotation}
                </p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-lg bg-slate-50 p-2">
              <svg viewBox="0 0 600 260" className="w-full h-[220px] sm:h-[280px] block" data-testid="graph-plotter">
                {/* Gridlines */}
                {[0.25, 0.5, 0.75].map((frac) => (
                  <line
                    key={frac}
                    x1={54}
                    y1={20 + frac * 204}
                    x2={580}
                    y2={20 + frac * 204}
                    stroke="#e2e8f0"
                    strokeDasharray="4 4"
                  />
                ))}
                {/* Axes */}
                <line x1={54} y1={20} x2={54} y2={224} stroke="#64748b" strokeWidth={1.5} />
                <line x1={54} y1={224} x2={580} y2={224} stroke="#64748b" strokeWidth={1.5} />

                {/* Axis bounds */}
                <text x={48} y={28} textAnchor="end" fontSize={10} fill="#475569">
                  {svgPlotPath.yMax.toFixed(1)}
                </text>
                <text x={48} y={224} textAnchor="end" fontSize={10} fill="#475569">
                  {svgPlotPath.yMin.toFixed(1)}
                </text>
                <text x={54} y={242} fontSize={10} fill="#475569">
                  {svgPlotPath.xMin.toFixed(1)}
                </text>
                <text x={580} y={242} textAnchor="end" fontSize={10} fill="#475569">
                  {svgPlotPath.xMax.toFixed(1)}
                </text>
                <text x={317} y={252} textAnchor="middle" fontSize={11} fontWeight={500} fill="#0f172a">
                  {plotData.xLabel}
                </text>

                {/* Signal Curve */}
                <path
                  d={svgPlotPath.path}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth={2.5}
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
            <h2 className="font-display text-sm font-semibold text-slate-950">
              Engineering Curve Controls
            </h2>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-600">Signal / System Preset</label>
              <select
                aria-label="Engineering plot preset"
                value={plotMode}
                onChange={(e) =>
                  handleSwitchPlotMode(
                    e.target.value as
                      | 'bode_lpf'
                      | 'step_second_order'
                      | 'fourier_rect'
                      | 'diode_iv'
                  )
                }
                className="w-full h-11 sm:h-9 px-3 rounded-lg border border-slate-200 text-sm sm:text-xs font-medium"
              >
                <option value="bode_lpf">Bode Magnitude (Low-Pass Filter)</option>
                <option value="step_second_order">2nd-Order Control Step Response</option>
                <option value="fourier_rect">Fourier Transform Sinc |X(f)|</option>
                <option value="diode_iv">PN Diode Forward I-V Curve</option>
              </select>
            </div>

            {plotMode === 'bode_lpf' && (
              <>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Cutoff Frequency f_c</span>
                    <span className="font-mono tabular-nums">{paramA.toFixed(0)} Hz</span>
                  </div>
                  <input
                    type="range"
                    min={100}
                    max={10000}
                    step={100}
                    value={paramA}
                    onChange={(e) => setParamA(Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Filter Order</span>
                    <span className="font-mono tabular-nums">{paramB}</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={paramB}
                    onChange={(e) => setParamB(Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
              </>
            )}

            {plotMode === 'step_second_order' && (
              <>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Damping Ratio ζ</span>
                    <span className="font-mono tabular-nums">{paramA.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={0.1}
                    max={1.8}
                    step={0.05}
                    value={paramA}
                    onChange={(e) => setParamA(Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Natural Freq ω_n</span>
                    <span className="font-mono tabular-nums">{paramB.toFixed(1)} rad/s</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={12}
                    step={0.5}
                    value={paramB}
                    onChange={(e) => setParamB(Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
              </>
            )}

            {plotMode === 'fourier_rect' && (
              <>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Pulse Width τ</span>
                    <span className="font-mono tabular-nums">{paramA.toFixed(1)} ms</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={5}
                    step={0.25}
                    value={paramA}
                    onChange={(e) => setParamA(Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Pulse Amplitude A</span>
                    <span className="font-mono tabular-nums">{paramB.toFixed(1)} V</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={5}
                    step={0.5}
                    value={paramB}
                    onChange={(e) => setParamB(Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
              </>
            )}

            {plotMode === 'diode_iv' && (
              <>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Reverse Saturation Scale</span>
                    <span className="font-mono tabular-nums">{paramA.toFixed(1)} µA</span>
                  </div>
                  <input
                    type="range"
                    min={0.2}
                    max={5}
                    step={0.2}
                    value={paramA}
                    onChange={(e) => setParamA(Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Thermal Voltage V_T</span>
                    <span className="font-mono tabular-nums">{paramB.toFixed(1)} mV</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={35}
                    step={0.5}
                    value={paramB}
                    onChange={(e) => setParamB(Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

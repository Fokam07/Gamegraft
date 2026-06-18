import { useCallback, useMemo, useState } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  type NodeMouseHandler,
  type Node,
  type Edge,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { JobNode } from './JobNode';
import {
  buildNodes,
  buildEdges,
  type JobNodeData,
  type JobEdgeData,
} from '../utils/graphBuilder';
import type { JobWithPole, LocalEdge, Pole } from '../types';

const NODE_TYPES = { jobNode: JobNode };

interface InteractiveMapProps {
  jobs: JobWithPole[];
  edges: LocalEdge[];
  poles: Pole[];
  activePoleFilter: string | null;
  onJobSelect: (job: JobWithPole) => void;
}

export function InteractiveMap({
  jobs,
  edges: localEdges,
  activePoleFilter,
  onJobSelect,
}: InteractiveMapProps) {
  const [hoveredJobId, setHoveredJobId] = useState<string | null>(null);

  // ─── Source de vérité ReactFlow (positions draggables préservées) ──────────
  const [nodes, , onNodesChange] = useNodesState<Node<JobNodeData>>(buildNodes(jobs));
  const [edges, , onEdgesChange] = useEdgesState<Edge<JobEdgeData>>(buildEdges(localEdges));

  // ─── Ensemble des IDs connectés au nœud survolé ───────────────────────────
  const connectedIds = useMemo<Set<string>>(() => {
    if (!hoveredJobId) return new Set();
    const ids = new Set<string>([hoveredJobId]);
    for (const e of edges) {
      if (e.source === hoveredJobId) ids.add(e.target);
      if (e.target === hoveredJobId) ids.add(e.source);
    }
    return ids;
  }, [hoveredJobId, edges]);

  // ─── Nœuds calculés (highlight / dim) ────────────────────────────────────
  const computedNodes = useMemo<Node<JobNodeData>[]>(() => {
    return nodes.map((node) => {
      const job = node.data.job;
      const hoverActive = hoveredJobId !== null;
      const filterActive = activePoleFilter !== null;

      let isHighlighted = false;
      let isDimmed = false;

      if (hoverActive) {
        isHighlighted = connectedIds.has(node.id);
        isDimmed = !connectedIds.has(node.id);
      } else if (filterActive) {
        isHighlighted = job.poleId === activePoleFilter;
        isDimmed = job.poleId !== activePoleFilter;
      }

      return { ...node, data: { ...node.data, isHighlighted, isDimmed } };
    });
  }, [nodes, hoveredJobId, connectedIds, activePoleFilter]);

  // ─── Arêtes calculées ─────────────────────────────────────────────────────
  const computedEdges = useMemo<Edge<JobEdgeData>[]>(() => {
    return edges.map((edge) => {
      const hoverActive = hoveredJobId !== null;
      const isConnected = edge.source === hoveredJobId || edge.target === hoveredJobId;

      // Couleur néon = pôle du job source
      const sourceJob = jobs.find((j) => j.id === edge.source);
      const poleColor = sourceJob?.pole.color ?? '#38bdf8';

      // Filtre pôle : l'arête est active si au moins un bout appartient au pôle
      const filterActive = activePoleFilter !== null;
      const targetJob = jobs.find((j) => j.id === edge.target);
      const poleEdgeActive =
        sourceJob?.poleId === activePoleFilter ||
        targetJob?.poleId === activePoleFilter;

      let stroke = 'rgba(148, 163, 184, 0.22)';
      let strokeWidth = 1.5;
      let strokeOpacity = 1;

      if (hoverActive) {
        if (isConnected) {
          stroke = poleColor;
          strokeWidth = 2.5;
        } else {
          strokeOpacity = 0.06;
        }
      } else if (filterActive) {
        if (poleEdgeActive) {
          stroke = poleColor;
          strokeWidth = 2;
        } else {
          strokeOpacity = 0.06;
        }
      }

      return {
        ...edge,
        style: { stroke, strokeWidth, strokeOpacity, transition: 'stroke 0.2s ease, stroke-width 0.2s ease, stroke-opacity 0.2s ease' },
      };
    });
  }, [edges, hoveredJobId, activePoleFilter, jobs]);

  // ─── Handlers ─────────────────────────────────────────────────────────────
  const onNodeMouseEnter: NodeMouseHandler = useCallback(
    (_e, node) => setHoveredJobId(node.id),
    [],
  );
  const onNodeMouseLeave: NodeMouseHandler = useCallback(() => setHoveredJobId(null), []);

  const onNodeClick: NodeMouseHandler = useCallback(
    (_e, node) => {
      const job = (node.data as JobNodeData).job;
      onJobSelect(job);
    },
    [onJobSelect],
  );

  return (
    <div className="w-full h-full">
      <ReactFlow
        nodes={computedNodes}
        edges={computedEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={NODE_TYPES}
        onNodeMouseEnter={onNodeMouseEnter}
        onNodeMouseLeave={onNodeMouseLeave}
        onNodeClick={onNodeClick}
        fitView
        fitViewOptions={{ padding: 0.18 }}
        minZoom={0.25}
        maxZoom={2.5}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={30}
          size={1.5}
          color="rgba(148, 163, 184, 0.13)"
        />
        <Controls position="bottom-right" showInteractive={false} />
        <MiniMap
          position="bottom-left"
          nodeColor={(node) => {
            const d = node.data as JobNodeData;
            return d.isDimmed ? 'rgba(148,163,184,0.08)' : d.poleColor;
          }}
          maskColor="rgba(2, 6, 23, 0.75)"
          pannable
          zoomable
        />
      </ReactFlow>
    </div>
  );
}

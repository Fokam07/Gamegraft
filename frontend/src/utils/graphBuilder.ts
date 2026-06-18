import type { Node, Edge } from '@xyflow/react';
import type { JobWithPole, LocalEdge } from '../types';

// ─── Positions fixes pour chaque métier ───────────────────────────────────────
// Layout : Tech(gauche) | Design(centre-gauche) | Art(centre-droit) | Prod(droite)

const JOB_POSITIONS: Record<string, { x: number; y: number }> = {
  'gameplay-programmer':   { x: 60,  y: 200 },
  'graphics-programmer':   { x: 60,  y: 430 },
  'game-designer':         { x: 360, y: 310 },
  'sound-designer':        { x: 360, y: 540 },
  'concept-artist':        { x: 640, y: 130 },
  '3d-environment-artist': { x: 640, y: 360 },
  'producer':              { x: 920, y: 240 },
  'data-analyst':          { x: 920, y: 470 },
};

// ─── Données attachées à chaque nœud React Flow ───────────────────────────────

export interface JobNodeData extends Record<string, unknown> {
  job: JobWithPole;
  poleColor: string;
  isHighlighted: boolean;
  isDimmed: boolean;
}

// ─── Données attachées à chaque arête React Flow ─────────────────────────────

export interface JobEdgeData extends Record<string, unknown> {
  label: string;
}

// ─── Construction des nœuds ───────────────────────────────────────────────────

export function buildNodes(jobs: JobWithPole[]): Node<JobNodeData>[] {
  return jobs.map((job) => ({
    id: job.id,
    type: 'jobNode',
    position: JOB_POSITIONS[job.id] ?? { x: 0, y: 0 },
    data: {
      job,
      poleColor: job.pole.color,
      isHighlighted: false,
      isDimmed: false,
    },
  }));
}

// ─── Construction des arêtes ──────────────────────────────────────────────────

export function buildEdges(edges: LocalEdge[]): Edge<JobEdgeData>[] {
  return edges.map((edge) => ({
    id: edge.id,
    source: edge.source,
    target: edge.target,
    type: 'smoothstep',
    animated: false,
    label: edge.label,
    data: { label: edge.label },
    style: {
      stroke: 'rgba(148, 163, 184, 0.22)',
      strokeWidth: 1.5,
    },
    labelStyle: {
      fill: 'rgba(148, 163, 184, 0.55)',
      fontSize: 10,
      fontFamily: 'Inter, system-ui, sans-serif',
    },
    labelBgStyle: {
      fill: 'rgba(9, 14, 28, 0.88)',
      stroke: 'rgba(148, 163, 184, 0.12)',
      strokeWidth: 1,
    },
    labelBgPadding: [6, 4] as [number, number],
    labelBgBorderRadius: 4,
  }));
}

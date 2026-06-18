import { memo } from 'react';
import { Handle, Position, type NodeProps, type Node } from '@xyflow/react';
import type { JobNodeData } from '../utils/graphBuilder';

type JobNodeType = Node<JobNodeData, 'jobNode'>;

function JobNodeComponent({ data }: NodeProps<JobNodeType>) {
  const { job, poleColor } = data;
  const isHighlighted = (data.isHighlighted as boolean | undefined) ?? false;
  const isDimmed = (data.isDimmed as boolean | undefined) ?? false;

  return (
    <div
      className="relative"
      style={{
        opacity: isDimmed ? 0.18 : 1,
        transition: 'opacity 0.25s ease',
      }}
    >
      {/* Halo néon derrière la carte lors du survol */}
      {isHighlighted && (
        <div
          className="absolute inset-0 rounded-xl -z-10"
          style={{
            boxShadow: `0 0 28px 8px ${poleColor}35`,
            borderRadius: '0.75rem',
          }}
        />
      )}

      {/* Carte */}
      <div
        className="w-52 rounded-xl px-4 py-3 cursor-pointer select-none"
        style={{
          backgroundColor: isHighlighted ? `rgba(9,14,28,0.98)` : 'rgba(15,23,42,0.95)',
          border: `1.5px solid ${isHighlighted ? poleColor : 'rgba(255,255,255,0.08)'}`,
          boxShadow: isHighlighted
            ? `0 0 0 1px ${poleColor}30, 0 8px 32px rgba(0,0,0,0.5)`
            : '0 4px 20px rgba(0,0,0,0.35)',
          transition: 'border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
        }}
      >
        {/* Badge pôle */}
        <div className="flex items-center gap-1.5 mb-2">
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: poleColor }}
          />
          <span
            className="text-xs font-semibold tracking-widest uppercase truncate"
            style={{ color: poleColor, opacity: 0.9 }}
          >
            {job.pole.name}
          </span>
        </div>

        {/* Titre */}
        <p className="text-sm font-semibold text-slate-100 leading-snug mb-2.5">
          {job.title}
        </p>

        {/* Salaire */}
        <div
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5"
          style={{
            backgroundColor: `${poleColor}18`,
            border: `1px solid ${poleColor}30`,
          }}
        >
          <span
            className="text-xs font-mono font-semibold"
            style={{ color: poleColor }}
          >
            {job.averageSalary.toLocaleString('fr-FR')} €
          </span>
          <span className="text-xs text-slate-600">/an</span>
        </div>
      </div>

      {/* Handles React Flow — invisibles, simples points d'ancrage */}
      <Handle type="target"  position={Position.Left}   style={{ opacity: 0, width: 8, height: 8, left: -4 }} />
      <Handle type="source"  position={Position.Right}  style={{ opacity: 0, width: 8, height: 8, right: -4 }} />
      <Handle type="target"  position={Position.Top}    style={{ opacity: 0, width: 8, height: 8, top: -4 }} />
      <Handle type="source"  position={Position.Bottom} style={{ opacity: 0, width: 8, height: 8, bottom: -4 }} />
    </div>
  );
}

export const JobNode = memo(JobNodeComponent);

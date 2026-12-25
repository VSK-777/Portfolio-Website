"use client";
import React from 'react';
import { ArrowDown, Cpu, Database, Globe, Server, ShieldCheck } from 'lucide-react';

interface ProjectArchitectureProps {
  layers: string[];
  projectName: string;
  compact?: boolean;
}

const LAYER_META = [
  { label: 'Client & Interface', Icon: Globe, accent: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
  { label: 'Security & API Edge', Icon: ShieldCheck, accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20' },
  { label: 'Application Core', Icon: Server, accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20' },
  { label: 'Data, Storage & AI', Icon: Database, accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
];

export function ProjectArchitecture({
  layers,
  projectName,
  compact = false,
}: ProjectArchitectureProps) {
  const displayLayers = layers.slice(0, 4);

  return (
    <div
      className={`w-full h-full rounded-xl bg-[#060A13] border border-white/10 ${
        compact ? 'p-3' : 'p-4 sm:p-5'
      } flex flex-col justify-between gap-2 overflow-y-auto`}
      aria-label={`${projectName} system architecture flow`}
    >
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-muted-foreground pb-1.5 border-b border-white/10">
        <span className="inline-flex items-center gap-1.5">
          <Cpu size={12} className="text-blue-400" aria-hidden="true" />
          System Architecture
        </span>
        <span className="text-cyan-400 font-mono">{displayLayers.length} Tiers</span>
      </div>

      <div className="flex flex-col flex-1 justify-center gap-1">
        {displayLayers.map((layer, idx) => {
          const meta = LAYER_META[idx % LAYER_META.length];
          const Icon = meta.Icon;

          return (
            <React.Fragment key={idx}>
              <div
                className={`flex items-center gap-2.5 ${
                  compact ? 'px-2.5 py-1.5' : 'px-3 py-2'
                } rounded-lg bg-white/[0.03] border border-white/10`}
              >
                <span
                  className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 ${meta.accent}`}
                >
                  <Icon size={12} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="text-[9px] uppercase tracking-wider text-muted-foreground font-semibold leading-none mb-0.5">
                    {meta.label}
                  </div>
                  <div
                    className={`${
                      compact ? 'text-[11px]' : 'text-xs'
                    } font-medium text-foreground/95 leading-snug break-words`}
                  >
                    {layer}
                  </div>
                </div>
              </div>
              {idx < displayLayers.length - 1 && (
                <div className="flex justify-center text-cyan-400/70" aria-hidden="true">
                  <ArrowDown size={11} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}

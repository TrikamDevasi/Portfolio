"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { XRayComponentNode } from "@/data/portfolioData";
import { playClickSound } from "@/lib/audio";

interface ArchitectureGraphProps {
  nodes: XRayComponentNode[];
  selectedIndex: number;
  onSelect: (index: number) => void;
}

const ArchitectureGraph = ({ nodes, selectedIndex, onSelect }: ArchitectureGraphProps) => {
  const shouldReduceMotion = useReducedMotion();

  const nodeHeight = 52;
  const gapY = 34;
  const svgWidth = 340;
  const svgHeight = Math.max(160, nodes.length * (nodeHeight + gapY) - gapY + 28);
  const boxWidth = 260;
  const startX = (svgWidth - boxWidth) / 2;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${svgWidth} ${svgHeight}`}
        className="w-full max-w-[360px] mx-auto select-none"
        role="img"
        aria-label="Interactive system architecture diagram"
      >
        <defs>
          <filter id="amber-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Edges & Animated Data Packets */}
        {nodes.map((_, idx) => {
          if (idx === nodes.length - 1) return null;
          const y1 = 14 + idx * (nodeHeight + gapY) + nodeHeight;
          const y2 = 14 + (idx + 1) * (nodeHeight + gapY);
          const midX = svgWidth / 2;
          const curveOffset = idx % 2 === 0 ? 18 : -18;
          const pathD = `M ${midX} ${y1} C ${midX + curveOffset} ${y1 + gapY * 0.45}, ${
            midX - curveOffset
          } ${y2 - gapY * 0.45}, ${midX} ${y2}`;
          const pathId = `arch-edge-${idx}`;

          return (
            <g key={pathId}>
              <path
                id={pathId}
                d={pathD}
                fill="none"
                stroke="rgba(79, 93, 64, 0.45)"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              {!shouldReduceMotion && (
                <circle r="3.5" fill="#4F5D40" filter="url(#amber-glow)">
                  <animateMotion
                    dur={`${1.6 + idx * 0.2}s`}
                    repeatCount="indefinite"
                    path={pathD}
                  />
                </circle>
              )}
            </g>
          );
        })}

        {/* Interactive Nodes */}
        {nodes.map((node, idx) => {
          const y = 14 + idx * (nodeHeight + gapY);
          const isSelected = selectedIndex === idx;

          return (
            <motion.g
              key={node.id}
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              onClick={() => {
                playClickSound(1050, 0.03);
                onSelect(idx);
              }}
              className="cursor-pointer"
              style={{ transformOrigin: `${svgWidth / 2}px ${y + nodeHeight / 2}px` }}
            >
              <rect
                x={startX}
                y={y}
                width={boxWidth}
                height={nodeHeight}
                rx={10}
                fill={isSelected ? "#4F5D40" : "#F8F4EC"}
                stroke={isSelected ? "#29231F" : "#C9BDAA"}
                strokeWidth={isSelected ? 1.8 : 1.2}
              />
              <text
                x={startX + 14}
                y={y + 20}
                fill={isSelected ? "#F8F4EC" : "#4F5D40"}
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
                letterSpacing="1.2"
              >
                0{idx + 1} · {node.layer.toUpperCase()}
              </text>
              <text
                x={startX + 14}
                y={y + 38}
                fill={isSelected ? "#111111" : "#F6F3EE"}
                fontSize="12"
                fontFamily="Inter Tight, Inter, sans-serif"
                fontWeight="700"
              >
                {node.label.length > 30 ? `${node.label.slice(0, 28)}…` : node.label}
              </text>
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
};

export default ArchitectureGraph;

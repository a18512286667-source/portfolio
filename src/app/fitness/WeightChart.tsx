"use client";

import { motion } from "framer-motion";

// 体重记录：以后每周在这里加一条
const DATA: { date: string; kg: number }[] = [
  { date: "06-01", kg: 57.5 },
  { date: "06-08", kg: 58.0 },
];

const TARGET = 70;
const W = 640;
const H = 240;
const PAD = { top: 20, right: 20, bottom: 30, left: 40 };

export default function WeightChart() {
  const min = 55;
  const max = 72;
  const x = (i: number) =>
    PAD.left +
    (DATA.length === 1
      ? 0
      : (i / (DATA.length - 1)) * (W - PAD.left - PAD.right));
  const y = (kg: number) =>
    PAD.top + ((max - kg) / (max - min)) * (H - PAD.top - PAD.bottom);

  const path = DATA.map((d, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(d.kg)}`).join(" ");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
      {/* 网格 */}
      {[56, 60, 64, 68, 72].map((kg) => (
        <g key={kg}>
          <line
            x1={PAD.left}
            x2={W - PAD.right}
            y1={y(kg)}
            y2={y(kg)}
            stroke="var(--line)"
            strokeWidth="1"
          />
          <text x={PAD.left - 8} y={y(kg) + 4} textAnchor="end" fontSize="11" fill="var(--muted)">
            {kg}
          </text>
        </g>
      ))}

      {/* 目标线 */}
      <line
        x1={PAD.left}
        x2={W - PAD.right}
        y1={y(TARGET)}
        y2={y(TARGET)}
        stroke="var(--accent)"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />
      <text x={W - PAD.right} y={y(TARGET) - 7} textAnchor="end" fontSize="11" fill="var(--accent)">
        目标 {TARGET}kg
      </text>

      {/* 体重曲线 */}
      <motion.path
        d={path}
        fill="none"
        stroke="var(--primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: "easeOut" }}
      />
      {DATA.map((d, i) => (
        <g key={d.date}>
          <circle cx={x(i)} cy={y(d.kg)} r="4" fill="var(--primary)" />
          <text x={x(i)} y={y(d.kg) - 12} textAnchor="middle" fontSize="11" fill="var(--foreground)">
            {d.kg}
          </text>
          <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="var(--muted)">
            {d.date}
          </text>
        </g>
      ))}
    </svg>
  );
}

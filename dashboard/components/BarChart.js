// components/BarChart.js
import React from "react";
import { ResponsiveBar } from "@nivo/bar";

/**
 * props:
 *  - data: [{ skill: "Comp", avg_score: 65 }]
 *  - height: number (px)
 *  - xAxisAngle: number (degrees, negative rotates clockwise)
 */
export default function BarChart({ data = [], height = 520, xAxisAngle = -30 }) {
  const theme = {
    axis: {
      ticks: { text: { fill: "#bfcadb", fontSize: 13 } },
      legend: { text: { fill: "#e6eef6", fontSize: 14 } },
    },
    grid: { line: { stroke: "rgba(255,255,255,0.04)" } },
    tooltip: { container: { background: "#0f1620", color: "#fff" } },
  };

  // Important margin choices:
  // - left enough for left axis legend (Avg Score)
  // - bottom large so rotated labels are fully visible
  // - right small to maximize bar area
  const margin = { top: 30, right: 20, bottom: 110, left: 64 };

  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveBar
        data={data}
        keys={["avg_score"]}
        indexBy="skill"
        margin={margin}
        padding={0.12} // reduced padding -> wider bars
        valueScale={{ type: "linear" }}
        indexScale={{ type: "band", round: true }}
        colorBy="index"
        colors={["#ff9800"]}
        theme={theme}
        enableGridX={false}
        enableGridY={true}
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 0,
          tickPadding: 10,
          tickRotation: xAxisAngle,
          legend: "Skill",
          legendPosition: "middle",
          legendOffset: 72,
          format: (v) => {
            // short labels for cleaner look
            const map = {
              comprehension: "Comp",
              attention: "Attn",
              focus: "Focus",
              retention: "Reten",
              engagement_time: "Engage",
              Comp: "Comp",
              Attn: "Attn",
              Focus: "Focus",
              Reten: "Reten",
              Engage: "Engage",
            };
            return map[v] ?? v;
          },
        }}
        axisLeft={{
          tickSize: 0,
          tickPadding: 8,
          tickRotation: 0,
          legend: "Avg Score",
          legendPosition: "middle",
          legendOffset: -50,
        }}
        labelSkipWidth={12}
        labelSkipHeight={12}
        enableLabel={false} // disable static labels inside bars
        tooltip={({ id, value, indexValue }) => (
          <div style={{ padding: 8, color: "#fff", background: "#0b1320", borderRadius: 6 }}>
            <div style={{ fontWeight: 700 }}>{indexValue}</div>
            <div>
              {id}: {value}
            </div>
          </div>
        )}
        animate={true}
        motionConfig="gentle"
      />
    </div>
  );
}
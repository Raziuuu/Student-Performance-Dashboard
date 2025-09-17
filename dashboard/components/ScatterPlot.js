// components/ScatterPlot.js
import React from "react";
import { ResponsiveScatterPlot } from "@nivo/scatterplot";

export default function ScatterPlot({ data = [], height = 480 }) {
  const theme = {
    axis: {
      ticks: { text: { fill: "#bfcadb", fontSize: 12 } },
      legend: { text: { fill: "#e6eef6", fontSize: 14 } },
    },
    grid: { line: { stroke: "rgba(255,255,255,0.04)" } },
    tooltip: { container: { background: "#0f1620", color: "#fff" } },
  };

  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveScatterPlot
        data={data}
        margin={{ top: 20, right: 20, bottom: 70, left: 64 }}
        xScale={{ type: "linear", min: 0, max: 100 }}
        yScale={{ type: "linear", min: 0, max: 100 }}
        colors={{ scheme: "paired" }}
        nodeSize={6}
        blendMode="multiply"
        theme={theme}
        axisBottom={{
          orient: "bottom",
          tickSize: 0,
          tickPadding: 8,
          tickRotation: 0,
          legend: "Attention",
          legendPosition: "middle",
          legendOffset: 46,
        }}
        axisLeft={{
          orient: "left",
          tickSize: 0,
          tickPadding: 8,
          tickRotation: 0,
          legend: "Assessment Score",
          legendPosition: "middle",
          legendOffset: -56,
        }}
        legends={[
          {
            anchor: "bottom-left",
            direction: "row",
            justify: false,
            translateX: 20,
            translateY: 50,
            itemWidth: 80,
            itemHeight: 12,
            itemsSpacing: 8,
            symbolSize: 10,
          },
        ]}
        tooltip={({ node }) => {
          // node.data contains { x, y, label, student_id }
          return (
            <div style={{ background: "#0b1320", color: "#fff", padding: 8, borderRadius: 6 }}>
              <div style={{ fontWeight: 700 }}>{node.data.label || "Student"}</div>
              <div>Attention: {node.data.x}</div>
              <div>Score: {node.data.y}</div>
            </div>
          );
        }}
        useMesh={true}
      />
    </div>
  );
}

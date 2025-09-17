"use client";
import React from "react";
import { ResponsiveRadar } from "@nivo/radar";

/**
 * RadarChart
 * props:
 *  - data: [{ skill: "Comprehension", value: 72 }, ...]
 *  - maxValue: number (default 100)
 */
export default function RadarChart({ data = [], maxValue = 100 }) {
  if (!data || data.length === 0) return <div style={{ height: 320 }}>No profile</div>;

  // transform to Nivo radar shape: an array of objects { skill, value }
  const chartData = data.map((d) => ({ skill: d.skill, value: Number(d.value) }));

  const nivoTheme = {
    axis: {
      domain: { line: { stroke: "rgba(255,255,255,0.06)" } },
      ticks: { line: { stroke: "rgba(255,255,255,0.02)" }, text: { fill: "#a9c0d6", fontSize: 12 } },
    },
    grid: { line: { stroke: "rgba(255,255,255,0.03)" } },
    tooltip: { container: { background: "#071218", color: "#e6eef6", fontSize: 13 } },
  };

  return (
    <div style={{ height: 360 }}>
      <ResponsiveRadar
        data={chartData}
        keys={["value"]}
        indexBy="skill"
        maxValue={maxValue}
        margin={{ top: 30, right: 80, bottom: 30, left: 80 }}
        curve="catmullRomClosed"
        borderWidth={2}
        borderColor={{ from: "color" }}
        gridLevels={5}
        gridShape="circular"
        gridLabelOffset={16}
        dotSize={8}
        dotColor={{ from: "color" }}
        dotBorderWidth={2}
        dotBorderColor="#0b1218"
        enableDotLabel={false}
        colors={{ scheme: "paired" }}
        fillOpacity={0.6}
        blendMode="multiply"
        animate={true}
        motionConfig="gentle"
        theme={nivoTheme}
        tooltip={({ indexValue, value, color }) => (
          <div style={{ padding: 8, background: "#071218", color: "#fff", borderRadius: 6 }}>
            <strong style={{ color }}>{indexValue}</strong>
            <div style={{ marginTop: 6 }}>Value: {value}</div>
          </div>
        )}
      />
    </div>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  Container,
  Card,
  CardContent,
  Typography,
  MenuItem,
  Select,
  Box,
  Grid,
} from "@mui/material";

// dynamic client-only imports (ssr: false so charts render only in browser)
const BarChart = dynamic(() => import("../components/BarChart"), { ssr: false });
const ScatterPlot = dynamic(() => import("../components/ScatterPlot"), { ssr: false });
const RadarChart = dynamic(() => import("../components/RadarChart"), { ssr: false });
const StudentTable = dynamic(() => import("../components/StudentTable"), { ssr: false });

export default function Dashboard() {
  const [skillAvgData, setSkillAvgData] = useState(null);
  const [scatterData, setScatterData] = useState(null);
  const [studentsRows, setStudentsRows] = useState(null);
  const [radarProfiles, setRadarProfiles] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/data/radar_profiles.json");
        if (!res.ok) throw new Error("radar_profiles.json fetch failed: " + res.status);
        const rows = await res.json();

        setRadarProfiles(rows || []);

        const rowsForTable = (rows || []).map((r) => ({
          student_id: r.student_id,
          name: r.name,
          class: r.class,
          cluster: r.cluster,
          assessment_score: r.assessment_score,
          comprehension: r.skills?.comprehension ?? null,
          attention: r.skills?.attention ?? null,
          focus: r.skills?.focus ?? null,
          retention: r.skills?.retention ?? null,
          engagement_time: r.skills?.engagement_time ?? null,
        }));
        setStudentsRows(rowsForTable);

        const skills = ["comprehension", "attention", "focus", "retention", "engagement_time"];
        const sums = skills.reduce((acc, s) => ({ ...acc, [s]: 0 }), {});
        (rows || []).forEach((r) => {
          skills.forEach((s) => (sums[s] += Number(r.skills?.[s] ?? 0)));
        });
        const n = (rows || []).length || 1;
        setSkillAvgData(skills.map((s) => ({ skill: s, avg_score: Number((sums[s] / n).toFixed(2)) })));

        const points = (rows || []).map((r) => ({
          x: Number(r.skills?.attention ?? 0),
          y: Number(r.assessment_score ?? 0),
          label: `${r.student_id} — ${r.name}`,
          student_id: r.student_id,
        }));
        setScatterData([{ id: "students", data: points }]);

        if ((rows || []).length > 0) setSelectedStudent(rows[0].student_id);
        setLoading(false);
      } catch (err) {
        console.error("Failed to load data:", err);
        setLoading(false);
      }
    }
    load();
  }, []);

  const selectedRadarData = React.useMemo(() => {
    if (!radarProfiles || !selectedStudent) return null;
    const p = radarProfiles.find((r) => r.student_id === selectedStudent);
    if (!p) return null;
    const labels = ["Comprehension", "Attention", "Focus", "Retention", "Engagement"];
    const values = Array.isArray(p.radar)
      ? p.radar
      : [
          p.skills?.comprehension,
          p.skills?.attention,
          p.skills?.focus,
          p.skills?.retention,
          p.skills?.engagement_time,
        ];
    return labels.map((lab, i) => ({ skill: lab, value: Number(values[i] ?? 0) }));
  }, [radarProfiles, selectedStudent]);

  // both charts use the same height so they visually match perfectly
  const CHART_HEIGHT = 620;

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 6 }}>
      <Typography variant="h4" gutterBottom>
        Cognitive Skills & Student Performance Dashboard
      </Typography>

      {loading ? (
        <Typography>Loading data...</Typography>
      ) : (
        <>
          {/* KPI Cards */}
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ py: 3, px: 2 }}>
                  <Typography variant="h6">Avg Assessment Score</Typography>
                  <Typography variant="h4">64.7</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ py: 3, px: 2 }}>
                  <Typography variant="h6">Focused Achievers</Typography>
                  <Typography variant="h4">1532</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ py: 3, px: 2 }}>
                  <Typography variant="h6">Engaged Learners</Typography>
                  <Typography variant="h4">1946</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ py: 3, px: 2 }}>
                  <Typography variant="h6">Support-Needed</Typography>
                  <Typography variant="h4">1522</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* NEW: charts row using flex so both chart cards are EXACTLY the same width */}
          <Box
            sx={{
              display: "flex",
              gap: "4%",          // space between the two cards (tweak as needed)
              mt: 3,
              // center horizontally and constrain max width so it looks balanced on wide screens
              justifyContent: "center",
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            {/* Left chart (Bar) - uses 48% */}
            <Box sx={{ width: "48%" }}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ px: 2, py: 2 }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Bar Chart (Skill vs Avg)
                  </Typography>
                  <div style={{ width: "100%", height: CHART_HEIGHT }}>
                    {skillAvgData ? (
                      <BarChart data={skillAvgData} height={CHART_HEIGHT} xAxisAngle={-30} />
                    ) : (
                      <div style={{ height: CHART_HEIGHT }}>Loading...</div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Box>

            {/* Right chart (Scatter) - uses 48% */}
            <Box sx={{ width: "48%" }}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ px: 2, py: 2 }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    Scatter Plot (Attention vs Performance)
                  </Typography>
                  <div style={{ width: "100%", height: CHART_HEIGHT }}>
                    {scatterData ? (
                      <ScatterPlot data={scatterData} height={CHART_HEIGHT} />
                    ) : (
                      <div style={{ height: CHART_HEIGHT }}>Loading...</div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Box>
          </Box>

          {/* Radar + Table */}
          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={4}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ px: 2, py: 2 }}>
                  <Typography variant="h6">Student Profile (Radar)</Typography>
                  <Box sx={{ mt: 1, mb: 1 }}>
                    <Select
                      value={selectedStudent || ""}
                      onChange={(e) => setSelectedStudent(e.target.value)}
                      fullWidth
                      size="small"
                    >
                      {radarProfiles.slice(0, 200).map((s) => (
                        <MenuItem key={s.student_id} value={s.student_id}>
                          {s.student_id} — {s.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </Box>
                  <div style={{ width: "100%", minHeight: 360 }}>
                    {selectedRadarData ? <RadarChart data={selectedRadarData} /> : <div style={{ height: 300 }}>Loading...</div>}
                  </div>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={8}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ px: 2, py: 2 }}>
                  <Typography variant="h6">Student Table</Typography>
                  <div style={{ marginTop: 12 }}>
                    {studentsRows ? <StudentTable rows={studentsRows} /> : <div>Loading...</div>}
                  </div>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Container>
  );
}
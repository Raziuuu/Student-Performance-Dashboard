"use client";

import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Box, TextField, Button, Stack } from "@mui/material";

/**
 * props:
 *  - rows: array of objects with columns:
 *      student_id, name, class, cluster, assessment_score,
 *      comprehension, attention, focus, retention, engagement_time
 *  - selectedStudentId (optional) - highlight a selected row
 *  - onSelectRow (optional) - function(student_id) called when a row is clicked
 */
export default function StudentTable({ rows = [], selectedStudentId = null, onSelectRow = null }) {
  const [filter, setFilter] = React.useState("");
  const [pageSize, setPageSize] = React.useState(12);

  const columns = React.useMemo(
    () => [
      { field: "student_id", headerName: "ID", width: 120 },
      { field: "name", headerName: "Name", width: 180, flex: 1 },
      { field: "class", headerName: "Class", width: 120 },
      { field: "cluster", headerName: "Persona", width: 140 },
      {
        field: "assessment_score",
        headerName: "Score",
        width: 120,
        type: "number",
        sortable: true,
        renderCell: (params) => {
          const v = Number(params.value ?? 0);
          const color = v > 75 ? "#7be495" : v > 50 ? "#ffd54a" : "#ff6b6b";
          return (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 99,
                  background: color,
                  boxShadow: `0 0 8px ${color}44`,
                }}
              />
              <div style={{ minWidth: 28 }}>{v}</div>
            </div>
          );
        },
      },
      {
        field: "comprehension",
        headerName: "Comprehension",
        width: 140,
        type: "number",
      },
      {
        field: "attention",
        headerName: "Attention",
        width: 120,
        type: "number",
        renderCell: (params) => {
          const v = Number(params.value ?? 0);
          const color = v > 75 ? "#7be495" : v > 50 ? "#ffd54a" : "#ff6b6b";
          return (
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: color,
                  boxShadow: `0 0 10px ${color}44`,
                }}
              />
              <div style={{ minWidth: 24 }}>{v}</div>
            </div>
          );
        },
      },
      { field: "focus", headerName: "Focus", width: 120, type: "number" },
      { field: "retention", headerName: "Retention", width: 120, type: "number" },
      { field: "engagement_time", headerName: "Engagement", width: 130, type: "number" },
    ],
    []
  );

  // Filter rows by search string (search across all values)
  const filtered = React.useMemo(() => {
    if (!filter) return rows;
    const q = filter.toLowerCase();
    return rows.filter((r) =>
      Object.values(r)
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [rows, filter]);

  // Export the currently filtered rows to CSV
  const exportCsv = React.useCallback(() => {
    if (!filtered || filtered.length === 0) return;

    const csvColumns = [
      "student_id",
      "name",
      "class",
      "cluster",
      "assessment_score",
      "comprehension",
      "attention",
      "focus",
      "retention",
      "engagement_time",
    ];

    const header = csvColumns.join(",") + "\n";
    const body = filtered
      .map((r) =>
        csvColumns
          .map((c) => {
            const val = r[c] ?? "";
            const s = String(val).replaceAll('"', '""');
            return `"${s}"`;
          })
          .join(",")
      )
      .join("\n");

    const csv = header + body;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "students_filtered.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [filtered]);

  // handle row click -> optionally call onSelectRow callback
  const handleRowClick = (params) => {
    if (onSelectRow && params?.row?.student_id) {
      onSelectRow(params.row.student_id);
    }
  };

  return (
    <Box sx={{ height: 520, width: "100%" }}>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
        <TextField
          size="small"
          placeholder="Search (id, name, class, persona...)"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          sx={{ width: 320 }}
        />
        <Button variant="outlined" size="small" onClick={exportCsv}>
          Export CSV
        </Button>
      </Stack>

      <DataGrid
        rows={filtered}
        columns={columns}
        pageSize={pageSize}
        onPageSizeChange={(newSize) => setPageSize(newSize)}
        rowsPerPageOptions={[12, 25, 50]}
        disableSelectionOnClick
        getRowId={(row) => row.student_id}
        density="comfortable"
        onRowClick={handleRowClick}
        sx={{
          border: "none",
          bgcolor: "transparent",
          ".MuiDataGrid-columnHeaders": {
            background: "rgba(255,255,255,0.02)",
            borderBottom: "1px solid rgba(255,255,255,0.03)",
          },
          ".MuiDataGrid-virtualScroller": {
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.01) 0%, rgba(255,255,255,0.00) 100%)",
          },
          ".MuiDataGrid-row": {
            transition: "transform 160ms ease, box-shadow 160ms ease, background 160ms ease",
            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow: "0 10px 24px rgba(2,8,23,0.55)",
              background: "linear-gradient(90deg, rgba(255,255,255,0.015), transparent)",
            },
            "&.Mui-selected, &.Mui-selected:hover": {
              background: "linear-gradient(90deg, rgba(255,255,255,0.02), transparent)",
              boxShadow: "inset 0 0 0 2px rgba(255,160,60,0.08)",
            },
          },
          ".MuiDataGrid-cell": {
            borderBottom: "1px solid rgba(255,255,255,0.03)",
            color: "text.primary",
          },
          ".MuiDataGrid-footerContainer": {
            borderTop: "1px solid rgba(255,255,255,0.03)",
            background: "transparent",
          },
        }}
      />
    </Box>
  );
}

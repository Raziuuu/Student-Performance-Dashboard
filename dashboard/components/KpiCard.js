"use client";
import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";

export default function KpiCard({ title, value, accent = "#ff9800", subtitle }) {
  return (
    <motion.div whileHover={{ translateY: -6 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
      <Card sx={{ borderRadius: 2 }}>
        <Box sx={{ height: 6, background: `linear-gradient(90deg, ${accent}, rgba(255,255,255,0.03))` }} />
        <CardContent>
          <Typography variant="subtitle2" color="text.secondary">
            {title}
          </Typography>
          <Typography variant="h4" sx={{ mt: 1 }}>
            {value}
          </Typography>
          {subtitle && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              {subtitle}
            </Typography>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

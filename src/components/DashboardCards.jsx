
import React from "react";
import { Grid, Card, CardContent, Typography, Box } from "@mui/material";
import { People, Assignment, ShoppingCart, TrendingUp } from "@mui/icons-material";

export default function DashboardCards({ stats }) {
  const iconMap = {
    "Total Users": <People sx={{ fontSize: 36, color: "#1976d2" }} />,
    "Total Courses": <Assignment sx={{ fontSize: 36, color: "#388e3c" }} />,
    "Total Orders": <ShoppingCart sx={{ fontSize: 36, color: "#f57c00" }} />,
    "Revenue": <TrendingUp sx={{ fontSize: 36, color: "#d32f2f" }} />,
  };

  return (
    <Grid container spacing={3}>
      {stats.map((stat, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
              transition: "0.3s",
              "&:hover": { transform: "translateY(-5px)", boxShadow: "0 12px 30px rgba(0,0,0,0.12)" },
            }}
          >
            <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box>{iconMap[stat.title]}</Box>
              <Box>
                <Typography variant="subtitle2" sx={{ color: "#666", fontWeight: 500 }}>
                  {stat.title}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: "#333" }}>
                  {stat.value}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}


import React from "react";
import { Card, CardContent, Typography, Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function DashboardChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "New Users",
        data: [12, 19, 8, 14, 20, 25],
        borderColor: "#1976d2",
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, "rgba(25, 118, 210, 0.3)");
          gradient.addColorStop(1, "rgba(25, 118, 210, 0)");
          return gradient;
        },
        tension: 0.4,
        fill: true,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: "#1976d2",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
      {
        label: "New ",
        data: [3, 5, 2, 6, 4, 8],
        borderColor: "#388e3c",
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, "rgba(56, 142, 60, 0.3)");
          gradient.addColorStop(1, "rgba(56, 142, 60, 0)");
          return gradient;
        },
        tension: 0.4,
        fill: true,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: "#388e3c",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: { font: { size: 14, weight: "bold" }, color: "#333" },
      },
      title: {
        display: true,
        text: "Analytics Overview (Last 6 Months)",
        font: { size: 18, weight: "bold" },
        color: "#444",
      },
      tooltip: {
        backgroundColor: "#fff",
        titleColor: "#333",
        bodyColor: "#555",
        borderColor: "#ddd",
        borderWidth: 1,
        padding: 10,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 5, font: { size: 12 }, color: "#666" },
        grid: { color: "rgba(0,0,0,0.05)" },
      },
      x: {
        ticks: { font: { size: 12 }, color: "#666" },
        grid: { display: false },
      },
    },
  };

  const summaryData = [
    { month: "Jan", users: 12, users: 3 },
    { month: "Feb", users: 19, users: 5 },
    { month: "Mar", users: 8, users: 2 },
    { month: "Apr", users: 14, users: 6 },
    { month: "May", users: 20, users: 4 },
    { month: "Jun", users: 25, users: 8 },
  ];

  return (
    <Card sx={{ borderRadius: 3, boxShadow: "0 8px 25px rgba(0,0,0,0.08)", height: "450px" }}>
      <CardContent sx={{ p: 3, height: "100%" }}>
        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, color: "#333" }}>
          Users & users Growth
        </Typography>
        <Box sx={{ display: "flex", gap: 4, height: "calc(100% - 40px)", mt: 2 }}>
          {/* Chart */}
          <Box sx={{ flex: 2, height: "100%" }}>
            <Line data={data} options={options} />
          </Box>

          {/* Table */}
          <Box sx={{ flex: 1, overflowY: "auto" }}>
            <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Month</TableCell>
                    <TableCell align="right">Users</TableCell>
                    <TableCell align="right">users</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {summaryData.map((row) => (
                    <TableRow key={row.month}>
                      <TableCell>{row.month}</TableCell>
                      <TableCell align="right">{row.users}</TableCell>
                      <TableCell align="right">{row.users}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

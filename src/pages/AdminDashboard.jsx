
import React, { useState } from "react";
import {
  Box,
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  CssBaseline,
  Avatar,
  Button,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from "@mui/material";
import {
  Menu as MenuIcon,
  People as PeopleIcon,
  Logout as LogoutIcon,
  Dashboard as DashboardIcon
} from "@mui/icons-material";
import UsersTable from "../components/UsersTable";
import DashboardCards from "../components/DashboardCards";
import DashboardChart from "../components/DashboardChart";

const drawerWidth = 240;

export default function AdminDashboard() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const user = JSON.parse(localStorage.getItem("user"));

  const stats = [
    { title: "Total Users", value: 120, color: "#1976d2" },
    { title: "Total Courses", value: 35, color: "#388e3c" },
    { title: "Active Instructors", value: 8, color: "#f57c00" },
    { title: "Pending Approvals", value: 5, color: "#d32f2f" },
  ];

  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <Box>
        <Box sx={{ p: 3, textAlign: "center" }}>
          <Avatar sx={{ width: 64, height: 64, mx: "auto", mb: 1 }}>
            {user?.email[0].toUpperCase()}
          </Avatar>
          <Typography variant="h6">Admin Panel</Typography>
          <Typography variant="caption" color="text.secondary">Welcome {user?.role}</Typography>
        </Box>
        <Divider />
        <List>
          <ListItem button selected={activePage === "dashboard"} onClick={() => setActivePage("dashboard")}>
            <ListItemIcon><DashboardIcon /></ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItem>
          <ListItem button selected={activePage === "users"} onClick={() => setActivePage("users")}>
            <ListItemIcon><PeopleIcon /></ListItemIcon>
            <ListItemText primary="Users" />
          </ListItem>
        </List>
      </Box>

      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="outlined"
          startIcon={<LogoutIcon />}
          onClick={() => { localStorage.clear(); window.location.href = "/login"; }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(!mobileOpen)}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Admin Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
        {activePage === "dashboard" && (
          <>
            <DashboardCards stats={stats} />
            <DashboardChart />
          </>
        )}
        {activePage === "users" && <UsersTable />}
      </Box>
    </Box>
  );
}

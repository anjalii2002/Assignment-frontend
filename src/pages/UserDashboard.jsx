

import React, { useEffect, useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  AppBar,
  Toolbar,
  IconButton,
  CssBaseline,
  Avatar,
  Card,
  CardContent,
  CardHeader,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Stack,
  useTheme,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  AccountCircle,
  Settings,
  ExitToApp,
  Menu as MenuIcon,
  Verified as VerifiedIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

const dummyActivities = [
  { activity: "Logged in", time: "2 hours ago" },
  { activity: "Updated profile", time: "1 day ago" },
  { activity: "Changed password", time: "3 days ago" },
];

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) setUser(JSON.parse(userData));
  }, []);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const drawer = (
    <div>
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", p: 3 }}>
        <Avatar
          src={user?.profileImage && `http://localhost:5000/uploads/${user.profileImage}`}
          sx={{ width: 90, height: 90, mb: 1 }}
        >
          {!user?.profileImage && user?.name?.charAt(0)}
        </Avatar>
        <Typography variant="h6">{user?.name || "User"}</Typography>
        <Typography variant="body2" color="text.secondary">{user?.role}</Typography>
      </Box>
      <Divider />
      <List>
        <ListItem button onClick={() => navigate("/user/dashboard")}>
          <ListItemIcon><DashboardIcon /></ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button onClick={() => navigate("/profile")}>
          <ListItemIcon><AccountCircle /></ListItemIcon>
          <ListItemText primary="Profile" />
        </ListItem>
        <ListItem button onClick={() => navigate("/reset-password")}>
          <ListItemIcon><Settings /></ListItemIcon>
          <ListItemText primary="Reset Password" />
        </ListItem>
        <ListItem button onClick={handleLogout}>
          <ListItemIcon><ExitToApp /></ListItemIcon>
          <ListItemText primary="Logout" />
        </ListItem>
      </List>
    </div>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          background: theme.palette.primary.main,
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap>Dashboard</Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mt: 8,
        }}
      >
        {user ? (
          <>
            <Typography variant="h4" gutterBottom>
              Welcome, {user.name || user.email.split("@")[0]} 👋
            </Typography>

            <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
              {/* Profile Card */}
              <Card sx={{ flex: 1, borderRadius: 3, boxShadow: 4 }}>
                <CardHeader
                  avatar={
                    <Avatar
                      src={user?.profileImage && `http://localhost:5000/uploads/${user.profileImage}`}
                      sx={{ width: 56, height: 56 }}
                    >
                      {!user?.profileImage && user?.name?.charAt(0)}
                    </Avatar>
                  }
                  title={user.name}
                  subheader={user.role}
                />
                <CardContent>
                  <Typography>Email: {user.email}</Typography>
                  <Typography sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                    <VerifiedIcon color={user.isVerified ? "success" : "disabled"} sx={{ mr: 1 }} />
                    {user.isVerified ? "Verified" : "Not Verified"}
                  </Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    sx={{ mt: 2 }}
                    onClick={() => navigate("/profile")}
                  >
                    View Profile
                  </Button>
                </CardContent>
              </Card>

              <TableContainer component={Paper} sx={{ flex: 1 }}>
                <Typography variant="h6" sx={{ p: 2 }}>Recent Activity</Typography>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Activity</TableCell>
                      <TableCell>Time</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {dummyActivities.map((act, idx) => (
                      <TableRow key={idx}>
                        <TableCell>{act.activity}</TableCell>
                        <TableCell>{act.time}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Stack>
          </>
        ) : (
          <Typography>Loading user data...</Typography>
        )}
      </Box>
    </Box>
  );
};

export default UserDashboard;

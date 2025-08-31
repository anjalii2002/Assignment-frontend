import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Stack,
  Divider,
  Grid,
} from "@mui/material";

const ProfilePage = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) setUser(JSON.parse(userData));
  }, []);

  if (!user) return <Typography>Loading profile...</Typography>;

  return (
    <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
      <Card sx={{ width: "100%", maxWidth: 700, borderRadius: 4, boxShadow: 6 }}>
     
        <Stack
          direction="row"
          spacing={3}
          alignItems="center"
          sx={{ p: 3, backgroundColor: "primary.main", color: "white", borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
        >
          <Avatar
            src={user?.profileImage && `http://localhost:5000/uploads/${user.profileImage}`}
            sx={{ width: 100, height: 100, border: "2px solid white" }}
          >
            {!user?.profileImage && user?.name?.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: "bold" }}>
              {user.name}
            </Typography>
            <Typography variant="body1">{user.role}</Typography>
          </Box>
        </Stack>

      
        <Divider />

        <CardContent sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Personal Information
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1"><strong>Email:</strong> {user.email}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body1">
                <strong>Verified:</strong> {user.isVerified ? "✅ Yes" : "❌ No"}
              </Typography>
            </Grid>
            {user.phone && (
              <Grid item xs={12} sm={6}>
                <Typography variant="body1"><strong>Phone:</strong> {user.phone}</Typography>
              </Grid>
            )}
            {user.createdAt && (
              <Grid item xs={12} sm={6}>
                <Typography variant="body1">
                  <strong>Account Created:</strong> {new Date(user.createdAt).toLocaleDateString()}
                </Typography>
              </Grid>
            )}
            {user.address && (
              <Grid item xs={12}>
                <Typography variant="body1"><strong>Address:</strong> {user.address}</Typography>
              </Grid>
            )}
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProfilePage;

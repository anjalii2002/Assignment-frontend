import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Box, Typography, Alert, Button } from "@mui/material";

export default function VerifyEmailPage() {
  const { token } = useParams();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/verify-email/${token}`);
        setMessage(res.data.msg);
        setTimeout(() => navigate("/login"), 3000); // redirect to login
      } catch (err) {
        setError(err.response?.data?.msg || "Invalid token");
      }
    };
    verifyEmail();
  }, [token, navigate]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: "#f5f5f5",
        p: 2,
      }}
    >
      <Box sx={{ bgcolor: "white", p: 4, borderRadius: 3, boxShadow: 3, maxWidth: 400 }}>
        <Typography variant="h5" gutterBottom sx={{ textAlign: "center" }}>
          Verify Email
        </Typography>

        {message && <Alert severity="success">{message}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}

        <Button
          variant="contained"
          fullWidth
          sx={{ mt: 2 }}
          onClick={() => navigate("/login")}
        >
          Go to Login
        </Button>
      </Box>
    </Box>
  );
}

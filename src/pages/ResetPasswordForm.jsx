
import React, { useState } from "react";
import axios from "axios";
import { Box, TextField, Button, Typography, Alert, Paper } from "@mui/material";

const ResetPasswordForm = () => {
  const BACKEND_URL = "http://localhost:5000"; 

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await axios.post(`${BACKEND_URL}/api/request-password-reset`, { email });
      setMessage(res.data.msg);
    } catch (err) {
      setError(err.response?.data?.msg || "Something went wrong");
    }
  };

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
      <Paper
        elevation={6}
        sx={{
          width: 400,
          p: 4,
          borderRadius: 3,
          bgcolor: "white",
          boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ fontWeight: "bold", textAlign: "center" }}>
          Reset Password
        </Typography>

        <Typography variant="body2" sx={{ mb: 2, textAlign: "center", color: "gray" }}>
          Enter your email address and we’ll send you a link to reset your password.
        </Typography>

        {message && (
          <Alert severity="success" sx={{ mb: 2 }}>
            {message}
          </Alert>
        )}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <TextField
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            margin="normal"
            required
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{
              mt: 2,
              py: 1.5,
              fontWeight: "bold",
              textTransform: "none",
              borderRadius: 2,
            }}
          >
            Send Reset Link
          </Button>
        </form>

        <Typography variant="caption" sx={{ display: "block", mt: 2, textAlign: "center", color: "gray" }}>
          Note: Make sure you enter the email address associated with your account. A reset link will be sent there.
        </Typography>
      </Paper>
    </Box>
  );
};

export default ResetPasswordForm;

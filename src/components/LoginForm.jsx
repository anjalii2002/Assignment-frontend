


// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { TextField, Button, Container, Typography, Box, Alert, Paper } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function Login() {
//   const { register, handleSubmit } = useForm();
//   const navigate = useNavigate();
//   const [error, setError] = useState(""); 

//   const onSubmit = async (data) => {
//     try {
//       const res = await axios.post("http://localhost:5000/api/login", data);

//       // save tokens + user data
//       localStorage.setItem("accessToken", res.data.accessToken);
//       localStorage.setItem("refreshToken", res.data.refreshToken);
//       localStorage.setItem("user", JSON.stringify(res.data.user));

//       // redirect by role
//       if (res.data.user.role === "admin") {
//         navigate("/admin");
//       } else {
//         navigate("/user/dashboard");
//       }
//     } catch (err) {
//       console.error(err);
//       setError(err.response?.data?.msg || "Invalid login credentials!");
//     }
//   };

//   return (
//     <Container
//       maxWidth="sm"
//       sx={{
//         minHeight: "100vh",
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//         bgcolor: "#f5f5f5",
//       }}
//     >
//       <Paper elevation={6} sx={{ p: 4, borderRadius: 3, width: "100%" }}>
       

//         {error && (
//           <Alert
//             severity="error"
//             sx={{ mb: 2 }}
//             onClose={() => setError("")} 
//           >
//             {error}
//           </Alert>
//         )}

//         <form onSubmit={handleSubmit(onSubmit)}>
//           <TextField
//             fullWidth
//             margin="normal"
//             label="Email"
//             {...register("email", { required: true })}
//           />
//           <TextField
//             fullWidth
//             margin="normal"
//             type="password"
//             label="Password"
//             {...register("password", { required: true })}
//           />
//           <Button
//             fullWidth
//             type="submit"
//             variant="contained"
//             color="primary"
//             sx={{ mt: 2, py: 1.5, fontWeight: "bold", borderRadius: 2 }}
//           >
//             Login
//           </Button>
//         </form>

//         <Typography variant="body2" sx={{ mt: 2, textAlign: "center", color: "gray" }}>
//           Make sure your email is verified before logging in.
//         </Typography>
//       </Paper>
//     </Container>
//   );
// }


import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { TextField, Button, Container, Typography, Alert, Paper, Stack } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:5000/api/login", data);

      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      localStorage.setItem("user", JSON.stringify(res.data.user));

    
localStorage.setItem("role", res.data.user.role); 


      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user/dashboard");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || "Invalid login credentials!");
    }
  };

  return (
    <Container
      maxWidth="xs"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "50vh",
        bgcolor: "#f0f2f5",
        padding: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          borderRadius: 3,
          width: "100%",
          maxWidth: 360,
          display: "flex",
          flexDirection: "column",
        }}
      >
        

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Email"
              {...register("email", { required: true })}
            />
            <TextField
              fullWidth
              label="Password"
              type="password"
              {...register("password", { required: true })}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ py: 1.5, fontWeight: "bold", borderRadius: 2 }}
            >
              Login
            </Button>
          </Stack>
        </form>

        <Typography
          variant="body2"
          sx={{ mt: 3, textAlign: "center", color: "gray" }}
        >
          Make sure your email is verified before logging in.
        </Typography>
      </Paper>
    </Container>
  );
}

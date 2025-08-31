

import { useForm } from "react-hook-form"; 
import { TextField, Button, Stack, Avatar, Typography } from "@mui/material";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";  

export default function SignupForm() {
  const { register, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm();
  const [preview, setPreview] = useState(null);
  const navigate = useNavigate();  

  
  const password = watch("password");

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("password", data.password);
      if (data.profileImage && data.profileImage[0]) {
        formData.append("profileImage", data.profileImage[0]);
      }

      const response = await axios.post("http://localhost:5000/api/register", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Signup successful , check your email to verify!");
      console.log("Signup Success:", response.data);

      reset();
      setPreview(null);

      navigate("/login");

    } catch (error) {
      console.error("Signup Error:", error.response?.data || error.message);
      alert(error.response?.data?.msg || "Signup failed ");
    }
  };

  // Preview image
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setValue("profileImage", e.target.files);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data">
      <Stack spacing={2} sx={{ maxWidth: 400, margin: "auto" }}>
       
        <TextField
          label="Name"
          fullWidth
          {...register("name", { required: "Name is required" })}
          error={!!errors.name}
          helperText={errors.name?.message}
        />

      
        <TextField
          label="Email"
          fullWidth
          {...register("email", { required: "Email is required" })}
          error={!!errors.email}
          helperText={errors.email?.message}
        />

      
        <TextField
          label="Password"
          type="password"
          fullWidth
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Min 6 characters" },
          })}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        
        <TextField
          label="Confirm Password"
          type="password"
          fullWidth
          {...register("confirmPassword", {
            required: "Confirm password is required",
            validate: (value) => value === password || "Passwords do not match",
          })}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />

      
        <Button variant="outlined" component="label">
          Upload Profile Image
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleImageChange} 
          />
        </Button>
        {errors.profileImage && (
          <Typography color="error" variant="body2">
            {errors.profileImage.message}
          </Typography>
        )}

       
        {preview && (
          <Avatar
            src={preview}
            alt="Profile Preview"
            sx={{ width: 80, height: 80, margin: "auto" }}
          />
        )}

      
        <Button type="submit" variant="contained" fullWidth>
          Sign Up
        </Button>
      </Stack>
    </form>
  );
}

import { Box, Button, IconButton, InputAdornment, TextField, Typography, Alert } from '@mui/material'
import React, { useState } from 'react'
import { useFormik } from "formik";
import * as Yup from 'yup';
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from 'lucide-react';
import { mockService } from "../../../services/mockService";
import { useAppDispatch } from '@/store/store';
import { loginSuccess } from '@/store/slices/authSlice';

const AuthLogin = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string().required("Password is required"),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      setErrorMsg(null);
      
      try {
        const response = await mockService.loginWithCredentials(values.email, values.password);
        
        if (response && response.data) {
           const { token, refreshToken, user } = response.data;
           
           // Normalize user role
           const normalizedUser = {
             ...user,
             role: typeof user.role === 'object' ? (user.role.name || user.role.role) : user.role
           };

           sessionStorage.setItem("accessToken", token);
           sessionStorage.setItem("refreshToken", refreshToken);
           sessionStorage.setItem("userData", JSON.stringify(normalizedUser));
           
           // Update Redux state
           dispatch(loginSuccess(normalizedUser));

           if (normalizedUser.role === "Masters" || normalizedUser.role === "Admin") {
              navigate("/dashboard");
           } else {
              navigate("/dashboard");
           }
        }
      } catch (error: any) {
        console.error("Login Check failed", error);
        setErrorMsg(error.message || "Invalid credentials");
      } finally {
        setIsLoading(false);
      }
    },
  });

  const handleClickShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  return (
    <Box component="form" onSubmit={formik.handleSubmit} noValidate sx={{ width: '100%' ,mt:2}}>
      
      {errorMsg && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errorMsg}
        </Alert>
      )}

      {/* Email Field */}
      <Box sx={{ mb: 1 }}>
        <Typography
          variant="body1"
          component="label"
          htmlFor="email"
          sx={{ display: 'block', mb: 1, color: 'text.primary' }}
        >
          Email
        </Typography>
        <TextField
          id="email"
          variant="outlined"
          placeholder="Enter your email"
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
          fullWidth
          size="medium"
        />
      </Box>

      {/* Password Field */}
      <Box sx={{ mb: 2}}>
        <Typography
          variant="body1"
          component="label"
          htmlFor="password"
          sx={{ display: 'block', mb: 1, color: 'text.primary' }}
        >
          Password
        </Typography>
        <TextField
          id="password"
          variant="outlined"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          name="password"
          value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.password && Boolean(formik.errors.password)}
          helperText={formik.touched.password && formik.errors.password}
          fullWidth
          size="medium"
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton 
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end"
                  size="small"
                >
                  {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Login Button */}
      <Button
        color="primary"
        variant="contained"
        fullWidth
        type="submit"
        disabled={isLoading}
        size="large"
        sx={{ 
          mb: 3,
          py: 1.5,
          fontWeight: "bold",
          fontSize: "1rem",
          textTransform: 'none',        }}
      >
        {isLoading ? 'Signing In...' : 'Login'}
      </Button>
    </Box>
  )
}

export default AuthLogin;
// src/components/LoginComponent.tsx
import React from "react";
import { Box, Card, Typography, useMediaQuery, useTheme } from "@mui/material";
// import backgroundImage from '@/assets/background/bg.jpg';
import  Loginback from '@/assets/background/loginImg.png';
import AuthLogin from "./AuthLogin";
import { ReactComponent as LogoDarkRTL } from "@/assets/logo/logoIcon.svg";

const LoginComponent: React.FC = () => {

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); 
  

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        flexDirection: isMobile ? "column" : "row",
      }}
    >
       {!isMobile && (
        <Box
          sx={{
            flex: 1,
            m:1,
            borderRadius: '10px',
            background: `linear-gradient(153.84deg, #2C1538 0%, #491365 55.77%, #2C1538 78.85%, #4B066F 100%)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: 'relative',
            overflow: 'hidden',
          }}
        > 
          
          <Box sx={{ p: 2, color: "#fff",gap:2,display:'flex',flexDirection:'column' }}>
            <LogoDarkRTL />
            <Typography variant="h4">Welcome to</Typography>
            <Typography variant="h4"> Hospital Management System</Typography>
            <Typography variant="h6" color="text.secondary"> Secure • Intelligent • Seamless</Typography>
          </Box>
          <Box
  sx={{
    flex: 1,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-end",
    width: "100%",
    minHeight: '200px',
    position: 'relative',
    left:70
  }}
>
  <Box
    component="img"
    src={Loginback}
    alt="Login"
    sx={{
      width: "100%",        // let it expand full width of parent
      maxWidth: "600px",    // optional cap so it doesn’t get too huge
      height: "auto",       // maintain aspect ratio
      objectFit: "contain", // keeps full image visible
    }}
  />
</Box>
        </Box>
      )}
      {/* Left side: Form */}
      <Box
        sx={{
          flex: 1.4,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          // p: { xs: 2, md: 4 },
          backgroundImage: `${!isMobile ? "none" : `linear-gradient(153.84deg, #2C1538 0%, #491365 55.77%, #2C1538 78.85%, #4B066F 100%)} `}`,
        }}
      > 
        <Card 
        sx={{
            width: { xs: "80%", sm: 400 },
            // flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            px: 4,
            py: 6,
            background:'#fff',
            border:`${!isMobile ? "none" :  "1px solid black"}`,
            boxShadow:`${!isMobile ? "none" : "0px 4px 8px rgba(0, 0, 0, 0.1)"}`,

        }}>
        <Typography variant="h2" color="primary" gutterBottom>
Login to your Account           </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          {/* Welcome back */}
        </Typography>
        <Typography variant="body1" color="text.primary" gutterBottom>
          Welcome back! Please enter your details
        </Typography>
        <AuthLogin/>
        </Card>
      </Box>

      {/* Right side: Image */}
     
    </Box>
  );
};

export default LoginComponent;

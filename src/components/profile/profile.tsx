import {
  Avatar,
  Box,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { ReactComponent as VIcon } from "@/assets/icons/v.svg";
import Logout from "./logout/logout";
import img1 from "@/assets/profile/user-9.jpg";
// import { useNavigate } from "react-router-dom";

const ProfileMenu = () => {
  const storedUser = sessionStorage.getItem("userData");
  const userData = storedUser ? JSON.parse(storedUser) : null;
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  // const navigate = useNavigate();

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // const handleProfile = () => {
  //   // Handle profile click
  //   handleClose();
  //   navigate("/settings");
  // };
  // Dark/Light mode state (example, you can connect to your store)

  return (
    <>
        <Avatar
          alt="Remy Sharp"
          src={img1}
          sx={{
            width: 45,
            height: 45,
            cursor: "pointer",
            color: "primary.main",
             display: {
      xs: "block", // show on xs
      sm: "none",  // hide on sm
      md: "none", // show on md
      lg: "block", // show on lg+
    },
          }}
          onClick={handleClick}
        />
        <IconButton
          color="primary"
          aria-label="logout"
          size="small"
          onClick={handleClick}
          sx={{
         display: {
      xs: "none",  // hide on xs
      sm: "block", // show only on sm
      md: "block",  // hide on md
      lg: "none",  // hide on lg+
    },
        }}
        >
          <VIcon />
        </IconButton>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        PaperProps={{
          sx: {
            width: { xs: 250, sm: "auto", md: "auto", lg: 280 } ,
            maxWidth: "100%",
            mt: 1, // Reduced margin for better positioning
            overflow: "visible",
            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
            "&:before": {
              content: '""',
              display: "block",
              position: "absolute",
              top: -5, // Adjusted to be closer to the anchor
              right: 20, // Position arrow under the avatar/icon
              width: 10,
              height: 10,
              bgcolor: "background.paper",
              transform: "rotate(45deg)",
              zIndex: 0,
            },
          },
        }}
      >

          <MenuItem
            sx={{
              py: 1,
              pointerEvents: "none",
              "&.Mui-selected": { backgroundColor: "transparent" },
              "&.Mui-focusVisible": { backgroundColor: "transparent" },
              "&:hover": { backgroundColor: "transparent" },
              display: { xs: "flex", sm: "none", md: "none", lg: "flex" }, 
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
              <Avatar
                alt="Mathew Anderson"
                src={img1}
                sx={{
                  width: 80,
                  height: 80,
                  mr: 2,
                }}
              />
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  {userData?.firstName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {userData?.role?.name}
                </Typography>
                <Typography variant="body2" >
                  {userData?.email}
                </Typography>
              </Box>
            </Box>
          </MenuItem>


   <Divider sx={{ display: { xs: "flex", sm: "none", md: "flex", lg: "flex" } }}/>
           {/* <MenuItem onClick={handleProfile}>Profile</MenuItem> */}
        <MenuItem>
          <Logout />
        </MenuItem>
      </Menu>
    </>
  );
};

export default ProfileMenu;

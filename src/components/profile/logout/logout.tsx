import { Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from "@mui/material"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ReactComponent as LogoutIcon } from '@/assets/logo/logout.svg';

const Logout = () => {
  const [openLogoutDialog, setOpenLogoutDialog] = useState(false);
  const nav = useNavigate()
    
  const handleLogoutClick = () => {
    setOpenLogoutDialog(true);
  };

  const handleConfirmLogout = () => {
    setOpenLogoutDialog(false);
    sessionStorage.clear();
    nav('/auth/login');
    
    // Here you can call your logout logic, e.g., clearing token, redirecting
  };

  const handleCancelLogout = () => {
    setOpenLogoutDialog(false);
  };
  return (
    <>
    <Box sx={{width:'100%',display:'flex',alignItems:'center',gap:2}} onClick={handleLogoutClick}>Logout<LogoutIcon/></Box>
    <Dialog open={openLogoutDialog} onClose={handleCancelLogout}>
        <DialogTitle>Confirm Logout</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to logout? Your current session will be ended.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelLogout} color="primary" variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleConfirmLogout} color="primary" variant="contained">
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default Logout
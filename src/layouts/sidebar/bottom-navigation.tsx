import { useLocation, useNavigate } from "react-router-dom";
import {
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Paper,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import { motion } from "framer-motion";
import Menuitems from "./menu-items";
import { useAppSelector, type RootState } from "@/store/store";

const MotionDiv = motion.div;

const StyledBottomNavigationAction = styled(BottomNavigationAction)(() => ({
  minWidth: 60,
  maxWidth: 60,
  padding: 6,
  "& .MuiBottomNavigationAction-label": {
    display: "none",
  },
}));

const BottomNav: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const customizer = useAppSelector((state: RootState) => state.customizer);
  const itemsToRender = [...Menuitems];



  return (
    <Paper
      sx={{
        position: "fixed",
        bottom: 0,
        left: "50%",
        transform: "translateX(-50%)",
        width: "100%",
          backgroundColor:customizer?.activeMode === 'dark' ? "#1c252e" : "primary.main",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
        borderRadius: "12px 12px 0 0",
        overflowX: "auto",
        whiteSpace: "nowrap",
        "&::-webkit-scrollbar": { display: "none" },
      }}
      elevation={0}
    >
      <BottomNavigation
        showLabels={false}
        value={pathname}
        onChange={(_, newValue) => navigate(newValue)}
        sx={{
          justifyContent: "space-evenly",
          padding: "8px 16px",
          background: "transparent",
          display: "flex",
          minWidth: "fit-content",
        }}
      >
        {itemsToRender.map((item) => {
          const Icon = item.icon;
          const selected =
            pathname === item.href || pathname.startsWith(item.href + "/");

          return (
            <StyledBottomNavigationAction
              key={item.id}
              value={item.href}
              icon={
                <MotionDiv
                  whileTap={{ scale: 0.9 }}
                  animate={{
                    scale: selected ? 1.2 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 40,
                    height: 48,
                    borderRadius: "50%", // ✅ Always circular highlight
                    
                  }}
                >
                    <Box sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 40,
          height: 40,
          borderRadius: "50%",
          bgcolor: selected ? "#fff" : "transparent",
          color: selected ? "primary.main" : "#fff",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            bgcolor: "primary.light",
            color: "#fff",
          },
        }}>
                        <Icon />
                    </Box>
                  
                </MotionDiv>
              }
            />
          );
        })}
      </BottomNavigation>
    </Paper>
  );
};

export default BottomNav;

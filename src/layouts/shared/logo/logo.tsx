import { useAppSelector, type RootState } from "@/store/store";
import { Box, styled, Typography, useMediaQuery } from "@mui/material";
import { Link } from "react-router-dom";
import { ReactComponent as LogoDarkRTL } from "@/assets/logo/logoIcon.svg";

const Logo = () => {
  const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up('lg'));
  const customizer = useAppSelector((state: RootState) => state.customizer);
  const isCollapsed = customizer.isCollapse && lgUp;
  const LinkStyled = styled(Link)(() => ({
    height: customizer.TopbarHeight,
    width: customizer.isCollapse ? "40px" : "180px",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    gap: "8px",
    textDecoration: "none",
  }));

  
  return (
    <Box sx={{ height: customizer.TopbarHeight, display: "flex", alignItems: "center" }}>
      <LinkStyled to="/" sx={{width:'100%'}}>
        {/* Icon Box */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "8px",
            p:.8,
            color:'#fff',
          }}
        >
          <LogoDarkRTL />
        </Box>

        {/* Text */}
        {!isCollapsed && (
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              color: lgUp?"primary.main":customizer?.activeMode === 'dark' ? "inherit" : 'primary.main',
              whiteSpace: "nowrap",
            }}
          >
            {/* HMS */}
            {lgUp ? 'Hospital Management System':'HMS'}
          </Typography>
        )}
      </LinkStyled>
    </Box>
  );
};

export default Logo;

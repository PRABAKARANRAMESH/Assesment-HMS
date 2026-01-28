import { Box, IconButton, useMediaQuery } from "@mui/material"
import {ReactComponent as MenuIcon } from '@/assets/icons/menu.svg';
import {ReactComponent as LeftIcon } from '@/assets/icons/left.svg';
import {ReactComponent as RightIcon } from '@/assets/icons/right.svg';
import { useAppDispatch, useAppSelector, type RootState } from "@/store/store";
import { toggleSidebar, toggleMobileSidebar } from '@/store/slices/customizerSlice';

const CollapseAppBarIcon = () => {
        const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up('lg'));
    const lgDown = useMediaQuery((theme: any) => theme.breakpoints.down('lg'));
  
    // drawer
    const customizer:any = useAppSelector((state: RootState) => state.customizer);
     const isCollapsed = customizer.isCollapse && !customizer.isSidebarHover;
    const dispatch = useAppDispatch();
  return (
    <Box sx={{color:'grey.500',}}>
         <IconButton
          sx={{ color: customizer?.activeMode === 'dark' ? "inherit" : !lgUp?'primary.main':'#ffff' }}
          aria-label="menu"
          onClick={lgUp ? () => dispatch(toggleSidebar()) : () => dispatch(toggleMobileSidebar())}
          size="small"
        >
           {lgDown ? (
              <MenuIcon  />
            ) : isCollapsed ? (
              <Box sx={{ color: 'inherit', display: 'flex' }}>
                <RightIcon width={20} height={20}/>
              </Box>
            ) : (
              <Box sx={{ color: 'inherit', display: 'flex' }}>
                <LeftIcon width={20} height={20}/>
              </Box>
            )}
        </IconButton>
    </Box>
  )
}

export default CollapseAppBarIcon
import { useMediaQuery, Box, Drawer, useTheme } from '@mui/material';
import { useAppSelector, useAppDispatch, type RootState } from '@/store/store';
import {
  //  hoverSidebar, 
  toggleMobileSidebar } from '@/store/slices/customizerSlice';
import SidebarItems from './sidebar-items';
import Logo from '../shared/logo/logo';
import Scrollbar from '@/components/custom-scroll/Scrollbar';
import CollapseAppBarIcon from '../collapse/collapse-appbar-icon';
import { Profile } from './profile/Profile';

const Sidebar = () => {
  const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up('lg'));
  const customizer = useAppSelector((state: RootState) => state.customizer);
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const toggleWidth =
    customizer.isCollapse && !customizer.isSidebarHover
      ? customizer.MiniSidebarWidth
      : customizer.SidebarWidth;

  if (lgUp) {
    
    return (
      <Box
        sx={{
          width: toggleWidth,
          transition: 'width 0.3s ease',
          flexShrink: 0,
          ...(customizer.isCollapse && {
            position: 'absolute',
          }),
          
        }}
      >
        <Drawer
          anchor="left"
          open
          // onMouseEnter={onHoverEnter}
          // onMouseLeave={onHoverLeave}
          variant="permanent"
          PaperProps={{
            sx: {
              transition: theme.transitions.create('width', {
                duration: theme.transitions.duration.standard,
              }),
              width: toggleWidth,
              backgroundColor: customizer?.activeMode === 'dark' ? theme.palette.background.paper : theme.palette.primary.main,
              color: customizer?.activeMode === 'dark' ? theme.palette.text.primary : theme.palette.primary.contrastText,
              boxSizing: 'border-box',
              border: 'none',
            },
          }}
        >
          <Box
            sx={{
              height: '100%',
              overflowX:'hidden',
              marginTop: `${customizer.TopbarHeight}px`,
              transition: 'width 0.3s ease',
            }}
          >
           
            <Scrollbar sx={{ height: 'calc(100% - 170px)' }}>
              <SidebarItems />
            </Scrollbar>
            <Box sx={{mb:5}}>
            </Box>
            <Box sx={{
              position:'absolute',
              bottom:-10,
              width:'100%',
              mb:2,
              display:'flex',
              justifyContent: toggleWidth === customizer.MiniSidebarWidth ? 'center' : 'flex-end',
              px: 2,
              alignItems:'center',
            }}>
              <CollapseAppBarIcon/>
            </Box>
          </Box>
        </Drawer>
      </Box>
    );
  }

  return (
    <Drawer
      anchor="right"
      open={customizer.isMobileSidebar}
      onClose={() => dispatch(toggleMobileSidebar())}
      variant="temporary"
      PaperProps={{
        sx: {
          width: 270,
          backgroundColor: customizer?.activeMode === 'dark' ? theme.palette.background.paper : theme.palette.primary.main,
          color: customizer?.activeMode === 'dark' ? theme.palette.text.primary : theme.palette.primary.contrastText,
          border: '0 !important',
          boxShadow: (theme) => theme.shadows[8],
          transition: 'width 0.3s ease',
        },
      }}
    >
      <Box px={2}>
        <Logo/>
      </Box>

      <Scrollbar sx={{ height: 'calc(100% - 190px)' }}>
              <SidebarItems />
      </Scrollbar>
      <Profile />
    </Drawer>
  );
};

export default Sidebar;

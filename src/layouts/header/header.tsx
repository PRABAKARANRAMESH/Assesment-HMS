import {  AppBar,  Box, Toolbar, styled,  } from '@mui/material';
import { 
   useAppSelector } from '@/store/store';
import {type RootState}  from '@/store/store';
import CollapseAppBarIcon from '../collapse/collapse-appbar-icon';
import Logo from '../shared/logo/logo';
import ProfileMenu from '@/components/profile/profile';
const Header = () => {
    const customizer = useAppSelector((state: RootState) => state.customizer);
  
    const AppBarStyled = styled(AppBar)(({ theme }) => ({
      boxShadow: 'none',
      background: theme.palette.background.paper,
      justifyContent: 'center',
      backdropFilter: 'blur(4px)',
      border:'1px solid ',
      borderColor:theme.palette.divider,
      [theme.breakpoints.up('lg')]: {
        minHeight: customizer.TopbarHeight,
      },
    }));
    const ToolbarStyled = styled(Toolbar)(({ theme }) => ({
      width: '100%',
      color: theme.palette.text.secondary,
      paddingLeft:"10px !important",
    }));
    

    return(
        <AppBarStyled position="sticky" color="default">
            <ToolbarStyled>
                <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                    <Logo />
                </Box>
                
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {/* Profile visible on desktop */}
                    <Box sx={{ display: { xs: 'none', lg: 'block' } }}>
                        <ProfileMenu />
                    </Box>

                    {/* Menu Toggle visible on all mobile/tablet (xs, sm, md) */}
                    <Box sx={{ display: { lg: 'none', xs: 'flex' }, alignItems: 'center' }}>
                        <CollapseAppBarIcon />
                    </Box>
                </Box>
            </ToolbarStyled>
        </AppBarStyled>
    );
}

export default Header
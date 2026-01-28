import { Box, Avatar, Typography,  useMediaQuery, } from '@mui/material';
import img1 from '@/assets/profile/user-9.jpg';
import { useAppSelector, type RootState } from '@/store/store';
import ProfileMenu from '@/components/profile/profile';

export const Profile = () => {
  const customizer = useAppSelector((state: RootState) => state.customizer);
  const lgUp = useMediaQuery((theme: any) => theme.breakpoints.up('lg'));
  const hideMenu = lgUp ? customizer.isCollapse && !customizer.isSidebarHover : '';
const storedUser = sessionStorage.getItem("userData");
const userData = storedUser ? JSON.parse(storedUser) : null;


  return (
    <Box
      display={'flex'}
      alignItems="center"
      gap={2}
      borderRadius={2}
      sx={{ m: !hideMenu ? 3 : 1, py: !hideMenu ? 2 : 1,px: !hideMenu ? 2 : 1, bgcolor: `${'white'}` }}
    >
        
      {!hideMenu ? (
        <>
          <Avatar alt="Remy Sharp" src={img1} />

          <Box>
            <Typography variant="h6" color='primary'>{userData?.firstName} </Typography>
            <Typography variant="caption" color='text.secondary'>{userData?.email}</Typography>
          </Box>
          <Box sx={{ ml: 'auto' }}>
            <ProfileMenu/>
          </Box>
        </>
      ) : (
        <Avatar  alt="Remy Sharp" src={img1} />
      )}
    </Box>
  );
};

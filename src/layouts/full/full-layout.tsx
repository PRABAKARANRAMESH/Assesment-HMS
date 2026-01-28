import { styled,  Box, useTheme, useMediaQuery } from '@mui/material';
import type { FC } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../sidebar/sidebar';
import Header from '../header/header';
import { useAppSelector, type RootState } from '@/store/store';
import BottomNav from '../sidebar/bottom-navigation';
import PaymentModal from '@/components/payment/PaymentModal';

const MainWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  width: '100%',
  backgroundColor: theme.palette.background.default,
}));

const PageWrapper = styled(Box)(() => ({
  display: 'flex',
  flexGrow: 1,
  flexDirection: 'column',
  zIndex: 1,
  overflow: 'hidden',
}));

const ContentWrapper = styled(Box)(() => ({
  display: 'flex',
  flexGrow: 1,
  overflow: 'hidden',
}));

const MainContent = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'auto',
  backgroundColor: theme.palette.background.paper,
  width:'100%',
  paddingBottom:"4px",
  paddingRight:"4px",
  paddingLeft:"2px",
  '::-webkit-scrollbar': {
    width: 8,
    height: 8,
  },
  '::-webkit-scrollbar-thumb': {
    borderRadius: 8,
    backgroundColor: 'rgba(0 0 0 / 0.4)',
  },

}));

const FullLayout: FC = () => {
  const customizer = useAppSelector((state: RootState) => state.customizer);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));


 
  return (
    <MainWrapper>
      {/* Header */}
      <Header   
 />
      
      <PageWrapper 
        className="page-wrapper"
        sx={{
            width:`cal(100%) - ${customizer.MiniSidebarWidth}px`,
          height: `calc(100vh - ${customizer.TopbarHeight}px)`,
          ...(customizer.isCollapse && {
          [theme.breakpoints.up('lg')]: {
              marginLeft: `${customizer.MiniSidebarWidth}px` 
          },
          }),
        }}
      >
        <ContentWrapper>
          {/* Sidebar */}
          {!isMobile && <Sidebar />}
          
          {/* Main Content Area */}
          <MainContent sx={{
            width: `calc(100% - ${customizer.MiniSidebarWidth}px)`,
            height: isMobile 
              ? `calc(100vh - ${customizer.TopbarHeight}px - 56px)` 
              : `calc(100vh - ${customizer.TopbarHeight}px)`,
          }}>
            <Outlet  />
          </MainContent>
        </ContentWrapper>
        {isMobile && <BottomNav/>}
      </PageWrapper>
      <PaymentModal />
    </MainWrapper>
  );
};

export default FullLayout;
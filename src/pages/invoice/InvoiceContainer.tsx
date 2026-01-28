import React from 'react';
import { Box, Typography, styled } from '@mui/material';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import CommonTabs, { type TabItem } from '@/components/common/common-tab';
import { useAppSelector } from '@/store/store';

const MainContent = styled(Box)(({ theme }) => ({
  flexGrow: 1,
  display: 'flex',
  flexDirection: 'column',
  overflow: 'auto',
  backgroundColor: theme.palette.background.paper,
  width: '100%',
  paddingBottom: '4px',
  paddingRight: '4px',
  paddingLeft: '2px',
  '::-webkit-scrollbar': {
    width: 8,
    height: 8,
  },
  '::-webkit-scrollbar-thumb': {
    borderRadius: 8,
    backgroundColor: 'rgba(0 0 0 / 0.4)',
  },
}));

const tabs: TabItem[] = [
  { label: 'All', path: '/invoices/all' },
  { label: 'Pending', path: '/invoices/pending' },
  { label: 'Paid', path: '/invoices/paid' },
  { label: 'Overdue', path: '/invoices/overdue' },
];

const InvoiceContainer: React.FC = () => {
  const { user } = useAppSelector(state => state.auth);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  
  const isAdmin = user?.role === 'Admin' || user?.role === 'Masters';
  
  const filteredTabs = tabs.filter(tab => {
    if (isAdmin) {
      return true;
    }
    return tab.label === 'Pending' || tab.label === 'Overdue';
  });

  // Role-aware redirection
  React.useEffect(() => {
    if (!isAdmin) {
      // If at base path or an unauthorized tab like 'all' or 'paid'
      if (pathname === '/invoices' || pathname === '/invoices/' || pathname === '/invoices/all' || pathname === '/invoices/paid') {
        navigate('/invoices/pending', { replace: true });
      }
    }
  }, [isAdmin, pathname, navigate]);


  return (
    <MainContent>
      <Box sx={{ p: 3 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 2,
            mb: 2,
          }}
        >
          <Box>
            <Typography variant="h4" color='primary'>Invoices</Typography>
            <Typography color="textSecondary">Manage and track your client invoices</Typography>
          </Box>
        </Box>

        <Box sx={{ mb: 3 }}>
          <CommonTabs tabs={filteredTabs} />
        </Box>

        <Box
        sx={{display:'flex',flexGrow:1,width:'100%',height:{xs:'100%',md:'80%'}}}
      >
          <Outlet />
        </Box>
      </Box>
    </MainContent>
  );
};

export default InvoiceContainer;

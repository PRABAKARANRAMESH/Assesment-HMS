import { Box, Card, CardContent, Typography } from '@mui/material';
import AuthLogin from '../../../components/auth/login/AuthLogin';

const LoginPage = () => {
  return (
    <Box 
      sx={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(to right bottom, #43cea2, #185a9d)'
      }}
    >
      <Card sx={{ maxWidth: 450, width: '100%', p: 2 }}>
        <CardContent>
          <Typography variant="h4" align="center" gutterBottom color="primary" sx={{ fontWeight: 'bold' }}>
            Hospital Management System
          </Typography>
          <Typography variant="body1" align="center" color="text.secondary" mb={4}>
            Please sign in to continue
          </Typography>

          <AuthLogin />
        </CardContent>
      </Card>
    </Box>
  );
};

export default LoginPage;

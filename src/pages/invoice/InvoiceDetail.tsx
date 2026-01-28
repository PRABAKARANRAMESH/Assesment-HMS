import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Box, Card, CardContent, Typography, Button, 
  Grid, Chip, CircularProgress, Stack, Divider 
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { mockService } from '@/services/mockService';
import type { Invoice } from '@/store/slices/invoiceSlice';
import { openPaymentModal } from '@/store/slices/uiSlice';
import { useAppSelector, useAppDispatch } from '@/store/store';

const InvoiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [invoice, setInvoice] = useState<Invoice | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  
  // Get latest status from redux if available, else rely on local fetch
  const reduxInvoice = useAppSelector(state => 
    state.invoices.invoices.find(inv => inv.id === id)
  );

  useEffect(() => {
    const fetchInvoice = async () => {
        if (id) {
            const data = await mockService.getInvoiceDetails(id);
            setInvoice(data);
            setLoading(false);
        }
    };
    fetchInvoice();
  }, [id]);

  // Prefer redux state if available (for live status updates)
  const currentInvoice = reduxInvoice || invoice;

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!currentInvoice) {
    return <Typography variant="h6" sx={{ p: 4 }}>Invoice not found.</Typography>;
  }

  return (
    <Box sx={{ p: 3 }}>
        <Button 
            startIcon={<ArrowBackIcon />} 
            onClick={() => navigate('/invoices')}
            sx={{ mb: 2 }}
            variant="contained"
        >
            Back to List
        </Button>

        <Card variant="outlined" sx={{borderLeft:"5px solid" ,borderColor:'primary.main' }}>
            <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Typography variant="h4">Invoice #{currentInvoice.id}</Typography>
                    <Chip 
                        label={currentInvoice.status} 
                        color={
                            currentInvoice.status === 'Paid' ? 'success' : 
                            currentInvoice.status === 'Overdue' ? 'error' : 'warning'
                        }
                        variant="filled"
                    />
                </Box>
                <Divider sx={{ mb: 3 }} />

                <Grid container spacing={3}>
                    <Grid size={{xs:12,md:6}}>
                        <Stack spacing={2}>
                            <Box>
                                <Typography variant="subtitle2" color="text.secondary">Client</Typography>
                                <Typography variant="h6">{currentInvoice.clientName}</Typography>
                            </Box>
                            <Box>
                                <Typography variant="subtitle2" color="text.secondary">Issued Date</Typography>
                                <Typography variant="body1">{currentInvoice.issuedDate}</Typography>
                            </Box>
                            <Box>
                                <Typography variant="subtitle2" color="text.secondary">Due Date</Typography>
                                <Typography variant="body1">{currentInvoice.dueDate}</Typography>
                            </Box>
                        </Stack>
                    </Grid>
                    <Grid size={{xs:12,md:6}}>
                        <Box sx={{ textAlign: { md: 'right' } }}>
                            <Typography variant="subtitle2" color="text.secondary">Total Amount</Typography>
                            <Typography variant="h3" color="primary.main">
                                ${currentInvoice.amount.toLocaleString()}
                            </Typography>
                            
                            {currentInvoice.status !== 'Paid' && (
                                <Button 
                                    variant="contained" 
                                    size="large" 
                                    sx={{ mt: 2 }}
                                    onClick={() => dispatch(openPaymentModal({ invoiceId: currentInvoice.id, amount: currentInvoice.amount }))}
                                >
                                    Pay Now
                                </Button>
                            )}
                        </Box>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    </Box>
  );
};

export default InvoiceDetail;

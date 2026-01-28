import { useState } from 'react';
import { 
  Dialog, DialogTitle, DialogContent, DialogActions, 
  Button, TextField, Typography, CircularProgress, Alert, Box
} from '@mui/material';
import { closePaymentModal } from '@/store/slices/uiSlice';
import { mockService } from '@/services/mockService';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { updateInvoiceStatus } from '@/store/slices/invoiceSlice';
import { useSnackbar } from '@/context/snack-bar-context/snackbar';

const PaymentModal = () => {
  const { isPaymentModalOpen, selectedInvoiceId, paymentAmount } = useAppSelector((state) => state.ui);
  const dispatch = useAppDispatch();
  const { showMessage } = useSnackbar();
  
  const handleClose = () => {
    dispatch(closePaymentModal());
    setFormData({ cardNumber: '', expiry: '', cvc: '' });
    setErrors({});
  };
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    cardNumber: '',
    expiry: '',
    cvc: ''
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    // Card Number: 16 digits
    if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }

    // Expiry: MM/YY format
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiry)) {
      newErrors.expiry = 'Use MM/YY format';
    } else {
      const [month, year] = formData.expiry.split('/').map(Number);
      const now = new Date();
      const currentYear = now.getFullYear() % 100;
      const currentMonth = now.getMonth() + 1;
      if (year < currentYear || (year === currentYear && month < currentMonth)) {
        newErrors.expiry = 'Card has expired';
      }
    }

    // CVC: 3 or 4 digits
    if (!/^\d{3,4}$/.test(formData.cvc)) {
      newErrors.cvc = 'CVC must be 3 or 4 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async () => {
    if (!selectedInvoiceId) return;
    if (!validateForm()) return;

    setLoading(true);
    setError(null);

    try {
      const result = await mockService.initiatePayment(selectedInvoiceId, paymentAmount);
      if (result.success) {
        dispatch(updateInvoiceStatus({ id: selectedInvoiceId, status: 'Paid' }));
        showMessage(result.message, 'success');
        handleClose();
      }
    } catch (err) {
      setError('Payment failed. Please try again.');
      showMessage('Payment failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <Dialog open={isPaymentModalOpen} onClose={!loading ? handleClose : undefined} maxWidth="sm" fullWidth>
      <DialogTitle>Initiate Payment</DialogTitle>
      <DialogContent>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Typography variant="body1" sx={{ mb: 2 }}>
          Invoice ID: <strong>{selectedInvoiceId}</strong>
        </Typography>
        <Typography variant="h6" sx={{ mb: 3 }}>
          Amount Due: ${paymentAmount.toLocaleString()}
        </Typography>
        <TextField
          label="Card Number"
          name="cardNumber"
          fullWidth
          disabled={loading}
          placeholder="0000 0000 0000 0000"
          value={formData.cardNumber}
          onChange={handleChange}
          error={!!errors.cardNumber}
          helperText={errors.cardNumber}
          sx={{ mb: 2 }}
        />
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
              label="Expiry"
              name="expiry"
              disabled={loading}
              placeholder="MM/YY"
              value={formData.expiry}
              onChange={handleChange}
              error={!!errors.expiry}
              helperText={errors.expiry}
              sx={{ flex: 1 }}
          />
          <TextField
              label="CVC"
              name="cvc"
              disabled={loading}
              placeholder="123"
              value={formData.cvc}
              onChange={handleChange}
              error={!!errors.cvc}
              helperText={errors.cvc}
              sx={{ flex: 1 }}
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={loading} color="inherit">
          Cancel
        </Button>
        <Button 
          onClick={handlePayment} 
          variant="contained" 
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} /> : null}
        >
          {loading ? 'Processing...' : 'Pay Now'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PaymentModal;

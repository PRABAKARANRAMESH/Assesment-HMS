import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  isPaymentModalOpen: boolean;
  selectedInvoiceId: string | null;
  paymentAmount: number;
}

const initialState: UIState = {
  isPaymentModalOpen: false,
  selectedInvoiceId: null,
  paymentAmount: 0,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openPaymentModal: (state, action: PayloadAction<{ invoiceId: string; amount: number }>) => {
      state.isPaymentModalOpen = true;
      state.selectedInvoiceId = action.payload.invoiceId;
      state.paymentAmount = action.payload.amount;
    },
    closePaymentModal: (state) => {
      state.isPaymentModalOpen = false;
      state.selectedInvoiceId = null;
      state.paymentAmount = 0;
    },
  },
});

export const { openPaymentModal, closePaymentModal } = uiSlice.actions;
export default uiSlice.reducer;

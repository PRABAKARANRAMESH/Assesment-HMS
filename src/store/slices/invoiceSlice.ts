import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Invoice {
  id: string;
  clientName: string;
  amount: number;
  status: 'Pending' | 'Paid' | 'Overdue';
  dueDate: string;
  issuedDate: string;
}

interface InvoiceState {
  invoices: Invoice[];
  filteredInvoices: Invoice[];
  filterStatus: 'All' | 'Pending' | 'Paid' | 'Overdue';
  loading: boolean;
  error: string | null;
}

const initialState: InvoiceState = {
  invoices: [],
  filteredInvoices: [],
  filterStatus: 'All',
  loading: false,
  error: null,
};

const invoiceSlice = createSlice({
  name: 'invoices',
  initialState,
  reducers: {
    setInvoices: (state, action: PayloadAction<Invoice[]>) => {
      state.invoices = action.payload;
      state.filteredInvoices = state.filterStatus === 'All' 
        ? action.payload 
        : action.payload.filter(inv => inv.status === state.filterStatus);
    },
    setFilter: (state, action: PayloadAction<'All' | 'Pending' | 'Paid' | 'Overdue'>) => {
      state.filterStatus = action.payload;
      state.filteredInvoices = action.payload === 'All'
        ? state.invoices
        : state.invoices.filter(inv => inv.status === action.payload);
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    updateInvoiceStatus: (state, action: PayloadAction<{ id: string; status: 'Paid' }>) => {
      const index = state.invoices.findIndex(inv => inv.id === action.payload.id);
      if (index !== -1) {
        state.invoices[index].status = action.payload.status;
        state.filteredInvoices = state.filterStatus === 'All'
          ? state.invoices
          : state.invoices.filter(inv => inv.status === state.filterStatus);
      }
    }
  },
});

export const { setInvoices, setFilter, setLoading, updateInvoiceStatus } = invoiceSlice.actions;
export default invoiceSlice.reducer;

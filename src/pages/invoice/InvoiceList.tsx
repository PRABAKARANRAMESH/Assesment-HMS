import { useEffect, useState, useCallback } from 'react';
import type { GridColDef, GridRenderCellParams, GridPaginationModel } from '@mui/x-data-grid';
import { 
  Box, Typography, Chip, 
  Stack, IconButton 
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PaymentIcon from '@mui/icons-material/Payment';
import { useNavigate, useParams } from 'react-router-dom';

import { useAppDispatch, useAppSelector } from '@/store/store';
import { setInvoices, setFilter, setLoading, } from '@/store/slices/invoiceSlice';
import { mockService } from '@/services/mockService';
import { openPaymentModal } from '@/store/slices/uiSlice';
import CommonDataGrid from '@/components/common/common-datagrid';

const InvoiceList = () => {
  const { status } = useParams<{ status: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { user } = useAppSelector(state => state.auth);
  const { filteredInvoices, loading } = useAppSelector(state => state.invoices);

  // Calculate normalized status from URL or Redux
  const currentStatus = (status?.charAt(0).toUpperCase() + (status?.slice(1) || '')) as any || 'All';

  const isAdmin = user?.role === 'Admin' || user?.role === 'Masters';

  // 1. Filter by Status
  const statusFiltered = currentStatus === 'All'
    ? filteredInvoices
    : filteredInvoices.filter(inv => inv.status === currentStatus);

  // 2. Enforce Role-Based Rule
  const displayInvoices = isAdmin 
    ? statusFiltered
    : statusFiltered.filter(inv => inv.status !== 'Paid');
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize: 15,
  });
  const [rowCount, setRowCount] = useState(0);

  // Sync status from URL to Redux filter
  useEffect(() => {
    if (status) {
      const normalizedStatus = status.charAt(0).toUpperCase() + status.slice(1);
      const validStatus = ['All', 'Pending', 'Paid', 'Overdue'].includes(normalizedStatus) 
        ? normalizedStatus as any 
        : 'All';
      dispatch(setFilter(validStatus));
    }
  }, [status, dispatch]);

  const fetchInvoices = useCallback(async (page: number, pageSize: number) => {
    dispatch(setLoading(true));
    const response = await mockService.getInvoicesPaginated(page, pageSize);
    dispatch(setInvoices(response.data));
    setRowCount(response.total);
    dispatch(setLoading(false));
  }, [dispatch]);

  useEffect(() => {
    fetchInvoices(paginationModel.page, paginationModel.pageSize);
  }, [fetchInvoices, paginationModel.page, paginationModel.pageSize]);

  const handleLoadMoreRows = (newModel: GridPaginationModel) => {
    setPaginationModel(newModel);
  };

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 120 },
    { field: 'clientName', headerName: 'Client', flex: 1 },
    { field: 'issuedDate', headerName: 'Issued', width: 120 },
    { field: 'dueDate', headerName: 'Due Date', width: 120 },
    { 
      field: 'amount', 
      headerName: 'Amount', 
      width: 130,
      renderCell: (params: GridRenderCellParams) => (
        <Typography fontWeight="bold">${params.value.toLocaleString()}</Typography>
      )
    },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params: GridRenderCellParams) => (
        <Chip 
          label={params.value} 
          size="small"
          color={
            params.value === 'Paid' ? 'success' : 
            params.value === 'Overdue' ? 'error' : 'warning'
          }
        />
      )
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params: GridRenderCellParams) => (
        <Stack direction="row" spacing={1}>
          <IconButton 
            size="small" 
            onClick={() => navigate(`/invoices/${params.row.id}`)}
            title="View Details"
          >
            <VisibilityIcon fontSize="small" />
          </IconButton>
          {params.row.status !== 'Paid' && (
            <IconButton 
                size="small" 
                color="primary"
                onClick={() => dispatch(openPaymentModal({ invoiceId: params.row.id, amount: params.row.amount }))}
                title="Pay Now"
            >
                <PaymentIcon fontSize="small" />
            </IconButton>
          )}
        </Stack>
      )
    }
  ];

  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      <CommonDataGrid
        rows={displayInvoices}
        columns={columns}
        loading={loading}
        loadMoreRows={handleLoadMoreRows}
        rowCount={rowCount}
        pageSize={15}
      />
    </Box>
  );
};

export default InvoiceList;

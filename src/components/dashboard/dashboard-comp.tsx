import { useEffect, useState } from "react";
import { 
  Box, Typography, Card, CardContent, 
  Grid, Stack, useTheme, Chip
} from "@mui/material";
import { 
  FileText, Clock, CheckCircle, AlertCircle 
} from "lucide-react";
import { mockService } from "@/services/mockService";
import type { Invoice } from "@/store/slices/invoiceSlice";
import type { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { useAppSelector } from "@/store/store";
import CommonDataGrid from "../common/common-datagrid";

const DashboardComp = () => {
  const theme = useTheme();
  const [stats, setStats] = useState({ all: 0, pending: 0, paid: 0, overdue: 0 });
  const [todayInvoices, setTodayInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [statsData, todayData] = await Promise.all([
        mockService.getDashboardStats(),
        mockService.getTodayInvoices()
      ]);
      setStats(statsData);
      setTodayInvoices(todayData);
      setLoading(false);
    };
    fetchData();
  }, []);

  const { user } = useAppSelector(state => state.auth);

  const isAdmin = user?.role === 'Admin' || user?.role === 'Masters';

  const cards = [
    { label: "Total Invoices", val: stats.all, icon: <FileText size={24} />, color: theme.palette.primary.main, bg: theme.palette.primary.light },
    { label: "Pending", val: stats.pending, icon: <Clock size={24} />, color: theme.palette.warning.main, bg: theme.palette.warning.light },
    { label: "Paid", val: stats.paid, icon: <CheckCircle size={24} />, color: theme.palette.success.main, bg: theme.palette.success.light },
    { label: "Overdue", val: stats.overdue, icon: <AlertCircle size={24} />, color: theme.palette.error.main, bg: theme.palette.error.light },
  ].filter(card => {
    if (isAdmin) return true;
    return card.label !== 'Paid';
  });

  const displayInvoices = isAdmin
    ? todayInvoices
    : todayInvoices.filter(inv => inv.status !== 'Paid');

  const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 120 },
    { field: 'clientName', headerName: 'Client', flex: 1 },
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
    { field: 'dueDate', headerName: 'Due Date', width: 120 },
  ];

  return (
    <Box sx={{ p: 4 }}>
        <Typography variant="h4" mb={4}>Dashboard Overview</Typography>
        
        {/* Stats Cards */}
        <Grid container spacing={3} mb={6}>
            {cards.map((card, index) => (
                <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={index}>
                    <Card variant="outlined" sx={{ border: 'none', bgcolor: card.bg }}>
                        <CardContent>
                            <Stack direction="row" justifyContent="space-between" alignItems="center">
                                <Box>
                                    <Typography variant="subtitle2" color="textSecondary" gutterBottom>
                                        {card.label}
                                    </Typography>
                                    <Typography variant="h4" fontWeight="700" sx={{ color: card.color }}>
                                        {card.val}
                                    </Typography>
                                </Box>
                                <Box sx={{ 
                                    p: 1.5, 
                                    borderRadius: 2, 
                                    display: 'flex', 
                                    alignItems: 'center', 
                                    bgcolor: 'rgba(255,255,255,0.5)',
                                    color: card.color 
                                }}>
                                    {card.icon}
                                </Box>
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>

        {/* Today's Records */}
   
                <Typography variant="h5" mb={3}>Today's Records</Typography>
                <Box sx={{ height: 400, width: '100%' }}>
                    <CommonDataGrid
                        rows={displayInvoices}
                        columns={columns}
                        loading={loading}
                        pageSize={10}
                        rowCount={displayInvoices.length}
                    />
                </Box>
    </Box>
  );
};

export default DashboardComp;

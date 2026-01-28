import React, { useState } from 'react';
import type {
  GridColDef,
  GridPaginationModel,
} from '@mui/x-data-grid';
import { DataGrid, GridOverlay } from '@mui/x-data-grid';
import { Box, Typography, Skeleton, alpha, CircularProgress } from '@mui/material';
 import Lottie from "lottie-react";
import noDataAnimation from "@/assets/animation/nodata-available.json"; 
 
interface CommonDataGridProps {
  columns: GridColDef[];
  rows: Array<{ id: string | number; [key: string]: any }>;
  loadMoreRows?: (paginationModel: GridPaginationModel) => void;
  loading?: boolean;
  initialLoading?: boolean;
  rowCount?: number;
  pageSize?: number;
  height?: number | string;
  noDataTitle?: string;
  noDataMessage?: string[];
  pinnedColumns?: {
    left?: string[];
    right?: string[];
  };
}
 
interface NoDataOverlayProps {
  title?: string;
  messages?: string[];
}
 
const NoDataOverlay: React.FC<NoDataOverlayProps> = ({ title, messages }) => (
  <GridOverlay>
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
        flexDirection: "column",
        py: 4,
      }}
    >
      <Box sx={{ width: 260, height: 200 }}>
        <Lottie animationData={noDataAnimation} loop={true} />
      </Box>
      {title && (
        <Typography sx={{ fontWeight: 700, fontSize: "20px", color: "black" }}>
          {title}
        </Typography>
      )}
      {messages?.map((message, index) => (
        <Typography key={`${message}-${index}`} sx={{ fontWeight: 400, color: "black" }}>
          {message}
        </Typography>
      ))}
    </Box>
  </GridOverlay>
);
 
const LoadingOverlay = () => (
  <Box sx={{
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
    background: alpha('#FFFFFF', 0.7)
  }}>
    <CircularProgress size={30} />
  </Box>
);
 
const SkeletonCell = () => (
  <Skeleton
    variant="rectangular"
    animation="wave"
    width="90%"
    height={24}
    sx={{
      borderRadius: '4px',
      mt: 2,
      bgcolor: theme => alpha(theme.palette.primary.main, 0.1)
    }}
  />
);
 
const CommonDataGrid: React.FC<CommonDataGridProps> = ({
  columns,
  rows = [],
  loadMoreRows,
  loading = false,
  initialLoading = false,
  rowCount = 0,
  pageSize = 15,
  noDataTitle = '',
  noDataMessage = [],
  pinnedColumns,
}) => {
 
  const [paginationModel, setPaginationModel] = useState<GridPaginationModel>({
    page: 0,
    pageSize,
  });
 
  const handlePaginationChange = (newModel: GridPaginationModel) => {
    setPaginationModel(newModel);
    loadMoreRows?.(newModel);
  };
 
  const skeletonColumns = columns.map(col => ({
    ...col,
    renderCell: () => <SkeletonCell />,
    renderHeader: col.renderHeader
      ? () => <Skeleton variant="text" width="80%" height={24} />
      : undefined,
    sortable: false,
  }));
 
  const skeletonRows = Array(pageSize).fill(0).map((_, index) => ({ id: `skeleton-${index}` }));
 
  // Sticky column CSS for pinned columns (free version)
// Sticky column CSS for pinned columns (free version)
const stickySx = pinnedColumns
  ? Object.fromEntries(
      ["left", "right"].map((pos) => {
        const fields = pinnedColumns[pos as "left" | "right"] || [];
        return fields.flatMap((field, i) => [
          // Sticky header
          [
            `& .MuiDataGrid-columnHeader[data-field="${field}"]`,
            {
              position: "sticky",
              [pos]: i * 150, // adjust column width if dynamic
              zIndex: 3,
              backgroundColor: "#F9FAFB",
              borderRight:
                pos === "left" ? "1px solid #E5E7EB" : undefined,
              borderLeft:
                pos === "right" ? "1px solid #E5E7EB" : undefined,
              boxShadow:
                pos === "left"
                  ? "2px 0 4px -2px rgba(0,0,0,0.1)"
                  : "-2px 0 4px -2px rgba(0,0,0,0.1)",
            },
          ],
          // Sticky cells
          [
            `& .MuiDataGrid-cell[data-field="${field}"]`,
            {
              position: "sticky",
              [pos]: i * 150,
              zIndex: 2,
              backgroundColor: "#fff",
              borderRight:
                pos === "left" ? "1px solid #E5E7EB" : undefined,
              borderLeft:
                pos === "right" ? "1px solid #E5E7EB" : undefined,
              boxShadow:
                pos === "left"
                  ? "2px 0 4px -2px rgba(0,0,0,0.05)"
                  : "-2px 0 4px -2px rgba(0,0,0,0.05)",
            },
          ],
        ]);
      }).flat()
    )
  : {};

 
  return (
    <Box sx={{
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
      height: '100%',
    }}>
      <DataGrid
        columns={initialLoading ? skeletonColumns : columns}
        rows={initialLoading ? skeletonRows : rows}
        // rowCount={rowCount}
        disableRowSelectionOnClick
        hideFooter
        disableColumnMenu
        pagination
        {...(loadMoreRows
    ? { rowCount, paginationMode: 'server' }
    : { paginationMode: 'client' })}
        paginationModel={paginationModel}
        loading={initialLoading ? false : loading}
        pageSizeOptions={[pageSize]}
        onPaginationModelChange={handlePaginationChange}
        slots={{
          noRowsOverlay: () => <NoDataOverlay title={noDataTitle} messages={noDataMessage} />,
          loadingOverlay: LoadingOverlay,
        }}
        sx={{
          border: '1px solid #D0D5DD',
            '& .MuiDataGrid-scrollbar': {
           scrollbarWidth: 'none',
            },
          '& .MuiDataGrid-root': { border: 'none' },
          '& .MuiDataGrid-columnHeader': {
            backgroundColor: '#F9FAFB',
            color: 'black',
            fontWeight: 'bold',
            borderBottom: '1px solid #CED4DA !important',
            '& .MuiDataGrid-sortIcon': { visibility: 'hidden' },
          },
          '& .MuiDataGrid-columnHeaderTitle': { fontSize: '12px',fontWeight: 'bold',color:'#475467' },
          '& .MuiDataGrid-columnSeparator': { display: 'none' },
          '& .MuiDataGrid-cell': { borderBottom: '1px solid #CED4DA',background:'#fff',color:'#475467' },
          "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within": {
            outline: "none !important",
          },
          "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
            outline: "none !important",
          },
          ...stickySx,
        }}
      />
    </Box>
  );
};
 
export default CommonDataGrid;
 
 
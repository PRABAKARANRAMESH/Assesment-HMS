import { Box, Typography } from '@mui/material';

interface StatusProps {
  data: string;
}

const Status = ({ data }: StatusProps) => {
  const statusColors: Record<string, { border: string; text: string; bg?: string ,buttoncolor?:string}> = {
    PENDING: { border: '#F79009', text: '#B54708', bg: '#FFF5E5',buttoncolor:'#F79009' }, 
    APPROVED: { border: '#ABEFC6', text: '#067647', bg: '#ECFDF3',buttoncolor:'#17B26A' }, 
    REVERTED: { border: '#FECDCA', text: '#B42318', bg: '#FEF3F2',buttoncolor:'#F04438' }, 
    COMPLETED: { border: '#B2DDFF', text: '#175CD3', bg: '#EFF8FF',buttoncolor:'#2E90FA' }, 
    INREVIEW: { border: '#B2DDFF', text: '#175CD3', bg: '#EFF8FF',buttoncolor:'#2E90FA' }, 
    PASS: { border: '#ABEFC6', text: '#067647', bg: '#ECFDF3',buttoncolor:'#17B26A' }, 
    FAIL: { border: '#FECDCA', text: '#B42318', bg: '#FEF3F2',buttoncolor:'#F04438' }, 
    DEFAULT: { border: '#BDBDBD', text: '#757575', bg: '#F5F5F5' }, 
  };

 const normalized = data?.trim()?.toUpperCase();
  const colors = normalized ? statusColors[normalized] || statusColors.DEFAULT : statusColors.DEFAULT;

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: 1.5,
        border: `1px solid ${colors.border}`,
        borderRadius: '6px',
        height: '26px',
        backgroundColor: colors.bg,
        gap:1
      }}
    >
          {normalized ? (

          <>
    <Box sx={{width:'10px',height:'10px',borderRadius:'50%',backgroundColor:colors.buttoncolor}}/>
      <Typography
        sx={{
          fontSize: '12px',
          fontWeight: 500,
          color: colors.text,
          textTransform: 'uppercase',
          mt:'2px'
        }}
      >
        {data}
      </Typography>
      </>
      ) : (
        <Typography
          sx={{
            fontSize: "12px",
            fontWeight: 500,
            color: "#757575",
            textTransform: "uppercase",
          }}
        >
          -
        </Typography>
      )}
    </Box>
  );
};

export default Status;

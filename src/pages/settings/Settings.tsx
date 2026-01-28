import { 
  Box, Typography, Grid, 
  Stack, Paper, useTheme, Avatar, Divider, styled, alpha
} from '@mui/material';
import { motion } from 'framer-motion';
import { 
  Sun, Moon, Type, Palette, Settings as SettingsIcon,
  Check, Monitor
} from 'lucide-react';
import PageContainer from '@/components/container/PageContainer';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { setActiveMode, setActiveTheme, setFontFamily } from '@/store/slices/customizerSlice';
import ThemeColors from '@/Theme/ThemeColors';

// --- Styled Components for Premium Feel ---

const GlassCard = styled(motion.div)(({ theme }) => ({
  background: theme.palette.mode === 'light' 
    ? alpha(theme.palette.background.paper, 0.8)
    : alpha(theme.palette.background.paper, 0.4),
  backdropFilter: 'blur(12px)',
  border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
  borderRadius: '24px',
  boxShadow: `0 8px 32px 0 ${alpha(theme.palette.common.black, 0.05)}`,
  overflow: 'hidden',
  height: '100%',
}));

const StyledSelectionPaper = styled(Paper, {
  shouldForwardProp: (prop) => prop !== 'active'
})<{ active?: boolean }>(({ theme, active }) => ({
  padding: theme.spacing(2.5),
  cursor: 'pointer',
  borderRadius: '16px',
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  border: `2px solid ${active ? theme.palette.primary.main : alpha(theme.palette.divider, 0.1)}`,
  background: active 
    ? alpha(theme.palette.primary.main, 0.05)
    : theme.palette.background.paper,
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  '&:hover': {
    transform: 'translateY(-2px)',
    borderColor: active ? theme.palette.primary.main : alpha(theme.palette.primary.main, 0.3),
    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
  }
}));

const ColorCircle = styled(Box)(() => ({
  width: 48,
  height: 48,
  borderRadius: '14px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'transform 0.2s',
  '&:hover': {
    transform: 'scale(1.1)',
  }
}));

const SettingsHeader = styled(Box)(({ theme }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  padding: theme.spacing(6, 4),
  borderRadius: '24px',
  color: theme.palette.primary.contrastText,
  marginBottom: theme.spacing(4),
  position: 'relative',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(3),
  '&::after': {
    content: '""',
    position: 'absolute',
    top: '-50%',
    right: '-10%',
    width: '300px',
    height: '300px',
    background: alpha(theme.palette.common.white, 0.1),
    borderRadius: '50%',
    filter: 'blur(60px)',
  }
}));

const Settings = () => {
  const dispatch = useAppDispatch();
  const customizer = useAppSelector((state) => state.customizer);
  const theme = useTheme();

  const handleModeChange = (mode: string) => {
    dispatch(setActiveMode(mode));
  };

  const handleThemeChange = (themeName: string) => {
    dispatch(setActiveTheme(themeName));
  };

  const handleFontChange = (font: string) => {
    dispatch(setFontFamily(font));
  };

  const fonts = [
    { label: 'Plus Jakarta', value: "'Plus Jakarta Sans', sans-serif" },
    { label: 'Inter', value: "'Inter', sans-serif" },
    { label: 'Roboto', value: "'Roboto', sans-serif" },
    { label: 'Outfit', value: "'Outfit', sans-serif" },
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <PageContainer title="Settings" description="Customize your experience">
      <Box sx={{ p: { xs: 2, md: 4 } }}>
        <motion.div initial="hidden" animate="visible" variants={containerVariants}>
          
          <SettingsHeader>
            <Avatar 
              sx={{ 
                width: 72, 
                height: 72, 
                bgcolor: alpha(theme.palette.common.white, 0.2),
                backdropFilter: 'blur(4px)'
              }}
            >
              <SettingsIcon size={36} />
            </Avatar>
            <Box>
              <Typography variant="h3" fontWeight={800} sx={{ letterSpacing: '-0.5px' }}>
                Appearance
              </Typography>
              <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
                Personalize your workspace to match your style
              </Typography>
            </Box>
          </SettingsHeader>

          <Grid container spacing={4}>
            {/* Theme Mode Selection */}
            <Grid size={{ xs: 12, lg: 5 }}>
              <GlassCard variants={itemVariants}>
                <Box sx={{ p: 4 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center" mb={3}>
                    <Monitor size={24} color={theme.palette.primary.main} />
                    <Typography variant="h5" fontWeight={700}>System Interface</Typography>
                  </Stack>
                  <Divider sx={{ mb: 4, opacity: 0.5 }} />
                  
                  <Stack spacing={2.5}>
                    {[
                      { id: 'light', label: 'Light Theme', icon: <Sun size={20} /> },
                      { id: 'dark', label: 'Dark Theme', icon: <Moon size={20} /> }
                    ].map((mode) => (
                      <StyledSelectionPaper 
                        key={mode.id}
                        active={customizer.activeMode === mode.id}
                        onClick={() => handleModeChange(mode.id)}
                        elevation={0}
                      >
                        <Stack direction="row" alignItems="center" spacing={2} sx={{ width: '100%' }}>
                          <Box sx={{ 
                            p: 1.2, 
                            borderRadius: '12px', 
                            bgcolor: customizer.activeMode === mode.id ? theme.palette.primary.main : alpha(theme.palette.text.secondary, 0.05),
                            color: customizer.activeMode === mode.id ? '#fff' : 'inherit',
                            transition: '0.3s'
                          }}>
                            {mode.icon}
                          </Box>
                          <Typography variant="body1" fontWeight={600}>{mode.label}</Typography>
                          <Box sx={{ flexGrow: 1 }} />
                          {customizer.activeMode === mode.id && (
                            <motion.div layoutId="check-mode">
                              <Check size={20} color={theme.palette.primary.main} />
                            </motion.div>
                          )}
                        </Stack>
                      </StyledSelectionPaper>
                    ))}
                  </Stack>
                </Box>
              </GlassCard>
            </Grid>

            {/* Typography Selection */}
            <Grid size={{ xs: 12, lg: 7 }}>
              <GlassCard variants={itemVariants}>
                <Box sx={{ p: 4 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center" mb={3}>
                    <Type size={24} color={theme.palette.primary.main} />
                    <Typography variant="h5" fontWeight={700}>Typography</Typography>
                  </Stack>
                  <Divider sx={{ mb: 4, opacity: 0.5 }} />

                  <Grid container spacing={2}>
                    {fonts.map((f) => (
                      <Grid size={{ xs: 12, sm: 6 }} key={f.value}>
                        <StyledSelectionPaper 
                          active={customizer.fontFamily === f.value}
                          onClick={() => handleFontChange(f.value)}
                          elevation={0}
                          sx={{ p: 2, height: '100%' }}
                        >
                          <Stack spacing={1}>
                            <Typography variant="caption" color="textSecondary" fontWeight={700}>Aa</Typography>
                            <Typography 
                              variant="body1" 
                              fontWeight={600}
                              sx={{ fontFamily: f.value }}
                            >
                              {f.label}
                            </Typography>
                          </Stack>
                          <Box sx={{ flexGrow: 1 }} />
                          {customizer.fontFamily === f.value && (
                            <motion.div layoutId="check-font">
                              <Check size={18} color={theme.palette.primary.main} />
                            </motion.div>
                          )}
                        </StyledSelectionPaper>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </GlassCard>
            </Grid>

            {/* Color Palette Selection */}
            <Grid size={{ xs: 12 }}>
              <GlassCard variants={itemVariants}>
                <Box sx={{ p: 4 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center" mb={4}>
                    <Palette size={24} color={theme.palette.primary.main} />
                    <Typography variant="h5" fontWeight={700}>Color Dynamics</Typography>
                  </Stack>
                  
                  <Grid container spacing={3}>
                    {ThemeColors.map((tc) => (
                      <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2 }} key={tc.name}>
                        <Box sx={{ textAlign: 'center' }}>
                          <StyledSelectionPaper 
                            active={customizer.activeTheme === tc.name}
                            onClick={() => handleThemeChange(tc.name)}
                            elevation={0}
                            sx={{ 
                              flexDirection: 'column', 
                              gap: 2, 
                              p: 3,
                              textAlign: 'center'
                            }}
                          >
                            <ColorCircle sx={{ bgcolor: tc.palette.primary.main, boxShadow: `0 4px 14px ${alpha(tc.palette.primary.main, 0.4)}` }}>
                              {customizer.activeTheme === tc.name && <Check size={24} color="#fff" />}
                            </ColorCircle>
                            <Typography variant="subtitle2" fontWeight={700}>
                              {tc.name.replace('_THEME', '').charAt(0) + tc.name.replace('_THEME', '').slice(1).toLowerCase()}
                            </Typography>
                          </StyledSelectionPaper>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </GlassCard>
            </Grid>
          </Grid>
        </motion.div>
      </Box>
    </PageContainer>
  );
};

export default Settings;


import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface CustomizerState {
  isCollapse: boolean;
  isSidebarHover: boolean;
  isMobileSidebar: boolean;
  activeMode: string;
  borderRadius: number;
  MiniSidebarWidth: number;
  SidebarWidth: number;
  TopbarHeight: number;
  activeTheme: string;
  fontFamily: string;
}

const initialState: CustomizerState = {
  isCollapse: false,
  isSidebarHover: false,
  isMobileSidebar: false,
  activeMode: localStorage.getItem('activeMode') || 'light',
  borderRadius: 12,
  MiniSidebarWidth: 87,
  SidebarWidth: 270,
  TopbarHeight: 70,
  activeTheme: localStorage.getItem('activeTheme') || 'BLUE_THEME',
  fontFamily: localStorage.getItem('fontFamily') || "'Plus Jakarta Sans', sans-serif",
};

const customizerSlice = createSlice({
  name: 'customizer',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isCollapse = !state.isCollapse;
    },
    toggleMobileSidebar: (state) => {
      state.isMobileSidebar = !state.isMobileSidebar;
    },
    hoverSidebar: (state, action: PayloadAction<boolean>) => {
      state.isSidebarHover = action.payload;
    },
    setActiveMode: (state, action: PayloadAction<string>) => {
      state.activeMode = action.payload;
      localStorage.setItem('activeMode', action.payload);
    },
    setBorderRadius: (state, action: PayloadAction<number>) => {
      state.borderRadius = action.payload;
    },
    setActiveTheme: (state, action: PayloadAction<string>) => {
      state.activeTheme = action.payload;
      localStorage.setItem('activeTheme', action.payload);
    },
    setFontFamily: (state, action: PayloadAction<string>) => {
      state.fontFamily = action.payload;
      localStorage.setItem('fontFamily', action.payload);
    },
  },
});

export const { 
  toggleSidebar, 
  toggleMobileSidebar, 
  hoverSidebar, 
  setActiveMode, 
  setBorderRadius, 
  setActiveTheme, 
  setFontFamily 
} = customizerSlice.actions;

export default customizerSlice.reducer;

import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type UserRole = 'Admin' | 'User' | 'HRSS' | 'QC' | 'HRPayroll' | 'Masters' | null;

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  loading: boolean;
  error: string | null;
}

// Initial state checks sessionStorage for persisted login
const savedUser = sessionStorage.getItem("userData");
let initialUser = savedUser ? JSON.parse(savedUser) : null;

// Normalize role if it's an object from previous implementation
if (initialUser && typeof initialUser.role === 'object' && initialUser.role !== null) {
  initialUser = {
    ...initialUser,
    role: initialUser.role.name || initialUser.role.role
  };
}

const initialState: AuthState = {
  isAuthenticated: !!initialUser,
  user: initialUser,
  loading: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action: PayloadAction<UserProfile>) => {
      state.loading = false;
      state.isAuthenticated = true;
      let userData = action.payload;
      
      // Normalize role if it's an object
      if (typeof userData.role === 'object' && userData.role !== null) {
        userData = {
          ...userData,
          role: (userData.role as any).name || (userData.role as any).role
        };
      }
      
      state.user = userData;
      sessionStorage.setItem("userData", JSON.stringify(userData));
    },
    loginFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      sessionStorage.removeItem("userData");
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout } = authSlice.actions;
export default authSlice.reducer;

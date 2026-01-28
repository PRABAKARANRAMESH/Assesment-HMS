import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import customizerReducer from './slices/customizerSlice';
import authReducer from './slices/authSlice';
import invoiceReducer from './slices/invoiceSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    customizer: customizerReducer,
    auth: authReducer,
    invoices: invoiceReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

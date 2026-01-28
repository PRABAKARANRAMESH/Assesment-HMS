// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { SnackbarProvider } from './context/snack-bar-context/snackbar.tsx'
import { Provider } from 'react-redux'
import {store} from './store/store.ts'

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <SnackbarProvider>
      <Provider store={store}>
        <App />
      </Provider>
    </SnackbarProvider>
  // </StrictMode>,
)

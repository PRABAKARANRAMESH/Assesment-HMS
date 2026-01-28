import { useEffect } from "react";
import { setSnackbar } from "./services/axios-instance";
import { useSnackbar } from "./context/snack-bar-context/snackbar";
import { HashRouter, useRoutes } from "react-router-dom";
import Router from "./routes/router";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { ThemeSettings } from "./Theme/Theme";

const AppRoutes = () => {
  const routing = useRoutes(Router);
  return routing;
};


const App = () => {
      const { showMessage } = useSnackbar();
        useEffect(() => {
        setSnackbar(showMessage);
      }, [showMessage]);
        const theme = ThemeSettings();


  return (
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <HashRouter>
            <AppRoutes />
          </HashRouter>
        </ThemeProvider>
  )
}

export default App
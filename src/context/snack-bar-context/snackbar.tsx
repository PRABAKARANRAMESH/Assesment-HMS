
import { SnackbarProvider as NotistackProvider, useSnackbar as useNotistack } from "notistack";
import { type ReactNode } from "react";
import { Alert } from "@mui/material";

export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
  return (
    <NotistackProvider
      maxSnack={3}
      autoHideDuration={4000}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      {children}
    </NotistackProvider>
  );
};

// re-export so you can call it like your old hook
export const useSnackbar = () => {
  const { enqueueSnackbar, closeSnackbar } = useNotistack();

  const showMessage = (
    message: string,
    severity: "success" | "error" | "warning" | "info" = "info"
  ) => {
    enqueueSnackbar(message, {
      variant: severity,
      content: (key, message) => (
        <Alert
          severity={severity}
          variant="filled"
          onClose={() => closeSnackbar(key)}
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      ),
    });
  };

  return { showMessage };
};

// import { IconButton } from "@mui/material";
// import { X } from "lucide-react";

// import {
//   SnackbarProvider as NotistackProvider,
//   useSnackbar as useNotistack,
// } from "notistack";
// import { type ReactNode } from "react";

// export const SnackbarProvider = ({ children }: { children: ReactNode }) => {
//   return (
//     <NotistackProvider
//       maxSnack={3}
//       autoHideDuration={400000}
//       anchorOrigin={{ vertical: "top", horizontal: "right" }}
//     >
//       {children}
//     </NotistackProvider>
//   );
// };

// export const useSnackbar = () => {
//   const { enqueueSnackbar,closeSnackbar  } = useNotistack();

//   const showMessage = (
//     message: string,
//     severity: "success" | "error" | "warning" | "info" = "info"
//   ) => {
//     enqueueSnackbar(message, {
//       variant: severity, 
//       action: (snackbarId) => (
//         <IconButton
//           size="small"
//           onClick={() => closeSnackbar(snackbarId)}
//           sx={{ color: "inherit" }}
//         >
//           <X fontSize="small" />
//         </IconButton>
//       ),
//     });
//   };

//   return { showMessage };
// };

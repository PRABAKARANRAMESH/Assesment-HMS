import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Slide,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const Transition = React.forwardRef(function Transition(
  props: any,
  ref: React.Ref<unknown>
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

interface DynamicDialogProps {
  open: boolean;
  onClose: () => void;
  header?: React.ReactNode;  // Any component for header
  body?: React.ReactNode;    // Any component for body
  footer?: React.ReactNode;  // Any component for footer
  showCloseButton?: boolean; // Show close button in header
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
}

const DynamicDialog: React.FC<DynamicDialogProps> = ({
  open,
  onClose,
  header,
  body,
  footer,
  showCloseButton = true,
  maxWidth
}) => {
  return (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      onClose={onClose}
      maxWidth={maxWidth || "sm"}
      fullWidth
    >
      {header && (
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center",borderBottom: "1px solid #ccc",paddingX:'10px !important',paddingY:'8px !important' }}>
          {header}
          {showCloseButton && (
            <IconButton
              aria-label="close"
              onClick={onClose}
              sx={{ ml: 2 }}
            >
              <CloseIcon />
            </IconButton>
          )}
        </DialogTitle>
      )}
      {body && <DialogContent sx={{overflow:'auto',scrollbarWidth:'none'}}>{body}</DialogContent>}
      {footer && <DialogActions sx={{borderTop: "1px solid #ccc",paddingX:'10px !important',paddingY:'8px !important'}}>{footer}</DialogActions>}
    </Dialog>
  );
};

export default DynamicDialog;

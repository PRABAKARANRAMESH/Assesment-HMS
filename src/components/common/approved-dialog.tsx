import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Slide,
  Typography,
  TextField,
  MenuItem,
} from "@mui/material";
import React, { useState, forwardRef } from "react";
import CloseIcon from "@mui/icons-material/Close";
import { ReactComponent as ApprovedRecordIcon } from "@/assets/icons/approvedrecord.svg";
import downicon from "@/assets/icons/dropdownicon.svg";
const Transition = forwardRef(function Transition(props: any, ref: React.Ref<unknown>) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// ✅ Common Select Component
const CommonSelect = ({ label, value, onChange, options, placeholder }: any) => {
  const [open, setOpen] = useState(false);

  return (
    <TextField
      select
      fullWidth
      label={label}
      value={value}
      onChange={onChange}
      size="small"
      sx={{ mb: 2 }}
      SelectProps={{
        displayEmpty: true,
        open,
        onOpen: () => setOpen(true),
        onClose: () => setOpen(false),
        IconComponent: () => (
          <Box
            component="img"
            src={downicon}
            sx={{
              width: 12,
              height: 12,
              transition: "transform 0.3s ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)", 
              mr: 1,
            }}
          />
        ),
        renderValue: (selected: any) =>
          selected ? (
            selected
          ) : (
            <Typography sx={{ color: "text.secondary" }}>
              {placeholder || "Select an option"}
            </Typography>
          ),
      }}
      InputProps={{
        sx: {
          padding: 0,
          fontSize: 14,
        },
      }}
      InputLabelProps={{
        sx: {
          padding: 0,
        },
      }}
    >
      {options.map((option: string) => (
        <MenuItem key={option} value={option} sx={{ fontSize: 14, py: 0.5 }}>
          {option}
        </MenuItem>
      ))}
    </TextField>
  );
};

const ApprovedDialog = ({
  approved,
  onClose,
  title = "Approve Record",
  onApproved,
  maxWidth = "sm",
}: any) => {
  const [linkingStatus, setLinkingStatus] = useState("");
  const [qcStatus, setQcStatus] = useState("");
  const [qcRemark, setQcRemarks] = useState("");


  const resetForm = () => {
    setLinkingStatus("");
    setQcStatus("");
    setQcRemarks("");
  };

  // ✅ on close — reset and close
  const handleClose = () => {
    resetForm();
    onClose();
  };

  const handleApproved = () => {
    if (onApproved)
      onApproved({ linkingStatus, qcStatus, qcRemark });
        resetForm();
    onClose();
  };

  return (
    <Dialog
      open={approved}
      TransitionComponent={Transition}
      keepMounted
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth
    >
      {/* ---- Header ---- */}
      <DialogTitle
        component="div"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #E0E0E0",
          py: 1,
          px: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box sx={{ color: "#079455" }}>
            <ApprovedRecordIcon />
          </Box>
          <Typography variant="h6" color="success.main">
            {title}
          </Typography>
        </Box>

        <IconButton aria-label="close" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      {/* ---- Content ---- */}
      <DialogContent sx={{ overflow: "auto", p: 3 }}>
        <Typography variant="body1" sx={{ mb: 2,mt:2 }}>
          Are you sure you want to approve this record?
        </Typography>

        <Typography variant="body2" sx={{ mb: 1 }}>
          Linking Status
        </Typography>
        <CommonSelect
        placeholder="Select(Linked/Not Linked)"
          value={linkingStatus}
          onChange={(e: any) => setLinkingStatus(e.target.value)}
          options={["Linked", "Not Linked"]}
        />

        <Typography variant="body2" sx={{ mb: 1 }}>
          QC Status
        </Typography>
        <CommonSelect
        placeholder="Select(Pass/Fail)"
          value={qcStatus}
          onChange={(e: any) => setQcStatus(e.target.value)}
          options={["Pass", "Fail"]}
        />

        <Typography variant="body2" sx={{ mb: 2 }}>
          QC Remarks
        </Typography>
       <TextField
  placeholder="Enter reason here..."
  multiline
  minRows={3}
  maxRows={6}
  fullWidth
  value={qcRemark}
  onChange={(e) => {
    if (e.target.value.length <= 100) setQcRemarks(e.target.value);
  }}
  helperText={`${qcRemark.length}/100 characters`}
  variant="outlined"
  InputProps={{
    sx: {
      padding: "4px 8px", // reduce padding
      fontSize: 14,
    },
  }}
  InputLabelProps={{
    sx: {
      padding: 0, // remove label padding
    },
  }}
  sx={{
    '& .MuiOutlinedInput-root': {
      padding: 0, // remove root padding
    },
    resize: 'vertical',
  }}
/>

      </DialogContent>

      {/* ---- Actions ---- */}
      <DialogActions
        sx={{
          borderTop: "1px solid #E0E0E0",
          py: 1,
          px: 2,
          display: "flex",
          justifyContent: "flex-end",
          gap: 1,
        }}
      >
        <Button variant="outlined" color="success" onClick={handleClose}>
          Cancel
        </Button>
        <Button
          variant="contained"
          color="success"
          onClick={handleApproved}
          disabled={!linkingStatus || !qcStatus || !qcRemark.trim()}
        >
          Yes, Approve
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ApprovedDialog;

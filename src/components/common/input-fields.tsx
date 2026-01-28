import React from "react";
import { Box, TextField } from "@mui/material";
import { useField } from "formik";

interface CommonInputProps {
  name: string; // required for Formik
  label?: string;
  placeholder?: string;
  fullWidth?: boolean;
}

const CommonInput: React.FC<CommonInputProps> = ({
  name,
  label,
  placeholder = "Enter text",
  fullWidth = true,
}) => {
  const [field, meta] = useField(name);

  return (
    <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
    <label style={{ fontWeight: "bold" ,fontSize:'12px'}}>{label}</label>
    <TextField
      {...field} // value + onChange + onBlur
      placeholder={placeholder}
      fullWidth={fullWidth}
      size="small"
      variant="outlined"
      error={meta.touched && Boolean(meta.error)} // show error if touched + has error
      helperText={meta.touched && meta.error ? meta.error : ""} // error text
      InputProps={{
        sx: { height: 40 },
      }}
    />
    </Box>
  );
};

export default CommonInput;

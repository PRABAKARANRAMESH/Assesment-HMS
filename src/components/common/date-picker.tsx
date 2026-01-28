import * as React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import  { Dayjs } from "dayjs";
import { Box } from "@mui/material";

interface CommonDatePickerProps {
  label?: string;
  value: Dayjs | null;
  onChange: (date: Dayjs | null) => void;
  disabled?: boolean;
  minDate?: Dayjs;
  maxDate?: Dayjs;
  required?: boolean;
}

const CommonDatePicker: React.FC<CommonDatePickerProps> = ({
  label = "Select Date",
  value,
  onChange,
  disabled = false,
  minDate,
  maxDate,
  required = false,
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box sx={{display:'flex',flexDirection:'column',gap:1}}>
        <label style={{ fontWeight: "bold", fontSize: "12px", paddingBottom: 2 }}>
          {label}
        </label>
      <DatePicker
        value={value}
        onChange={onChange}
        disabled={disabled}
        minDate={minDate}
        maxDate={maxDate}
        enableAccessibleFieldDOMStructure={false}
        format="DD-MM-YYYY"
        slotProps={{
          textField: {
            fullWidth: true,
            required,
            placeholder: label,
            size: "small",
            sx: {
              "& .MuiOutlinedInput-root": {
                borderRadius: "6px",
                paddingY: "2px",
              },
            },
          } as any,
        }}
        sx={{
          "& .MuiDateCalendar-root": {
            height: "300px !important", // outer calendar container
            "& .MuiDayCalendar-weekContainer": {
              maxHeight: "250px !important", // scrollable week container
              overflowY: "auto",
            },
          },
        }}
      />
      </Box>
    </LocalizationProvider>
  );
};

export default CommonDatePicker;

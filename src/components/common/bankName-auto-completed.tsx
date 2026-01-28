import React, { useState, useEffect } from "react";
import {
  Autocomplete,
  Box,
  TextField,
  IconButton,
} from "@mui/material";
import dropdownicon from "@/assets/icons/dropdownicon.svg";
import CloseIcon from "@mui/icons-material/Close";

interface SelectSearchProps {
  options: any[];
  value?: any | null;
  onChange?: (option: any | null) => void;
  onSearchChange?: (value: string) => void;
  placeholder?: string;
  debounceTime?: number;
  loading?: boolean;
  
}

const BankNameAutoCompleteSelectSearch: React.FC<SelectSearchProps> = ({
  options = [],
  value = null,
  onChange,
  onSearchChange,
  placeholder = "Select...",
  debounceTime = 500,
  loading = false,
}) => {
  const [inputValue, setInputValue] = useState("");
  const [open, setOpen] = useState(false);

  // Keep inputValue synced with selected value
  useEffect(() => {
    if (value && value.name) {
      setInputValue(value.name);
    } else {
      setInputValue("");
    }
  }, [value]);

  // Debounce search callback
  useEffect(() => {
    const handler = setTimeout(() => {
      onSearchChange?.(inputValue);
    }, debounceTime);
    return () => clearTimeout(handler);
  }, [inputValue, debounceTime, onSearchChange]);

  return (
    <Box sx={{ width: "100%", position: "relative" }}>
      <Autocomplete
        options={options}
        value={value || null}
        getOptionLabel={(option: any) =>
           `${option?.name || ""} `
        }
        onChange={(_, newValue) => {
          onChange?.(newValue);
          setInputValue(newValue?.name || "");
        }}
        inputValue={inputValue}
        onInputChange={(_, newInputValue, reason) => {
          if (reason === "input") setInputValue(newInputValue);
        }}
        onOpen={() => setOpen(true)}
        onClose={() => setOpen(false)}
        loading={loading}
        popupIcon={null}
        isOptionEqualToValue={(opt, val) => opt?.empId === val?.empId}
        renderInput={(params) => (
          <TextField
            {...params}
            placeholder={!value ? placeholder : ""}
            size="small"
            sx={{
              "& .MuiInputBase-root": {
                pr: 7, // make space for icons on the right
              },
            }}
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    position: "absolute",
                    right: 8,
                    top: "50%",
                    transform: "translateY(-50%)",
                    zIndex: 2,
                  }}
                >
                  {/* Clear icon */}
                  {value && (
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        onChange?.(null);
                        setInputValue("");
                      }}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  )}

                  {/* Dropdown icon */}
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpen((prev) => !prev);
                    }}
                    sx={{ ml: value ? -1 : 0 }}
                  >
                    <img
                      src={dropdownicon}
                      alt="dropdown"
                      style={{
                        width: 20,
                        height: 10,
                        transition: "transform 0.2s ease",
                        transform: open ? "rotate(180deg)" : "rotate(0deg)",
                      }}
                    />
                  </IconButton>
                </Box>
              ),
            }}
          />
        )}
        noOptionsText="No results found"
        clearOnEscape
        openOnFocus
        fullWidth
      />
    </Box>
  );
};

export default BankNameAutoCompleteSelectSearch;

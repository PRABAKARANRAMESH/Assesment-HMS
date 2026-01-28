// SelectSearch.tsx
import React, { useState, useRef, useEffect } from "react";
import { Box, TextField, Typography, InputAdornment } from "@mui/material";
import dropdownicon from "@/assets/icons/dropdownicon.svg"
import { SearchIcon } from 'lucide-react';
import CloseIcon from "@mui/icons-material/Close";


interface SelectSearchProps {
  label?: string;
  options: any[];
  value?: any | null;
  onChange?: (option: any | null) => void;
  onSearchChange?: (value: string) => void;
  placeholder?: string;
  subplaceholder?: string;
}

const SelectSearch: React.FC<SelectSearchProps> = ({
  label = "",
  options = [],
  value,
  onChange,
  onSearchChange,
  placeholder = "",
  subplaceholder = "Search...",
}) => {
  const [inputValue, setInputValue] = useState("");
  const [selectedValue, setSelectedValue] = useState<any | null>(value ?? null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
const [debounceTimer, setDebounceTimer] = useState<NodeJS.Timeout | null>(null);

  // Filter options
  const filteredOptions = options.filter((option) =>
    `${option.name} ${option.empId} ${option.role}`.toLowerCase().includes(inputValue.toLowerCase())
  );

  const handleSelect = (option: any) => {
    setSelectedValue(option);
    setInputValue("");
    setShowDropdown(false);
    onChange?.(option);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setShowDropdown(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Box ref={dropdownRef} sx={{ position: "relative", width:'100%' }}>
        <Typography variant="body2" sx={{ color: "black", mb: "5px", fontWeight: "bold",display:label?'block':'none' }}>
          {label}
        </Typography>


      {/* Dropdown trigger */}
      <Box
        onClick={() => setShowDropdown((prev) => !prev)}
        sx={{
          width:'100%',
          height: "36px" ,
          background: "white",
          borderRadius: "8px",
          border: "1px solid #ccc",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 10px",
          cursor: "pointer",
          color: "black",
        }}
      >
        {selectedValue ? (
    <Box sx={{ display: "flex", alignItems: "center", gap: "10px", flexGrow: 1 }}>
            {/* {selectedValue.avatar && <Avatar src={selectedValue.avatar} sx={{ width: 24, height: 24 }} />} */}
            <Typography>
              {selectedValue.name}
            </Typography>
            
          </Box>
        ) : (
          <Typography color="gray">{placeholder}</Typography>
        )}
{selectedValue && (<Box
        onClick={(e) => {
          e.stopPropagation(); // prevent dropdown toggle
          setSelectedValue(null);
          onChange?.(null);    // notify parent
        }}
        sx={{
          marginLeft: "auto",
          cursor: "pointer",
          color: "#999",
        }}
      >
        <CloseIcon sx={{ width: 20, height: 20 }}/>
      </Box>)}
        {!selectedValue && <img  src={dropdownicon}
          style={{
            width: 20,
            height: 10,
            transform: showDropdown ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.1s",
          }}
        />}
        
      </Box>

      {/* Dropdown content */}
      {showDropdown && (
        <Box
          sx={{
            background: "#fff",
            borderRadius: "8px",
            mt: "4px",
            width:'100%',
            maxHeight: "170px",
            position: "absolute",
            zIndex: 10,
            boxShadow: "0px 4px 6px rgba(0,0,0,0.1)",
          }}
        >
          {/* Search field */}
          <Box sx={{ p: "5px", position: "sticky", top: 0, background: "white", zIndex: 5 }}>
            <TextField
              fullWidth
              variant="outlined"
              value={inputValue}
             onChange={(e) => {
    setInputValue(e.target.value);

    // Clear previous timer
    if (debounceTimer) clearTimeout(debounceTimer);

    // Set new timer
    const timer = setTimeout(() => {
      onSearchChange?.(e.target.value); // call parent after delay
    }, 500); // 500ms debounce, adjust as needed

    setDebounceTimer(timer);
  }}
              placeholder={subplaceholder}
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Options */}
          <Box sx={{ overflowY: "auto", maxHeight: "120px",scrollbarWidth:'none' }}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <Box
                  key={index}
                  onClick={() => handleSelect(option)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    p: "12px 16px",
                    cursor: "pointer",
                    backgroundColor: selectedValue?.empId === option.empId ? "#6915b414" : "transparent",
                    gap: "10px",
                    "&:hover": { backgroundColor: "#f5f5f5" },
                  }}
                >
                  {/* {option.avatar && <Avatar src={option.avatar} sx={{ width: 30, height: 30 }} />} */}
                  <Box sx={{ display: "flex", flexDirection: "column",alignItems:'center' }}>
                    <Typography>
                      {option.name}
                    </Typography>
                    {/* <Typography sx={{ fontSize: "12px", color: "gray" }}>{option.role}</Typography> */}
                  </Box>
                </Box>
              ))
            ) : (
              <Box sx={{ display: "flex", justifyContent: "center", p: 2, color: "black" }}>No results found</Box>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default SelectSearch;

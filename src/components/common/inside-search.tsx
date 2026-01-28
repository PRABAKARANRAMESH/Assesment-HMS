 
import { TextField, InputAdornment } from '@mui/material';
import { SearchIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
 
type SearchIngProps = {
  onSearch: (value: string) => void;
  value?: string; // optional initial value
};
 
export default function SearchInputCustom({ onSearch, value = '' }: SearchIngProps) {
  const [localValue, setLocalValue] = useState(value);
   const inputRef = useRef<HTMLInputElement>(null);

 useEffect(() => {
    if (inputRef.current && document.activeElement !== inputRef.current) {
      setLocalValue(value);
    }
  }, [value]);
  useEffect(() => {
    const debounce = setTimeout(() => {
      onSearch(localValue);   // 🔥 only after debounce
    }, 500);
 
    return () => clearTimeout(debounce);
  }, [localValue, onSearch]);
 
  return (
    <TextField
          inputRef={inputRef}
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}  // 🔥 update only local
      variant="outlined"
      placeholder="Search"
      size="small"
      fullWidth
      sx={{
        maxWidth: 400,
        backgroundColor: "background.paper",
        borderRadius: 2,
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
        },
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
    />
  );
}
 
 
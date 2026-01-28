 
import { TextField, InputAdornment, useTheme, useMediaQuery, IconButton, Slide, Box ,ClickAwayListener } from '@mui/material';
import { SearchIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
// import { ReactComponent as SearchIcon } from '@/assets/common/search.svg';
 
type SearchIngProps = {
  onSearch: (value: string) => void;
  value?: string; // optional initial value
};
 
export default function SearchInput({ onSearch, value = '' }: SearchIngProps) {
  const [localValue, setLocalValue] = useState(value);
    const [open, setOpen] = useState(false); // for mobile overlay
   const inputRef = useRef<HTMLInputElement>(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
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
  if (isMobile) {
    return (
      <>
        {/* 🔍 Icon only */}
        <IconButton onClick={() => setOpen(true)}>
          <SearchIcon />
        </IconButton>
 
        {/* Overlay search bar */}
        <Slide direction="down" in={open} mountOnEnter unmountOnExit>
          <Box
            sx={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bgcolor: "background.paper",
              zIndex: 1200, // above app bar
              p: 1,
              boxShadow: 2,
              ml:"0 !important",
            }}
          >
          <ClickAwayListener onClickAway={() => setOpen(false)}>
            <TextField
              inputRef={inputRef}
                autoFocus
              value={localValue}
              onChange={(e) => setLocalValue(e.target.value)}
              fullWidth
              variant="outlined"
              placeholder="Search..."
              size="small"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
            />
          </ClickAwayListener>
          </Box>
        </Slide>
      </>
    );
  }
 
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
 
 
import { useState, useRef, useEffect } from "react";
import { addDays } from "date-fns";
import { DateRange, type RangeKeyDict } from "react-date-range";
import { enUS } from "date-fns/locale";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { Box, Button } from "@mui/material";

interface DatePickerProps {
  dateValue: { fromDate?: Date | null; toDate?: Date | null };
  onDateChange: (startDate: Date | null, endDate: Date | null) => void;
  setSelectedOption: (value: boolean) => void;
  position?: {
    top?: number | string;
    left?: number | string;
    right?: number | string;
    bottom?: number | string;
    transform?: string;
  };
}

const DatePickerRange = ({
  dateValue,
  onDateChange,
  setSelectedOption,
  position,
}: DatePickerProps) => {
  const [selectionRange, setSelectionRange] = useState<any>({
    startDate: dateValue.fromDate ?? new Date(),
    endDate: dateValue.toDate ?? addDays(new Date(), 0),
    key: "selection",
  });

  const [hasApplied, setHasApplied] = useState(false);
  const datePickerRef = useRef<HTMLDivElement>(null);

  // ✅ Close when clicking outside (if not applied)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(event.target as Node)
      ) {
        if (!hasApplied) setSelectedOption(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setSelectedOption, hasApplied]);

  // ✅ Update selection
  const handleSelect = (ranges: RangeKeyDict) => {
    const { startDate, endDate } = ranges.selection;
    setSelectionRange({ startDate, endDate, key: "selection" });
    
  };

  // ✅ Apply button
  const handleApply = () => {
    setHasApplied(true);
    onDateChange(selectionRange.startDate, selectionRange.endDate);
    setSelectedOption(false);
  };

  // ✅ Reset button
  const handleReset = () => {
    setSelectionRange({
      startDate: new Date(),
      endDate: addDays(new Date(), 0),
      key: "selection",
    });
    onDateChange(null, null);
    setSelectedOption(false);
  };

  const defaultPosition = {
    top: "57%",
    left: "36px",
    transform: "translateY(-50%)",
  };
  

  const finalPosition = position || defaultPosition;

  return (
  <Box
  sx={{
    position: "absolute",
    zIndex: 1300,
    ...finalPosition,
    width: "270px",        // container width
    maxWidth: "100%",
    ".rdrCalendarWrapper": {
      width: "100% !important",  // take full parent width
      minHeight: "auto !important",
    },
    ".rdrMonths": {
      flexDirection: "column",   // stack months vertically
      gap: 0,                     // remove extra gap
    },
    ".rdrMonth": {
      width: "100% !important",   // force each month to fit container
    },
    ".rdrYear": {
      height: "24px !important",       // Adjust the height of the year select
      fontSize: "0.75rem",             // Optional: smaller text
      padding: "2px 4px !important",   // Optional: reduce padding
    },
    ".rdrMonthAndYearWrapper": {
      height: "30px",
    //   padding: "0 4px",
    },
    ".rdrDays": {
      minHeight: "150px",
    },
    ".rdrWeekDays": {
      fontSize: "0.75rem",
    },
    ".rdrDayNumber span": {
      fontSize: "0.75rem",
    },
    ".rdrNextPrevButton, .rdrNextButton":{
        margin: "0 !important", 
    },
    ".rdrYearPicker:select" :{
  height: "30px",
  scrollbarWidth:'none'
}
    // ".rdrDay": {
    //   padding: "2px !important", // reduce cell padding
    // },
  }}
  ref={datePickerRef}
>
  <Box
    sx={{
      width: "100%",
      background: "white",
      boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
      borderRadius: "8px",
      border: "1px solid #ccc",
      p:'4px'
    }}
  >
    <DateRange
      ranges={[selectionRange]}
      onChange={handleSelect}
      locale={enUS}
      rangeColors={["#2c1538"]}
      showMonthAndYearPickers={true}
      showDateDisplay={false}
      showPreview={false}
      direction="vertical"
    />

    <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
      <Button variant="outlined" color="primary" fullWidth onClick={handleReset}>
        Reset
      </Button>
      <Button variant="contained" fullWidth onClick={handleApply}>
        Apply
      </Button>
    </Box>
  </Box>
</Box>

  );
};

export default DatePickerRange;

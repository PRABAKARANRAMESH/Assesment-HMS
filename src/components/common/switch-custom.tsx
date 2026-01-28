import React, { useEffect, useState } from "react";
import { FormControlLabel, Switch } from "@mui/material";
import styled from "@emotion/styled";

interface StandaloneToggleProps {
  Checked?: boolean; // initial state
  onChange?: (checked: boolean) => void; // callback when toggled
  disabled?: boolean;
}

const AntSwitch = styled(Switch)((_) => ({
  width: 40,
  height: 20,
  padding: 0,
  display: "flex",
  "& .MuiSwitch-switchBase": {
    padding: 2,
    "&.Mui-checked": {
      transform: "translateX(18px)",
      color: "#ffffff", // thumb color
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: "primary.main", // track color when checked
      },
    },
    "&.Mui-disabled.Mui-checked": {
      "& + .MuiSwitch-track": {
        backgroundColor: "primary.main", // white even when disabled+checked
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxShadow: "0 2px 4px 0 rgb(0 35 11 / 20%)",
    width: 16,
    height: 15,
    borderRadius: 10,
    transition: "width 200ms",
    backgroundColor: "#ffffff", // thumb color default
  },
  "& .MuiSwitch-track": {
    borderRadius: 12,
    opacity: 1,
    backgroundColor: "gray", // default track color
    boxSizing: "border-box",
  },
}));


const StandaloneToggle: React.FC<StandaloneToggleProps> = ({
  Checked = true,
  onChange,
  disabled = false,
}) => {

  const [checked, setChecked] = useState(Checked);

   useEffect(() => {
    setChecked(Checked);
  }, [Checked]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.checked;
    setChecked(value);       // update local state
    onChange?.(value);      // notify parent
  };


  return (
    <FormControlLabel
      control={<AntSwitch checked={checked} onChange={handleChange}  disabled={disabled} />}
      label={''}
    />
  );
};

export default StandaloneToggle;

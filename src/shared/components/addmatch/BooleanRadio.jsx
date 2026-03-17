import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

export default function BooleanRadio({ name, value, onChange }) {
  return (
    <RadioGroup
      row
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value === "true")}
    >
      <FormControlLabel
        value="true"
        control={<Radio />}
        label={<CheckIcon color="success" />}
      />
      <FormControlLabel
        value="false"
        control={<Radio />}
        label={<CloseIcon color="error" />}
      />
    </RadioGroup>
  );
}

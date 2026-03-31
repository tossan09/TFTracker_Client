import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Select,
  MenuItem,
} from "@mui/material";
import { useState } from "react";
import FormRowComps from "./FormRowComps";
import { useSets } from "../../hooks/useSets";

const initialFormData = {
  setNumber: "",
  name: "",
  traits: "",
  style: "",
};

export default function AddCompDialog({ open, onClose, onSave }) {
  const [formData, setFormData] = useState(initialFormData);
  const { sets } = useSets();

  // convercao de valores
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "setNumber") {
      const selectedSet = sets.find((s) => s.setNumber === Number(value));
      setFormData({
        ...formData,
        setNumber: value,
        setId: selectedSet?.id,
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // resetar form quando fecha
  const handleCloseDialog = () => {
    setFormData(initialFormData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Add Comp</DialogTitle>
      <DialogContent>
        <FormRowComps label="Set">
          <Select
            name="setNumber"
            value={formData.setNumber || ""}
            onChange={handleChange}
            displayEmpty
            sx={{ width: 200 }}
          >
            {sets.map((s) => (
              <MenuItem key={s.id} value={s.setNumber}>
                {s.setNumber}
              </MenuItem>
            ))}
          </Select>
        </FormRowComps>
        <FormRowComps label="Name">
          <TextField
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            sx={{ width: 200 }}
          />
        </FormRowComps>

        <FormRowComps label="Traits">
          <TextField
            name="traits"
            value={formData.traits}
            onChange={handleChange}
            sx={{ width: 200 }}
          />
        </FormRowComps>

        <FormRowComps label="Style">
          <Select
            name="style"
            value={formData.style || ""}
            onChange={handleChange}
            displayEmpty
            sx={{ width: 200 }}
          >
            <MenuItem value="Flex">Flex</MenuItem>
            <MenuItem value="Fast 9">Fast 9</MenuItem>
            <MenuItem value="Fast 8">Fast 8</MenuItem>
            <MenuItem value="Reroll 7">Reroll 7</MenuItem>
            <MenuItem value="Reroll 6">Reroll 6</MenuItem>
            <MenuItem value="Reroll 5">Reroll 5</MenuItem>
            <MenuItem value="LoseStreak">LoseStreak</MenuItem>
          </Select>
        </FormRowComps>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleCloseDialog} color="error">
          Cancel
        </Button>
        <Button
          onClick={() => {
            onSave(formData);
            handleCloseDialog();
          }}
          color="success"
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

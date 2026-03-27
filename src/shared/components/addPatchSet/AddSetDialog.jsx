import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from "@mui/material";
import { useState } from "react";

const initialFormData = {
  setNumber: "",
};

export default function AddSetDialog({ open, onClose, onSave }) {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCloseDialog = () => {
    setFormData(initialFormData);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Add Patch</DialogTitle>
      <DialogContent>
        <TextField
          name="setNumber"
          label="Set "
          value={formData.setNumber}
          onChange={handleChange}
          required
          sx={{ width: 200, mb: 2 }}
        />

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

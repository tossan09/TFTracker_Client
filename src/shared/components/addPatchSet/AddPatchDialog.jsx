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
  patch_number: "",
  set_id: "",
};

export default function AddPatchDialog({ open, onClose, onSave }) {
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
          name="patch_number"
          label="Patch Number"
          value={formData.patch_number}
          onChange={handleChange}
          required
          sx={{ width: 200, mb: 2 }}
        />

        <TextField
          name="set_id"
          label="Set Id"
          type="number"
          value={formData.set_id}
          onChange={handleChange}
          required
          sx={{ width: 200 }}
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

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
import FormRowMatches from "./FormRowMatches";
import BooleanRadio from "./BooleanRadio";
import { usePatch } from "../../hooks/usePatch";
import { useComps } from "../../hooks/useComps";
import ConfirmDialog from "../tablesComponents/ConfirmDialog";

export default function AddMatchDialog({ open, onClose, onSave }) {
  const [formData, setFormData] = useState({
    patch_id: "",
    patchnumber: "",
    comp_id: "",
    placement: "",
    finallevel: null,
    goldstage32: null,
    goldstage41: null,
    hpstage32: null,
    forced: false,
    contested: false,
    comment: "",
  });

  const patches = usePatch();
  const selectedPatch = patches.find((p) => p.id === formData.patch_id);
  const comps = useComps(selectedPatch?.set_id);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: e.target.type === "number" ? Number(value) : value,
    });
  };

  // quando mudar o patch
  const handlePatchChange = (e) => {
    const patchId = Number(e.target.value);
    const selectedPatch = patches.find((p) => p.id === patchId);

    if (selectedPatch) {
      setFormData({
        ...formData,
        patch_id: selectedPatch.id,
        patchnumber: selectedPatch.patch_number,
        comp_id: "",
      });
    }
  };
  // dialog
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Adicionar Partida</DialogTitle>
      <DialogContent>
        <FormRowMatches label="Patch">
          <Select
            name="patch_id"
            value={formData.patch_id || ""}
            onChange={handlePatchChange}
            displayEmpty
            sx={{ width: 200 }}
          >
            {patches.map((p) => (
              <MenuItem key={p.id} value={p.id}>
                {p.patch_number}
              </MenuItem>
            ))}
          </Select>
        </FormRowMatches>

        <FormRowMatches label="Comp">
          <Select
            name="comp_id"
            value={formData.comp_id || ""}
            onChange={(e) =>
              setFormData({ ...formData, comp_id: e.target.value })
            }
            displayEmpty
            sx={{ width: 200 }}
            disabled={!comps.length}
          >
            {comps.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name}
              </MenuItem>
            ))}
          </Select>
        </FormRowMatches>

        <FormRowMatches label="Placement">
          <Select
            name="placement"
            value={formData.placement}
            onChange={handleChange}
            sx={{ width: 200 }}
          >
            {[...Array(8)].map((_, i) => (
              <MenuItem key={i + 1} value={i + 1}>
                {i + 1}
              </MenuItem>
            ))}
          </Select>
        </FormRowMatches>

        <FormRowMatches label="Final Level">
          <Select
            name="finallevel"
            value={formData.finallevel ?? ""}
            onChange={handleChange}
            sx={{ width: 200 }}
          >
            {Array.from({ length: 10 }, (_, i) => 10 - i).map((num) => (
              <MenuItem key={num} value={num}>
                {num}
              </MenuItem>
            ))}
          </Select>
        </FormRowMatches>

        <FormRowMatches label="Gold stage 3-2">
          <TextField
            type="text"
            name="goldstage32"
            value={formData.goldstage32 ?? ""}
            onChange={handleChange}
            sx={{ width: 200 }}
          />
        </FormRowMatches>

        <FormRowMatches label="Gold stage 4-1">
          <TextField
            type="text"
            name="goldstage41"
            value={formData.goldstage41 ?? ""}
            onChange={handleChange}
            sx={{ width: 200 }}
          />
        </FormRowMatches>

        <FormRowMatches label="Health stage 3-2">
          <Select
            name="hpstage32"
            value={formData.hpstage32 ?? ""}
            onChange={handleChange}
            sx={{ width: 200 }}
          >
            {Array.from({ length: 41 }, (_, i) => 100 - i).map((num) => (
              <MenuItem key={num} value={num}>
                {num}
              </MenuItem>
            ))}
          </Select>
        </FormRowMatches>

        <FormRowMatches label="Forced">
          <BooleanRadio
            name="forced"
            value={formData.forced}
            onChange={(val) => setFormData({ ...formData, forced: val })}
          />
        </FormRowMatches>

        <FormRowMatches label="Contested">
          <BooleanRadio
            name="contested"
            value={formData.contested}
            onChange={(val) => setFormData({ ...formData, contested: val })}
          />
        </FormRowMatches>

        <FormRowMatches label="Comentário">
          <TextField
            name="comment"
            value={formData.comment ?? ""}
            onChange={handleChange}
            multiline
            minRows={3}
            maxRows={6}
            sx={{ width: 200 }}
          />
        </FormRowMatches>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="error">
          Cancel
        </Button>
        <Button onClick={() => setOpenDialog(true)} color="success">
          Save
        </Button>

        <ConfirmDialog
          open={openDialog}
          onClose={() => setOpenDialog(false)}
          onConfirm={() => {
            onSave(formData);
            setOpenDialog(false);
            onClose();
          }}
          title="Deseja Adicionar essa Partida?"
          confirmLabel="Add"
          confirmColor="success"
        />
      </DialogActions>
    </Dialog>
  );
}

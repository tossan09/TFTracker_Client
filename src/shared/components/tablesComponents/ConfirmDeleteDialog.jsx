import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";

export default function ConfirmDeleteDialog({
  open,
  onClose,
  onConfirm,
  title = "Deseja excluir esse item?",
}) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button color="error" onClick={onConfirm}>
          Exclude
        </Button>
      </DialogActions>
    </Dialog>
  );
}

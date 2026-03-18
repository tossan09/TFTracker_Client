import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title = "",
  confirmLabel = "",
  confirmColor = "",
}) {
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{title}</DialogTitle>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button color={confirmColor} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

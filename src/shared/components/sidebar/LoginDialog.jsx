import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
  Button,
  Snackbar,
  Alert,
} from "@mui/material";
import useAuth from "../../hooks/useAuth";

export default function LoginDialog({ open, onClose }) {
  const { login, logout, isAuthenticated } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "",
    variant: "",
  });

  const handleLogin = async () => {
    const result = await login(username, password);

    setAlert({
      open: true,
      message: result.message,
      severity: result.success ? "success" : "error",
      variant: "filled",
    });

    if (result.success) {
      onClose();
    }
  };

  const handleLogout = () => {
    logout();
    setAlert({
      open: true,
      message: "Logout realizado com sucesso!",
      severity: "success",
      variant: "filled",
    });
    onClose();
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} maxWidth="xs">
        <DialogTitle>Login</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Username"
            fullWidth
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            margin="dense"
            label="Password"
            type="password"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          {isAuthenticated && (
            <Button
              onClick={handleLogout}
              color="warning"
              size="small"
              sx={{ mr: "auto", paddingLeft: 2 }}
            >
              Logout
            </Button>
          )}
          <Button onClick={onClose} color="error">
            Cancel
          </Button>
          <Button onClick={handleLogin}>Login</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={alert.open}
        autoHideDuration={5000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setAlert({ ...alert, open: false })}
          message={alert.message}
          severity={alert.severity}
          variant={alert.variant}
          sx={{ width: "100%" }}
        >
          {alert.message}
        </Alert>
      </Snackbar>
    </>
  );
}

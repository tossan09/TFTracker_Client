import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { DarkTheme } from "./shared/theme";
import Sidebar from "./shared/components/sidebar/SideBar";

export default function App() {
  return (
    <ThemeProvider theme={DarkTheme}>
      <CssBaseline />

      <BrowserRouter>

        <Sidebar>
          <AppRoutes />
        </Sidebar>
        
      </BrowserRouter>

    </ThemeProvider>
  );
}

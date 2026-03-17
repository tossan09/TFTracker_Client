import { Routes, Route } from "react-router-dom";
import InitialPage from "../pages/InitialPage";
import TextePage from "../pages/TextePage";
import CompPage from "../pages/CompPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<InitialPage />} />
      <Route path="/FullMatches" element={<TextePage />} />
      <Route path="/Comps" element={<CompPage />} />
    </Routes>
  );
}

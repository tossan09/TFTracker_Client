import { Routes, Route } from "react-router-dom";
import InitialPage from "../pages/InitialPage";

import CompPage from "../pages/CompPage";
import CompDetailsPage from "../pages/CompDetailsPage";
import EditPage from "../pages/EditPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<InitialPage />} />
      <Route path="/FullMatches" element={<CompDetailsPage />} />
      <Route path="/Comps" element={<CompPage />} />
      <Route path="/patch" element={<EditPage />} />
    </Routes>
  );
}

import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Family from "./pages/Family";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/family" element={<Family />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Work from "./pages/Work";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/work" element={<Work />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

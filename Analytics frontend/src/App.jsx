import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Sessions from "./pages/Sessions";
import RegressionPage from "./pages/RegressionPage";
import Methods from "./pages/Methods";
import Report from "./pages/Report";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="sessions" element={<Sessions />} />
        <Route path="regression" element={<RegressionPage />} />
        <Route path="methods" element={<Methods />} />
        <Route path="report" element={<Report />} />
      </Route>
    </Routes>
  );
}
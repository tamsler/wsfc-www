import { Navigate, Route, Routes } from "react-router-dom";
import PageMeta from "./components/PageMeta";
import ScrollToTop from "./components/ScrollToTop";
import SiteLayout from "./components/SiteLayout";
import AboutPage from "./pages/AboutPage";
import AgmPage from "./pages/AgmPage";
import CoachesPage from "./pages/CoachesPage";
import CodeOfConductPage from "./pages/CodeOfConductPage";
import FeesPage from "./pages/FeesPage";
import FieldsPage from "./pages/FieldsPage";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import TryoutsPage from "./pages/TryoutsPage";

export default function App() {
  return (
    <SiteLayout>
      <PageMeta />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/tryouts" element={<TryoutsPage />} />
        <Route path="/fees" element={<FeesPage />} />
        <Route path="/coaches" element={<CoachesPage />} />
        <Route path="/code-of-conduct" element={<CodeOfConductPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/agm" element={<AgmPage />} />
        <Route path="/fields" element={<FieldsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteLayout>
  );
}

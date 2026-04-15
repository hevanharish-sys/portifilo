import { Routes, Route } from "react-router-dom";
import PortfolioCover from "../imports/封面3";
import Home from "../pages/Home";
import ProjectsPage from "../pages/ProjectsPage";
import AchievementsPage from "../pages/AchievementsPage";
import ContactPage from "../pages/ContactPage";
import TargetCursor from "../pages/TargetCursor";

export default function App() {
  return (
    <>
      <TargetCursor
        spinDuration={2}
        hideDefaultCursor
        parallaxOn
        hoverDuration={0.2}
      />
      <Routes>
        <Route path="/" element={<PortfolioCover />} />
        <Route path="/home" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/achievements" element={<AchievementsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </>
  );
}


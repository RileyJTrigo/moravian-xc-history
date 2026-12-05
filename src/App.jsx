import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import TimelinePage from "./pages/TimelinePage";
import SeasonPage from "./pages/SeasonPage";
import ArchivePage from "./pages/ArchivePage";
import SeasonsPage from "./pages/SeasonsPage";

function App() {
  return (
    <BrowserRouter>
      <div>
        <header>
          <Navbar />
        </header>

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/seasons" element={<SeasonsPage />} />
            <Route path="/seasons/:year" element={<SeasonPage />} />
            <Route path="/archive" element={<ArchivePage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
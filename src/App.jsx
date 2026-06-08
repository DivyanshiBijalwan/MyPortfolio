import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ZenithStudio from "./pages/ZenithStudio";
import NeuroTrack from "./pages/NeuroTrack";
import PortfolioProject from "./pages/PortfolioProject";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/zenith" element={<ZenithStudio />} />
        <Route path="/project/neurotrack" element={<NeuroTrack />} />
        <Route path="/project/portfolio" element={<PortfolioProject />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
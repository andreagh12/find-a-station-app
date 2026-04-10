import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage/LandingPage";
import FindAStation from "./pages/FindAStation/FindAStation";
import StationInformation from "./pages/StationInformation/StationInformation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/find-a-station" element={<FindAStation />} />
        <Route path="/station-info" element={<StationInformation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

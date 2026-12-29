
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import MoodCheckIn from "./pages/MoodCheckIn";
import Journal from "./pages/Journal";
import Triggers from "./pages/Triggers";
import Analytics from "./pages/Analytics";
import Recovery from "./pages/Recovery";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/mood" element={<MoodCheckIn />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/triggers" element={<Triggers />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/recovery" element={<Recovery />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

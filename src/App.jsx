import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Body from "./components/Body";
import Drive from "./pages/Drive";
import Shared from "./pages/Shared";
import Recent from "./pages/Recent";
import Trash from "./pages/Trash";
import Starred from "./pages/Starred";

function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen">
        {/* Top Navbar */}
        <Navbar />

        <div className="flex flex-1">
          {/* Sidebar */}
          <Sidebar />

          {/* Body Area */}
          <div className="flex-1 bg-gray-50 p-4 overflow-y-auto">
            <Routes>
              <Route path="/" element={<Drive />} />
              <Route path="/shared" element={<Shared />} />
              <Route path="/recent" element={<Recent />} />
              <Route path="/starred" element={<Starred />} />
              <Route path="/trash" element={<Trash />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;

import React from "react";
import SendPage from "./pages/HomePage";
import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";
import ConnectionPage from "./pages/ConnectionPage";
import ReceivePage from "./pages/ReceivePage";

const App = () => {
  return (
    <div className="bg-[#edeafd] min-h-dvh w-full flex flex-col overflow-hidden">
      <div className="fixed top-0 left-0 z-50 h-fit w-full bg-[#edeafd]/70 backdrop-blur-xl border-b border-white/30">
        <Navbar />
      </div>

      <div className="pt-16 h-fit">
        <Routes>
          <Route path="/" element={<SendPage />} />
          <Route path="/connection/:code" element={<ConnectionPage />} />
          <Route path="/receive/:code" element={<ReceivePage />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;

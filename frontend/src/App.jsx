import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ModeProvider } from "./context/ModeContext";
import Dashboard from "./pages/Dashboard";
import CommentSection from "./pages/CommentSection";

export default function App() {
  return (
    <ModeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/comments" element={<CommentSection />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </ModeProvider>
  );
}

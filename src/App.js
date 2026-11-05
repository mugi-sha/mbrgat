import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./includes/Home";
import About from "./includes/About";
import Contact from "./includes/Contact";
import NotFound from "./includes/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
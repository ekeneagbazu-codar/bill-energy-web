// 1. Import tools we need
//import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

// 2. This is the main App component - the starting point of the website
function App() {
  return (
    // BrowserRouter = Allows us to change pages without reloading
    <BrowserRouter>
      {/* Routes = List of all pages in our app */}
      <Routes>
        {/* When someone enters the URL, show the Home page */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
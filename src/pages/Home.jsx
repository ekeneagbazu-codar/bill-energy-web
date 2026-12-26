//import React from 'react'
import { useNavigate } from 'react-router-dom';
import logoImg from "../assets/logo.png";
import dashboardImg from "../assets/dashboard.png";

//Create the Home page component
function Home() {
  const navigate = useNavigate();
  return (
    // Main container: full screen height, light blue-grey background like your photo
    // min-h-screen = take full height of screen
    // bg-[#E9EDF7] = exact background color from photo
    // flex flex-col = arrange children top to bottom
    <div className="min-h-screen bg-linear-to-br from-[#eef0fa] to-[#dde1f5] flex flex-col font-sans">

      {/* ---------- TOP: LOGO ---------- */}
      {/* p-6 = padding (space) around, flex = arrange in a row */}
      <header className="p-6 px-4 sm:px-6 md:px-12 py-3 shrink-0">
        {/* Logo image, w-30 = width, h-auto = height adjusts automatically */}
        <img src={logoImg} alt="Bill Energy Logo" className="w-30 h-auto" />
      </header>

      {/* ----------CENTER CONTENT ---------- */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-4 sm:px-6 min-h-0">

        {/* Small top text: BILL ENERGY EMPLOYEE PORTAL */}
        <p className="text-xs sm:text-sm md:text-[14px] tracking-widest text-[#1b1f6e] font-semibold uppercase mb-0">
          Bill Energy Employee Portal
        </p>

        {/* Big title: BEEP */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl mb-0 sm:mb-2 font-bold text-[#1a1a1a] mt-1 tracking-tight">
          BEEP
        </h1>

        {/* Small description text under BEEP */}
        <p className="text-[#6b7280] mb-3 sm:mb-4 max-w-xs sm:max-w-none px-2 text-sm md:text-[14px] mt-0.5 text-center">
          Manage HR, leave, payslips, procurement and more
        </p>

        {/* Login Button */}
        <button onClick={() => navigate("/login")} className="bg-[#1b1f6e] hover:bg-[#141856] text-white text-sm font-medium mt-px mb-0 sm:mb-1 px-22 py-2.5 sm:py-2 min-w-45 sm:min-w-55 rounded-full shadow-md transition-colors active:scale-95">
          Login
        </button>

        {/* Large Dashboard Image */}
        <img
          src={dashboardImg}
          alt="BEEP Dashboard Preview"
          className="w-full max-w-110 mt-4 rounded-md shadow-lg border border-white/60 object-cover"
        />
      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="flex justify-between items-center px-12 pb-3 text-[14px] text-slate-700">
        {/* Left side */}
        <p>Copyright © BEEP 2025</p>
        {/* Right side */}
        <a href="#" className="hover:text-slate-700">Privacy Policy</a>
      </footer>
    </div>
  );
}

export default Home;
import React from "react";
import { Link } from "react-router";

const DailyScopeLogo = () => {
  return (
    <div className="flex items-center">
      <div className="w-10 rounded-full">
        <img
          alt="Daily Scope Logo"
          src="https://i.postimg.cc/jSncwD2k/image.png"
        />
      </div>
      <Link to="/"><span className="font-bold text-[#4a5dbd] text-2xl">DailyScope</span></Link>
      
    </div>
  );
};

export default DailyScopeLogo;

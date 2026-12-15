import React from "react";

const TopNavbar = () => {
  return (
    <div className="bg-[#C8102E] text-white text-center px-4 py-2 text-[11px] sm:text-xs leading-snug tracking-wide">
      <p className="font-semibold">Delivering till late. Every single day.</p>
      <p className="font-bold">(7:00 a.m. - 3:00 a.m.)</p>
      <p className="font-normal opacity-95 mt-0.5">
        During peak hours, high order volume may extend delivery times to approximately 1 hour. We appreciate your understanding.
      </p>
    </div>
  );
};

export default TopNavbar;
import React from "react";

const Navbar = () => {
  return (
    <div className="font-semibold text-lg flex items-center p-3">
      <span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#7d67ff"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-send preview-icon"
        >
          <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z" />
          <path d="M20.7 3.3 9.34 14.66" />
        </svg>
      </span>

      <span>Share</span>
      <span className="text-[#7d67ff]">Pin</span>
    </div>
  );
};

export default Navbar;

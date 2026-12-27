import React from "react";

import { FaCircleCheck } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const ProgressBar = ({ progress, file }) => {

  const navigate = useNavigate()

  console.log(file);

  file = {
    name: "traffic-lights-scene",
    size: "12345",
    type: "png",
  };




  return (
    <div className="w-full h-20 mt-5 bg-[#e1dcff] flex flex-col px-2 rounded-lg py-2 justify-between">
      {/* file data */}
      <div className="w-full flex  justify-between ">
        <p className="text-sm w-60 leading-3.5">{file.name}</p>
      </div>

      {/* upload progress */}
      <div className="flex flex-col gap-1 transition-all duration-75">
        {progress != 100 ? (
          <span className="text-xs">Upoading {progress}%</span>
        ) : (
          <span className="text-xs flex items-center gap-1">
            <span>
              <FaCircleCheck color="7d67ff" />
            </span>
            Completed
          </span>
        )}
        <div
          style={{
            width: `${progress}%`,
            height: "6px",
            backgroundColor: "#7d67ff",
            transition: "width 0.2s ease",
            borderRadius: "5px",
          }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;

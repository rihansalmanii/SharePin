import React from "react";

const ProgressBar = ({ progress, file }) => {

    console.log(file)


  return (
    <div className="w-full h-20 mt-5 bg-[#e1dcff] flex flex-col px-2 rounded-lg py-1 justify-between">
        {/* file data */}
      <div className="w-full flex  justify-between ">
        <p className="text-sm w-60 leading-3.5">{file.name}</p>
      </div>

        {/* upload progress */}
      <div className="flex items-center">
        <div
          style={{
            width: `${progress}%`,
            height: "6px",
            backgroundColor: "#7d67ff",
            transition: "width 0.2s ease",
            borderRadius: "5px",
          }}
        />
        <span className="text-xs">{progress}%</span>
      </div>
    </div>
  );
};

export default ProgressBar;

import React from "react";
import FileCard from "./FileCard";

const ReceivedFilesCard = ({ data }) => {
    
  return (
    <div className="h-[70vh] w-full flex flex-col shadow-2xl border border-[#7e67ff4b] rounded-lg p-3 overflow-hidden">
      <p className="text-2xl font-semibold px-2">Files</p>

      <div className="h-px bg-[#7d67ff] mt-2"></div>
      
      <div className="flex-1 min-h-0 pt-2">
        <div className="h-full overflow-y-auto flex flex-col gap-1.5">
        <FileCard data={data} />
      </div>
      </div>
    </div>
  );
};

export default ReceivedFilesCard;

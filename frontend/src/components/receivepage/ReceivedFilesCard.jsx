import React from "react";
import FileCard from "./FileCard";

const ReceivedFilesCard = ({ data }) => {
    
  return (
    <div className="h-fit min-h-[40vh] w-full shadow-2xl border border-[#7e67ff4b] rounded-lg p-3">
      <p className="text-2xl font-semibold px-2">Files</p>
      <div className="h-px bg-[#7d67ff] mt-2"></div>
      <div className="mt-2">
        <FileCard data={data} />
      </div>
    </div>
  );
};

export default ReceivedFilesCard;

import React from "react";

import { LuDownload } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

const FileCard = ({ data }) => {
  console.log(data);

  const fileName = data.data.originalName.split("-").join(" ");
  const link = data.downloadLink;

  return (
    <a href={link}>
      <div className="w-full flex items-center justify-between p-2 bg-[#e3deff] rounded-md">
        <p className="w-[80%] leading-3">{fileName}</p>
        <LuDownload size={24} color="#7d67ff" />
      </div>
    </a>
  );
};

export default FileCard;

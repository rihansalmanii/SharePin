import React from "react";
import { useEffect } from "react";
import { useState } from "react";

import { MdOutlineCloudUpload } from "react-icons/md";
import { uploadFile } from "../../api/fileApi";
import ProgressBar from "./ProgressBar";
import { useNavigate } from "react-router-dom";

const UploadFile = () => {

  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const navigate = useNavigate();

  const handleFileUpload = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    const selectedFile = e.target.files[0];

    if (selectedFile.size > 104857600) {
      console.log("file size exceeds");
      setFile(null);
      return;
    }

    setFile(selectedFile);
    formData.append("file", selectedFile);
    setIsUploading(true);
    setProgress(0);

    try {
      const uploadResponse = await uploadFile(formData, (progressEvent) => {
        const percentage = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total,
        );
        setProgress(percentage);
      });
      console.log(uploadResponse.data);
      setIsUploading(false);

      navigate(`/connection/${uploadResponse?.data.code}`, {
        state: {uploadResponse}
      });
    } catch (err) {
      console.log(err?.message || "upload failed from frontend");
    } finally {
      setIsUploading(false);
      console.log("uploaded!");
    }
  };

  if (isUploading) {
    console.log("uploading...", progress);
  }

  return (
    <div className=" h-fit w-full">
      <div className="border border-dashed border-black/30 w-full h-fit py-8 rounded-lg">
        <label
          htmlFor="fileUpload"
          className="w-[90%] h-fit mx-auto flex items-center justify-center flex-col"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="60"
            height="60"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#7d67ff"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-cloud-upload preview-icon"
          >
            <path d="M12 13v8" />
            <path d="M5 16.75A7 7 0 1 1 15.71 9h1.79a4.5 4.5 0 0 1 1.5 8.742" />
            <path d="m9 16 3-3 3 3" />
          </svg>

          <p className="font-semibold text-md">
            Choose a file or drag and drop
          </p>
          <p className="text-gray-400 text-sm">max file size: 100MB</p>

          <div className="w-1/2 bg-[#7d67ff] text-white text-center rounded-full mt-7 py-1 cursor-pointer">
            Upload File
          </div>
        </label>

        <input
          id="fileUpload"
          type="file"
          hidden
          onChange={(e) => handleFileUpload(e)}
        />
      </div>
      <div></div>

      {/* uploading progress */}
      {isUploading && <ProgressBar progress={progress} file={file} />}
    </div>
  );
};

export default UploadFile;

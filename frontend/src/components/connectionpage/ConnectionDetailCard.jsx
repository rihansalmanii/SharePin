import React from "react";

import { IoMdArrowBack } from "react-icons/io";
import Countdown from "./Countdown";
import { useNavigate } from "react-router-dom";
import { deleteConnection } from "../../api/fileApi";

const ConnectionDetailCard = ({ code, connectionExpiresAt }) => {

  const navigate = useNavigate()

  const codeArr = code?.code.toString().split("");

  const handleBack = async () => {
    try {
      const deleteResponse = await deleteConnection(code.code)
      console.log(deleteResponse)
      if(deleteResponse) {
        navigate(-1)
      }
    } catch(err) {
      console.log(err?.message || "deletion failed at handleback")
    }

  }

  return (
    <div className="h-fit w-[85%] shadow-2xl  mx-auto rounded-xl p-4">
      <div className="flex items-center gap-4 px-1">
        <button onClick={handleBack}>
          <IoMdArrowBack color="#000" size={18} />
        </button>
        <div>
          <p className="text-2xl font-bold">Waiting...</p>
        </div>
      </div>
      <div className=" ml-5 font-semibold text-black/50 mt-2 px-5 flex flex-col gap-2">
        <p className="leading-3.5 text-sm">Enter the 6-digit key on the receiving device</p>
        <Countdown connectionExpiresAt={connectionExpiresAt}/>
      </div>

      {/* code */}
      <div className="w-full mt-7 gap-1 flex items-center justify-evenly ">
        {codeArr?.map((c, idx) => (
          <div
            key={idx}
            className="h-16 w-12 bg-[#846eff] text-white rounded-sm flex items-center justify-center text-3xl font-semibold"
          >
            {c}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ConnectionDetailCard;

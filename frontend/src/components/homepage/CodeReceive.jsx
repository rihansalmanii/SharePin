import React, { useState } from "react";

import { MdOutlineKey } from "react-icons/md";
import { getFile } from "../../api/fileApi";
import { useNavigate } from "react-router-dom";

const CodeReceive = () => {

  const navigate = useNavigate()

  const [code, setCode] = useState("");

  const handleCode = (e) => {
    let c = e.target.value
    setCode(c)
  }

  const handleConnect = async () => {
    try {
      const receiveResponse = await getFile(code)

      if(receiveResponse) {
        navigate(`/receive/${code}`, {
          state: receiveResponse
        })
      }
    } catch(err) {
      console.log(err?.message)
    }
  }

  return (
    <div className="shadow-2xl p-4 rounded-lg flex flex-col gap-3 border border-[#7d67ff]/30">
     <div className=" flex flex-col gap-7">
       <p className="text-2xl font-bold text-[#000000] px-2">Receive</p>

      <div className="flex items-center">
        <input id="key" type="text" className="font-semibold text-md w-full bg-white" 
        value={code}
        onChange={(e) => handleCode(e)}
        />
        <span className="rotate-270">
          <MdOutlineKey size={30} color="#7d67ff" />
        </span>
      </div>
     </div>
        <button className="bg-[#7d67ff] text-white font-semibold text-md rounded-md py-2"
        onClick={handleConnect}>Receive</button>
    </div>
  );
};

export default CodeReceive;

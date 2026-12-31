import React, { useEffect, useState } from "react";

import { IoMdArrowBack } from "react-icons/io";
import Countdown from "./Countdown";
import { useNavigate } from "react-router-dom";
import { deleteConnection, getStatus } from "../../api/fileApi";

const ConnectionDetailCard = ({ code, connectionExpiresAt }) => {

  const [isClaimed, setIsClaimed] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  const navigate = useNavigate();

  const codeArr = code?.code.toString().split("");

  const handleBack = async () => {
    try {
      const deleteResponse = await deleteConnection(code.code);

      if (deleteResponse) {
        navigate(-1);
      }
    } catch (err) {
      console.log(err?.message || "deletion failed at handleback");
    }
  };

  const checkStatus = async () => {
    try {
      let status = await getStatus(code?.code);
      console.log(status.status);
      return status.status;
    } catch (err) {
      console.log(err?.message || "failed");
    }
  };

  useEffect(() => {
    let statusInterval;
    setIsChecking(true);

    const initialize = async () => {
      try {
        const initialStatus = await getStatus(code?.code);
        if (initialStatus.status === "claimed") {
          setIsClaimed(true);
          setIsChecking(false);
          clearInterval(statusInterval);
        }

        if (!isClaimed) {
          statusInterval = setInterval(async () => {
            let status = await checkStatus();
            if (status === "claimed") {
              setIsClaimed(true);
              clearInterval(statusInterval);
            }
          }, 3000);
        }
        setIsChecking(false);
      } catch (err) {
        console.log(err?.message);
        setIsChecking(false);
      } finally {
        setIsChecking(false);
      }
    };

    initialize();

    return () => clearInterval(statusInterval);
  }, [code?.code]);



  return (
    <div className="h-fit w-[85%] shadow-2xl  mx-auto rounded-xl p-4">
      {isChecking ? (
        <div className="text-3xl flex items-center justify-center font-semibold h-[30vh] w-full">
          <p>Checking..</p>
        </div>
      ) : isClaimed ? (
        <div className="h-[30vh] w-full flex flex-col ">
          <div className="text-3xl flex items-center justify-center font-semibold h-[80%] w-full">
            <p>Claimed</p>
          </div>
          <div className="bg-[#7d67ff] w-full text-center text-white rounded-md py-1 font-semibold">
            <button onClick={() => navigate("/")}>Go back</button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-4 px-1">
            <button onClick={handleBack}>
              <IoMdArrowBack color="#000" size={18} />
            </button>
            <div>
              <p className="text-2xl font-bold">Waiting...</p>
            </div>
          </div>
          <div className="ml-5 font-semibold text-black/50 mt-2 px-5 flex flex-col gap-2">
            <p className="leading-3.5 text-sm">
              Enter the 6-digit key on the receiving device
            </p>
            <Countdown connectionExpiresAt={connectionExpiresAt} code={code?.code} />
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
      )}
    </div>
  );
};

export default ConnectionDetailCard;

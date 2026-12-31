import React, { useEffect, useState } from "react";
import { deleteExpiredConnection } from "../../api/fileApi";
import { useNavigate } from "react-router-dom";

const Countdown = ({ connectionExpiresAt, code }) => {
  const [remainingTime, setRemainingTime] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    let remainingTimeInterval;
    const deletionTriggered = { current: false };

    const calculateRemainingTime = () => {
      const expiryTime = new Date(connectionExpiresAt).getTime();
      const currentTime = Date.now();

      const rt = Math.max(0, expiryTime - currentTime);

      setRemainingTime(rt);

      return rt;
    };

    const deleteConnection = async () => {
      if (deletionTriggered.current) return;

      deletionTriggered.current = true;
      clearInterval(remainingTimeInterval);

      try {
        const response = await deleteExpiredConnection(code);
        console.log(response)
        navigate("/")
      } catch (err) {
        console.log(err?.message || "failed");
      }
    };

    const checkExpiry = async () => {
      const remT = calculateRemainingTime();

      if (remT <= 0) {
        await deleteConnection();
      }
    };

    checkExpiry()

    remainingTimeInterval = setInterval(checkExpiry, 1000);

    return () => clearInterval(remainingTimeInterval);
  }, [connectionExpiresAt, code, navigate]);

  let minutes = Math.floor(remainingTime / 60000);
  let seconds = Math.floor((remainingTime % 60000) / 1000);

  minutes = String(minutes).padStart(2, "0");
  seconds = String(seconds).padStart(2, "0");

  return (
    <div>
      <p>
        Expires in{" "}
        <span className="font-bold text-md text-[#7d67ff]">
          {minutes}:{seconds}
        </span>
      </p>
    </div>
  );
};

export default Countdown;

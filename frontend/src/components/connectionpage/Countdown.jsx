import React, { useEffect, useState } from "react";

const Countdown = ({ connectionExpiresAt }) => {
  const [remainingTime, setRemainingTime] = useState(null);

  useEffect(() => {
    let remainingTimeInterval;

    const calculateRemainingTime = () => {
      const expiryTime = new Date(connectionExpiresAt).getTime();
      const currentTime = Date.now();

      const rt = Math.max(0, expiryTime - currentTime);

      if (rt <= 0) {
        clearInterval(remainingTimeInterval);
      }

      setRemainingTime(rt);

      return rt;
    };

    let remT = calculateRemainingTime();

    if (remT > 0) {
      remainingTimeInterval = setInterval(() => {
        calculateRemainingTime();
      }, 1000);
    }

    return () => clearInterval(remainingTimeInterval);
  }, [connectionExpiresAt]);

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

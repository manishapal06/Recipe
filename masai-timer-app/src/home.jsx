import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [showTimer, setShowTimer] = useState(false);
  const [timer, setTimer] = useState(10);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    let interval;
    if (showTimer && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setShowTimer(false);
      setShowConfirm(false);
    }

    return () => clearInterval(interval);
  }, [showTimer, timer]);

  const handleFetchClick = () => {
    setShowTimer(true);
    setTimer(10);
    setShowConfirm(true);
  };

  const handleYes = () => {
    setShowTimer(false);
    setShowConfirm(false);
    navigate("/data");
  };

  const handleNo = () => {
    setShowTimer(false);
    setShowConfirm(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {!showTimer && !showConfirm && (
        <button onClick={handleFetchClick}>Fetch Data</button>
      )}

      {showTimer && (
        <h1 style={{ color: timer <= 5 ? "red" : "green" }}>{timer}</h1>
      )}

      {showConfirm && (
        <div>
          <p>Are you sure you want to fetch the data?</p>
          <button onClick={handleYes}>Yes</button>
          <button onClick={handleNo}>No</button>
        </div>
      )}
    </div>
  );
}

export default Home;

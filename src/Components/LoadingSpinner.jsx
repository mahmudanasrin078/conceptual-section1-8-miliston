import React from "react";
import { PacmanLoader } from "react-spinners";

const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center mt-[400px]">
      <PacmanLoader color={"purple"}></PacmanLoader>
    </div>
  );
};

export default LoadingSpinner;

import React from "react";

function Button({
  children,
  size = "default",
  bg = false,
  border = false,
  className = "",
}) {
  const sizeClass = {
    sm: "px-7 py-3 text-sm",
    default: "px-5 py-3 text-base",
    lg: "px-7 py-3 text-sm",
  };

  return (
    <div>
      <button
        className={`rounded-3xl font-medium transition-all flex justify-center items-center ${sizeClass[size]} ${bg ? "bg-blue-400 text-white" : ""} ${border ? "border border-purple-950 text-purple-950" : ""} ${className}`}
      >
        {children}
      </button>
    </div>
  );
}

export default Button;

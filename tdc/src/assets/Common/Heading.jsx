import React from "react";

const Heading = ({ children, className = "" }) => {
  return (
    <h1 className={`text-2xl xl:text-5xl font-medium leading-16 font-heading ${className}`}>
      {children}
    </h1>
  );
};

export default Heading;
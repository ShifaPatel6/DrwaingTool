import { useState } from "react";
import { ToolContext } from "./ToolContext";

export const ToolProvider = ({ children }) => {
  const [size, setSize] = useState(1);
  const [tool, setTool] = useState("text");

  console.log("Tool from context:", tool);
  return (
    <ToolContext.Provider value={{ size, setSize, tool, setTool }}>
      {children}
    </ToolContext.Provider>
  );
};

import { useState } from "react";
import { ColorContext } from "./ColorContext";

export const ColorProvider = ({ children }) => {
  const [color, setColor] = useState("black"); // default pencil color
  return (
    <ColorContext.Provider value={{ color, setColor }}>
      {children}
    </ColorContext.Provider>
  );
};

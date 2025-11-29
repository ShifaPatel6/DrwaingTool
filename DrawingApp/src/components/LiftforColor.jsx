import React from "react";
import ColorPicker from "./ColorPicker";
import Canvas from "./Canvas";
const LiftforColor = ({ color }) => {
  return (
    <div>
      <ColorPicker></ColorPicker>
      <Canvas></Canvas>
    </div>
  );
};

export default LiftforColor;

import { useState, useRef, useEffect } from "react";
import { ChromePicker } from "react-color";
import Button from "@mui/material/Button";
import { useColor } from "../Context/useColor";
import { useSize } from "../Context/useSize";

const ColorPicker = () => {
  const { color, setColor } = useColor();
  const [pickerRef, setPickerRef] = useState(false);
  const { tool, setTool } = useSize();

  const pickerR = useRef(null);

  useEffect(() => {
    function handleCloseOutside(event) {
      if (pickerR.current && !pickerR.current.contains(event.target)) {
        setPickerRef(false);
      }
    }
    document.addEventListener("mousedown", handleCloseOutside);
    return () => {
      document.removeEventListener("mousedown", handleCloseOutside);
    };
  }, []);

  return (
    <>
      <container
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          background: "white",
          flexDirection: "column",
          borderRadius: "10px",
          padding: "10px",
          height: "60px",
        }}
      >
        <Button
          onClick={() => {
            setTool("pencil");
            setPickerRef(!pickerRef);
          }}
          sx={{ background: `${color}`, padding: "20px", minWidth: "40px" }}
        ></Button>
        <div
          style={{
            color: "black",
            fontSize: "12px",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          color
        </div>
      </container>
      {pickerRef && (
        <div
          ref={pickerR}
          style={{
            padding: "20px",
            zIndex: "100",
            position: "absolute",
            top: "60px",
            right: "5px",
          }}
        >
          <ChromePicker
            color={color}
            onChange={(updatedColor) => setColor(updatedColor.hex)}
          />
        </div>
      )}
    </>
  );
};

export default ColorPicker;

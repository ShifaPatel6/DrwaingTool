import React from "react";
import Button from "@mui/material/Button";
import { useSize } from "../Context/useSize";
import SelectFont from "./SelectFont";

const Tools = () => {
  const [open, setOpen] = React.useState(false);
  const { size, setSize, tool, setTool } = useSize();

  const BrushSize = () => {
    setOpen(!open);
  };

  const handleSizeChange = (size) => {
    console.log("from tools", size);
    setSize(size);
  };

  const handelEraser = (tool) => {
    setTool(tool);
    console.log(tool);
  };

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: "60px",
          // background: "lightgrey",
          borderRadius: "10px",
          padding: "10px",
          minWidth: "280px",
          gap: "20px",
        }}
      >
        <div
          className="pencilSize"
          style={{
            // padding: "20px",
            minWidth: "50px",
            background: "white",
            minHeight: "55px",
            borderRadius: "10px",
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
          }}
        >
          <Button
            sx={{
              backgroundImage: "url(../assets/lines.png) ",
              backgroundSize: "cover",
              backgroundPosition: "center",
              width: "35px",
              height: "35px",
              minWidth: "20px",
              borderRadius: "10px",
            }}
            onClick={() => {
              BrushSize();
              setTool("pencil");
            }}
          />
          {open && (
            <div
              style={{
                background: "white",
                marginTop: "20%",
                minWidth: "80px",
                padding: "10px",
                minHeight: "90px",
                zIndex: "100",
                position: "absolute",
                borderRadius: "10px",
                boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
                border: "1px  grey",
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "black",
                  marginTop: "10px",
                  cursor: "pointer",
                }}
              >
                <img
                  src="../assets/line.jpg"
                  alt="brush icon"
                  width={80}
                  height={15}
                  onClick={() => {
                    handleSizeChange(1);
                  }}
                />
                <div>
                  <img
                    src="../assets/line1.jpg"
                    alt="brush icon"
                    width={80}
                    height={15}
                    onClick={() => {
                      handleSizeChange(2);
                    }}
                  />
                </div>
                <div>
                  <img
                    src="../assets/line2.jpg"
                    alt="brush icon"
                    width={80}
                    height={15}
                    onClick={() => {
                      handleSizeChange(3);
                    }}
                  />
                </div>
                <img
                  src="../assets/line3.jpg"
                  alt="brush icon"
                  width={80}
                  height={15}
                  onClick={() => {
                    handleSizeChange(4);
                  }}
                />
              </div>
            </div>
          )}
        </div>
        <div
          className="Eraser"
          style={{
            minWidth: "50px",
            background: "white",
            minHeight: "55px",
            borderRadius: "10px",
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
          }}
        >
          <Button
            sx={{
              padding: "20px",
              minWidth: "35px",
              background: "white",
              minHeight: "35px",
              backgroundImage: "url(../assets/eraser.png) ",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "10px",
            }}
            onClick={() => handelEraser("eraser")}
          />
        </div>

        <div
          className="text"
          style={{
            minWidth: "50px",
            background: "white",
            minHeight: "55px",
            borderRadius: "10px",
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
          }}
        >
          <Button
            sx={{
              padding: "20px",
              minWidth: "35px",
              background: "white",
              minHeight: "35px",
              backgroundImage: "url(../assets/font.png) ",
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "10px",
            }}
            onClick={() => {
              setTool("text");
            }}
          />
        </div>

        <div
          className="Eraser"
          style={{
            minWidth: "50px",
            background: "white",
            minHeight: "55px",
            borderRadius: "10px",
            justifyContent: "center",
            alignItems: "center",
            display: "flex",
          }}
        >
          <div
            sx={{
              padding: "20px",
              minWidth: "3px",
              background: "white",
              minHeight: "35px",
            }}
            onClick={() => {
              setTool("FontSize");
            }}
          >
            <h5 style={{ color: "black", cursor: "pointer" }}>Size</h5>
          </div>
        </div>
        <SelectFont></SelectFont>
      </div>
    </>
  );
};

export default Tools;

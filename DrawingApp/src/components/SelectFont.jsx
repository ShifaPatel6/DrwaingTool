import * as React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { useSize } from "../Context/useSize";

export default function SelectFont() {
  const [font, setFont] = React.useState("");
  const [showFontDropdown, setShowFontDropdown] = React.useState(false); // ✅ boolean
  const { setTool } = useSize();

  const handleChange = (event) => {
    setFont(event.target.value);
  };
  const handleOpen = () => {
    setShowFontDropdown((prev) => !prev);
    console.log("opened");
  };

  return (
    <>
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
            setTool("font");
            handleOpen();
          }}
        >
          <h5 style={{ color: "black", cursor: "pointer" }}>font</h5>
        </div>
      </div>
      {showFontDropdown && (
        <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
          <InputLabel id="demo-select-small-label">Font</InputLabel>
          <Select
            labelId="demo-select-small-label"
            id="demo-select-small"
            value={font}
            label="Font"
            onChange={handleChange}
          >
            <MenuItem value="">
              <em>None</em>
            </MenuItem>
            <MenuItem value={10}>Ten</MenuItem>
            <MenuItem value={20}>Twenty</MenuItem>
            <MenuItem value={30}>Thirty</MenuItem>
          </Select>
        </FormControl>
      )}
    </>
  );
}

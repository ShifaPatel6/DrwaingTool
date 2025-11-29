import ColorPicker from "./Colorpicker";
import { Box } from "@mui/material";
import Tools from "./Tools";
const ToolAndColor = () => {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "10px" }}>
      <Box>
        <Tools />
      </Box>
      <Box>
        <ColorPicker></ColorPicker>
      </Box>
    </div>
  );
};
export default ToolAndColor;

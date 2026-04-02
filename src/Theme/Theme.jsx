import { createTheme } from "@mui/material/styles";
import typography from "./Typography";
import { ComponentStyles } from "./ComponentStyle";


const theme = createTheme({
  typography,
  components: ComponentStyles,
  palette: {
    primary: {
      main: "#012425",
    },
  },
});

export default theme;
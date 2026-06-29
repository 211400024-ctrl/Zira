import { createTheme, ThemeProvider } from "@mui/material/styles";
import AppRoutes from "./routes/AppRoutes";

// ✅ Global theme fix (THIS is what was missing)
const theme = createTheme({
  typography: {
    fontFamily: "Nunito, system-ui, -apple-system, sans-serif",
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AppRoutes />
    </ThemeProvider>
  );
}

export default App;
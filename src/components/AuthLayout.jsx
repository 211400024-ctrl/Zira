import { Box, Paper } from "@mui/material";

const AuthLayout = ({ children }) => {
  return (
    <Box
      sx={{
        height: "100vh",          // full screen lock
        width: "100%",
        overflow: "hidden",       // prevent page scroll
        boxSizing: "border-box",

        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        background: "#F8FAFC",

        // 🔥 IMPORTANT: removes document scroll behavior
        position: "fixed",
        top: 0,
        left: 0,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: "500px",

          // prevents internal overflow issues
          maxHeight: "100%",
          overflow: "hidden",

          p: 4,
          borderRadius: "24px",
          border: "1px solid #E5E7EB",
          boxShadow: "0px 10px 40px rgba(0,0,0,0.08)",

          boxSizing: "border-box",
        }}
      >
        {children}
      </Paper>
    </Box>
  );
};

export default AuthLayout;
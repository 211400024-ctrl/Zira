import { Box, Typography } from "@mui/material";
import logo from "../assets/Capture.png";

const LogoHeader = ({ title, subtitle }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        mb: 4,
      }}
    >
      <img
        src={logo}
        alt="Zira Logo"
        style={{
          width: "120px",
          height: "auto",
          marginBottom: "20px",
        }}
      />

      <Typography
        sx={{
          fontSize: "30px",
          fontWeight: 700,
          color: "#111827",
          textAlign: "center",
        }}
      >
        {title}
      </Typography>

      <Typography
        sx={{
          mt: 1,
          color: "#6B7280",
          fontSize: "15px",
          textAlign: "center",
        }}
      >
        {subtitle}
      </Typography>
    </Box>
  );
};

export default LogoHeader;
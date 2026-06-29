import { Stack, Typography } from "@mui/material";

const PasswordRequirements = ({ checks }) => {
  return (
    <Stack spacing={0.5}>
      <Typography
        variant="body2"
        sx={{
          color: checks.minLength
            ? "#16A34A"
            : "#EF4444",
          transition: "0.3s",
        }}
      >
        Minimum 8 characters
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: checks.lowercase
            ? "#16A34A"
            : "#EF4444",
          transition: "0.3s",
        }}
      >
        One lowercase letter
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: checks.uppercase
            ? "#16A34A"
            : "#EF4444",
          transition: "0.3s",
        }}
      >
        One uppercase letter
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: checks.digit
            ? "#16A34A"
            : "#EF4444",
          transition: "0.3s",
        }}
      >
        One digit (0-9)
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: checks.special
            ? "#16A34A"
            : "#EF4444",
          transition: "0.3s",
        }}
      >
        One special character
      </Typography>
    </Stack>
  );
};

export default PasswordRequirements;
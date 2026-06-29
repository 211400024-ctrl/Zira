import {
  Typography,
  TextField,
  Button,
  Stack,
} from "@mui/material";

import AuthLayout from "../components/AuthLayout";

const ForgotPassword = () => {
  return (
    <AuthLayout>
      <Typography
        variant="h5"
        fontWeight="bold"
        mb={2}
      >
        Forgot Password
      </Typography>

      <Stack spacing={2}>
        <TextField
          label="Email"
          fullWidth
        />

        <Button
          variant="contained"
          disabled
        >
          Coming Soon
        </Button>
      </Stack>
    </AuthLayout>
  );
};

export default ForgotPassword;
import { useState } from "react";
import {
  Button,
  TextField,
  Stack,
  Typography,
  InputAdornment,
  IconButton,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import { Link } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import LogoHeader from "../components/LogoHeader";
import { loginUser } from "../services/authService";

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "16px",
    backgroundColor: "#F9FAFB",
  },
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [showPassword,
    setShowPassword] =
    useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser({
        email,
        password,
      });

      console.log(response.data);

      alert("Login Successful");
    } catch (error) {
      console.error(error);
      alert("Invalid credentials");
    }
  };

  return (
    <AuthLayout>
      <LogoHeader
        title="Welcome to Zira"
        subtitle="Login to continue"
      />

      <form onSubmit={handleLogin}>
        <Stack spacing={3}>
          <TextField
            label="Email"
            type="email"
            fullWidth
            required
            sx={inputStyles}
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <TextField
            label="Password"
            type={
              showPassword
                ? "text"
                : "password"
            }
            fullWidth
            required
            sx={inputStyles}
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    edge="end"
                  >
                    {showPassword ? (
                      <VisibilityOff />
                    ) : (
                      <Visibility />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Typography
            align="right"
            component={Link}
            to="/forgot-password"
            sx={{
              textDecoration: "none",
              color: "#2563EB",
              fontWeight: 600,
              fontSize: "16px",
              transition: "0.3s",
              "&:hover": {
                color: "#1D4ED8",
              },
            }}
          >
            Forgot Password?
          </Typography>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              py: 1.6,
              borderRadius: "18px",
              textTransform: "none",
              fontSize: "16px",
              fontWeight: 600,
              background:
                "linear-gradient(90deg,#2563EB,#3B82F6)",
            }}
          >
            Sign In
          </Button>

          <Typography
            align="center"
            variant="body2"
          >
            Don't have an account?{" "}
            <Typography
              component={Link}
              to="/signup"
              sx={{
                textDecoration: "none",
                fontSize: "16px",
                color: "#2563EB",
                fontWeight: 600,
                cursor: "pointer",
                transition:
                  "all 0.3s ease",
                "&:hover": {
                  color: "#1D4ED8",
                },
              }}
            >
              Create Account
            </Typography>
          </Typography>
        </Stack>
      </form>
    </AuthLayout>
  );
};

export default Login;
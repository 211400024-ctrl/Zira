import { useState } from "react";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";

import {
  Visibility,
  VisibilityOff,
} from "@mui/icons-material";

import {
  TextField,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import LogoHeader from "../components/LogoHeader";
import PasswordRequirements from "../components/PasswordRequirements";

import {
  validateEmail,
  isPasswordValid,
} from "../utils/validators";

import { signupUser } from "../services/authService";

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "16px",
    backgroundColor: "#F9FAFB",
  },
};

const Signup = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showRequirements,
    setShowRequirements] =
    useState(false);

  const [emailTouched,
    setEmailTouched] =
    useState(false);

  const checks = {
    minLength: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    digit: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const emailValid =
    validateEmail(email);

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!emailValid) {
      alert("Please enter a valid email");
      return;
    }

    if (!isPasswordValid(password)) {
      alert(
        "Password requirements not met"
      );
      return;
    }

    try {
      await signupUser({
        name,
        email,
        password,
      });

      alert(
        "Account created successfully"
      );

      navigate("/");
    } catch (error) {
      console.error(error);
      alert(
        "Unable to create account"
      );
    }
  };

  return (
    <AuthLayout>
      <LogoHeader
        title="Create Account"
        subtitle="Start managing your work with Zira"
      />

      <form onSubmit={handleSignup}>
        <Stack spacing={3}>
          <TextField
            label="Full Name"
            fullWidth
            required
            sx={inputStyles}
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <TextField
            label="Email"
            fullWidth
            required
            sx={inputStyles}
            value={email}
            onBlur={() =>
              setEmailTouched(true)
            }
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          {emailTouched &&
            email.length > 0 &&
            !emailValid && (
              <Typography
                variant="body2"
                color="error"
              >
                Please enter a valid email
              </Typography>
            )}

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
            onFocus={() =>
              setShowRequirements(true)
            }
            onChange={(e) =>
              setPassword(e.target.value)
            }
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    edge="end"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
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

          {showRequirements && (
            <PasswordRequirements
              checks={checks}
            />
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              py: 1.6,
              borderRadius: "16px",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "16px",
              background:
                "linear-gradient(90deg,#2563EB,#3B82F6)",
            }}
          >
            Create Account
          </Button>

          <Typography
            align="center"
            variant="body2"
          >
            Already have an account?{" "}
            <Typography
              component={Link}
              to="/"
              sx={{
                textDecoration: "none",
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
              Login
            </Typography>
          </Typography>
        </Stack>
      </form>
    </AuthLayout>
  );
};

export default Signup;

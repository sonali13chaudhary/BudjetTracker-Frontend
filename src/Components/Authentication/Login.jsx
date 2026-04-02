import {
  Box,
  Button,
  InputAdornment,
  Paper,
  Stack,
  styled,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { emailRegex } from "../../Common/Constant";
import Alert from "../../Common/Alert";
import { useLoginMutation } from "../../Redux/services/BudgetTrackerApi";
import { userAuthentication } from "../../Redux/authSlice";

const LogIn = () => {
  const [loginApi] = useLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: null, password: null });
  const [check, setCheck] = useState(false);

  console.log("formData", formData);

  const changeHandler = (value, key) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [key]: value,
    }));
  };

  const validationForm = (e) => {
    e.preventDefault();
    if (
      !formData?.password ||
      !formData?.email ||
      !formData?.email.match(emailRegex)
    ) {
      setCheck(true);
    } else {
      setCheck(false);
      Submit();
    }
  };

  const Submit = async () => {
    const response = await loginApi({
      email: formData?.email,
      password: formData?.password,
    });
    const { data, error } = response;
    if (data) {
      console.log(data);
      dispatch(
        userAuthentication({
          loggedIn: true,
          data: { token: data?.token, user: data.user },
        })
      );
      navigate("/login");
      dispatch(Alert.success("Logged-in successfully!"));
      return;
    }

    if (error?.data) {
      const errorMessage = Object.entries(error.data)
        .map(([key, msgs]) => `${key}: ${msgs.join(", ")}`)
        .join("\n");
      dispatch(Alert.warning(errorMessage));
      return;
    }
    dispatch(Alert.error("An unexpected error occurred."));
  };

  return (
    <StyledLoginContainer>
      <Box
        p={3}
        component={Paper}
        maxWidth={450}
        minWidth={330}
        sx={{ width: "100%" }}
        position="relative"
      >
        <form
          onSubmit={validationForm}
          style={{ position: "relative", width: "100%" }}
        >
          <Stack
            direction="column"
            gap={2}
            maxWidth={450}
            minWidth={320}
            sx={{ margin: "auto" }}
          >
            <Typography
              variant="h2"
              mb={2}
              alignItems="center"
              justifyContent={"center"}
              display={"flex"}
            >
              Welcome back !
            </Typography>
            <Box>
              <TextField
                label="Email"
                type={"text"}
                placeholder="xyz@gmail.com"
                name="email"
                onChange={(e) => changeHandler(e.target.value, "email")}
                sx={{ width: "100%" }}
                error={
                  (!formData?.email && check) ||
                  (formData?.email && !formData?.email.match(emailRegex))
                }
                helperText={
                  !formData?.email && check
                    ? "Please Enter Email"
                    : formData?.email && !formData?.email.match(emailRegex)
                    ? "Please Enter Valid Email"
                    : null
                }
              />
            </Box>

            <Box sx={{ mt: 2.5 }}>
              <TextField
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="xyz@123!"
                name="password"
                onChange={(e) => changeHandler(e.target.value, "password")}
                error={!formData?.password && check}
                helperText={
                  !formData?.password && check ? "Please Enter Password" : null
                }
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end" sx={{ cursor: "pointer" }}>
                      {showPassword ? (
                        <Visibility
                          fontSize="small"
                          onClick={() => setShowPassword(false)}
                        />
                      ) : (
                        <VisibilityOff
                          fontSize="small"
                          onClick={() => setShowPassword(true)}
                        />
                      )}
                    </InputAdornment>
                  ),
                }}
                sx={{ width: "100%" }}
              />
            </Box>

            <Stack
              direction="row"
              alignItems="center"
              justifyContent={"center"}
            >
              <Link to={"/Signup"} style={{ all: "unset" }}>
                <Typography
                  fontSize={14}
                  fontWeight={600}
                  sx={{
                    cursor: "pointer",
                    color: "#5138ee",
                    "&:hover": {
                      textDecoration: "underline",
                    },
                  }}
                >
                  SIGNUP
                </Typography>
              </Link>
            </Stack>

            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                fontWeight: 600,
                background: "#5138ee",
              }}
            >
              LOGIN
            </Button>
          </Stack>
        </form>
      </Box>
    </StyledLoginContainer>
  );
};

export default LogIn;

const StyledLoginContainer = styled(Box)`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  .left-section,
  .right-section {
    height: 100%;
    flex: 1;
    width: 100%;
  }
  .logo {
    width: 140px;
    position: absolute;
    top: 12px;
    left: 12px;
  }

  .left-section .company-banner {
    max-width: 90%;
    max-height: 90%;
    object-fit: contain;
    border-radius: 10px;
  }

  @media (max-width: 762px) {
    .left-section {
      display: none;
    }
  }
`;

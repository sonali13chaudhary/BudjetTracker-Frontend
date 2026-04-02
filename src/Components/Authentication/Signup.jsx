import React, { useState } from "react";
import {
  Box,
  Paper,
  Stack,
  styled,
  TextField,
  Typography,
  Button,
  InputAdornment,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { useDispatch } from "react-redux";
import { useRegisterMutation } from "../../Redux/services/BudgetTrackerApi";
import Alert from "../../Common/Alert";
import { emailRegex } from "../../Common/Constant";

const Signup = () => {
  const [signUpApi] = useRegisterMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [check, setCheck] = useState(false);
  const [isDisabled, setIsdisabled] = useState(false);
  const [formData, setFormData] = useState({
    fist_name: null,
    last_name: null,
    password: null,
    confirmPassword: null,
    email: null,
  });

  const changeHandler = (value, key) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      [key]: value,
    }));
  };

  const validationForm = (e) => {
    e.preventDefault();
    if (
      !formData?.fist_name ||
      !formData?.last_name ||
      !formData?.email ||
      !formData?.email.match(emailRegex) ||
      !formData?.password ||
      !formData?.confirmPassword ||
      formData?.password != formData?.confirmPassword
    ) {
      setCheck(true);
    } else {
      setCheck(false);
      Submit();
    }
  };

  const Submit = async () => {
    setIsdisabled(true);

    const response = await signUpApi({
      email: formData?.email,
      password: formData?.password,
      password_confirmation: formData?.confirmPassword,
      first_name: formData?.fist_name,
      last_name: formData?.last_name,
    });
    setIsdisabled(false);
    const { data, error } = response;
    if (data) {
      dispatch(Alert.success("Signup successful!"));
      navigate("/");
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
    <StyledMainContainer>
      <Box
        p={3}
        component={Paper}
        maxWidth={450}
        minWidth={330}
        sx={{ width: "100%" }}
        position="relative"
      >
        <form onSubmit={validationForm}>
          <Typography
            variant="h3"
            sx={{ textAlign: "center" }}
            fontWeight={600}
          >
            Sign up for Budget Tracker
          </Typography>
          <Stack direction={"column"} gap={2} mt={2} sx={{ width: "100%" }}>
            <TextField
              label={"First Name*"}
              placeholder="Jhon"
              onChange={(e) => changeHandler(e.target.value, "fist_name")}
              error={!formData?.fist_name && check}
              helperText={
                !formData?.fist_name && check ? "Please Enter First Name" : null
              }
            />

            <TextField
              label="Last Name*"
              placeholder="Doe"
              onChange={(e) => changeHandler(e.target.value, "last_name")}
              error={!formData?.last_name && check}
              helperText={
                !formData?.last_name && check ? "Please Enter Last Name" : null
              }
            />

            <TextField
              type={"email"}
              placeholder="jhon.doe@gmail.com"
              label={"Email*"}
              onChange={(e) => changeHandler(e.target.value, "email")}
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

            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="xyz@123!"
              name="password"
              error={!formData?.password && check}
              helperText={
                !formData?.password && check ? "Please Enter Password" : null
              }
              onChange={(e) => changeHandler(e.target.value, "password")}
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
            <Box position={"relative"}>
              <TextField
                label="Confirm Password"
                type={"password"}
                placeholder="xyz@123!"
                name="confirmPassword"
                error={
                  (!formData?.confirmPassword && check) ||
                  (formData.password &&
                    formData.confirmPassword &&
                    formData.password != formData.confirmPassword)
                }
                helperText={
                  formData.password &&
                  formData.confirmPassword &&
                  formData.password != formData.confirmPassword
                    ? "Passwords do not match"
                    : !formData?.confirmPassword && check
                    ? "Please Enter Confirm-Password"
                    : null
                }
                onChange={(e) =>
                  changeHandler(e.target.value, "confirmPassword")
                }
                sx={{ width: "100%" }}
              />
            </Box>

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isDisabled}
              sx={{
                fontWeight: 600,
                background: "#5138ee",
              }}
            >
              Submit
            </Button>
          </Stack>
        </form>
      </Box>
    </StyledMainContainer>
  );
};

export default Signup;

const StyledMainContainer = styled(Box)`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

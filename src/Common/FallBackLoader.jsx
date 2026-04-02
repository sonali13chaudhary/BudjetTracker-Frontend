import { Box, styled, Typography } from "@mui/material";
import React from "react";
import loaderImg from "../Images/logo.png";

export const FallbackLoader = ({ message = "Please wait, loading..." }) => {
  return (
    <StyledLoader>
      <div class="loader">
        <img src={loaderImg} alt="budgetTracker" />
      </div>
      <Typography variant="subtitle1" textAlign={"center"}>
        {message}
      </Typography>
    </StyledLoader>
  );
};

const StyledLoader = styled(Box)`
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .loader {
    border: 4px solid #f3f3f3;
    border-top: 4px solid #eb1d73;
    border-radius: 50%;
    width: 80px;
    height: 80px;
    animation: spinloader 2s linear infinite;
    padding: 10px;
  }

  .loader img {
    height: 100%;
    width: 100%;
    object-fit: contain;
    animation: spinlogo 2s linear infinite;
  }

  @keyframes spinloader {
    0% {
      transform: rotate(0deg);
    }

    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spinlogo {
    0% {
      transform: rotate(360deg);
    }

    100% {
      transform: rotate(0deg);
    }
  }
`;

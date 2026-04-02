import React from "react";
import { Alert, Snackbar } from "@mui/material";
import { connect, useDispatch } from "react-redux";
import { handleToast } from "../Redux/toastSlice";

const Toast = ({ data }) => {
  const dispatch = useDispatch();
  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    dispatch(handleToast({ open: false, type: "", message: "" }));
  };
  return (
    <Snackbar
      open={data.open}
      autoHideDuration={4000}
      onClose={handleClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <Alert onClose={handleClose} severity={data.type} sx={{ width: "100%" }}>
        {data.message}
      </Alert>
    </Snackbar>
  );
};

export default connect((state) => ({
  data: state.toast,
}))(Toast);

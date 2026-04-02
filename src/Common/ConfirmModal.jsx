import React from "react";
import {
  Box,
  Button,
  Dialog,
  Slide,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";

export const ConfirmModal = ({
  openDialog = false,
  setOpenDialog = () => {},
  title = "",
  description = "",
  caption = "",
  onConfirm = () => {},
  onClose = () => {},
  yesText = "Yes",
  noText = "No",
}) => {
  const { palette } = useTheme();
  const handleClick = () => {
    setOpenDialog(false);
    onConfirm();
  };
  const handleNoClick = () => {
    setOpenDialog(false);
    onClose();
  };
  return (
    <Dialog
      open={openDialog}
      TransitionComponent={Transition}
      keepMounted
      onClose={() => setOpenDialog(false)}
      aria-describedby="alert-dialog-slide-description"
      sx={{ zIndex: 10000 }}
    >
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        gap={1}
        sx={{ p: 6 }}
      >
        <Typography variant="h4">{title}</Typography>
        <Typography
          sx={{
            fontSize: "15px",
            color: palette?.mode === "dark" ? "#fff" : "#969191",
          }}
        >
          {description}
        </Typography>
        <Typography
          variant="caption"
          sx={{ color: palette?.mode === "dark" ? "#fff" : "#969191" }}
        >
          {caption}
        </Typography>
        <Stack direction="row" gap={1} sx={{ mt: 1 }}>
          <Button variant="contained" onClick={handleClick}>
            {yesText}
          </Button>
          {palette?.mode === "light" ? (
            <Button
              variant={"outlined"}
              color="dark"
              onClick={() => setOpenDialog(false)}
            >
              {noText}
            </Button>
          ) : (
            <Button variant={"outlined"} color="dark" onClick={handleNoClick}>
              {noText}
            </Button>
          )}
        </Stack>
      </Box>
    </Dialog>
  );
};

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

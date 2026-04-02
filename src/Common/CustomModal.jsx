import React from "react";
import { Box, Divider, Modal, Typography } from "@mui/material";

const style = {
  overflow: "auto",
  maxHeight: "95vh",
  position: "absolute",
  top: "20%",
  left: "50%",
  transform: "translate(-50%, -20%)",
  width: 400,
  backgroundColor: "rgb(255, 255, 255)",
  boxShadow: "rgb(106, 113, 153) 0px 0px 2px",
  p: "16px 32px",
  borderRadius: 1,
};

const closeStyle = {
  fontSize: "18px",
  position: "absolute",
  right: "16px",
  top: "8px",
  cursor: "pointer",
};
export const CustomModal = ({
  open = false,
  setOpen = () => {},
  onClose = () => {},
  children,
  title = null,
  width = 400,
}) => {
  return (
    <div>
      <Modal
        open={open}
        onClose={() => {
          setOpen(false);
          onClose();
        }}
      >
        <Box sx={{ ...style, width }}>
          <Typography component="div" sx={closeStyle} onClick={onClose}>
            X
          </Typography>

          {title ? (
            <>
              <Box display="flex" justifyContent="space-between">
                <Typography variant="h4" sx={{ fontWeight: 500 }}>
                  {title}
                </Typography>
              </Box>

              <Divider sx={{ mt: 1.5 }} />
            </>
          ) : null}

          <Box sx={{ mt: 2 }}>{children}</Box>
        </Box>
      </Modal>
    </div>
  );
};

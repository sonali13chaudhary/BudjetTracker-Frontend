import React, { useState } from "react";
import { Tooltip, Button, Stack } from "@mui/material";
import {
  BorderColorOutlined,
  VisibilityOutlined,
  DeleteTwoTone,
} from "@mui/icons-material";
import { ConfirmModal } from "./ConfirmModal";

export const ActionButton = ({
  disableEdit = false,
  disableView = false,
  disableDelete = false,
  onEdit = () => {},
  onView = () => {},
  onDelete = () => {},
  confirm = true,
  viewEdit = true,
  viewDelete = true,
  assign = false,
  view = true,
  deleteTitle = "Delete",
  editTitle = "Edit",
  viewTitle = "View",
  ViewIcon = VisibilityOutlined,
  DeleteIcon = DeleteTwoTone,
  EditIcon = BorderColorOutlined,
  confirmTitle = "Confirm to Delete",
  confirmDescription = "Are you sure you want to delete this?",
  viewColor = "primary",
  editColor = "primary",
  deleteColor = "primary",
}) => {
  const [openDialog, setOpenDialog] = useState(false);
  const onConfirm = () => {
    setOpenDialog(false);
    onDelete();
  };
  return (
    <>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        gap={assign ? "auto" : 2}
      >
        {viewEdit && (
          <Tooltip arrow placement="bottom" title={editTitle}>
            <Button
              variant="text"
              sx={buttonStyles}
              onClick={onEdit}
              disabled={disableEdit}
              color={editColor}
            >
              <EditIcon sx={{ fontSize: "16px", color: "green" }} />
            </Button>
          </Tooltip>
        )}

        {view && (
          <Tooltip arrow placement="bottom" title={viewTitle}>
            <Button
              variant="text"
              sx={buttonStyles}
              onClick={onView}
              disabled={disableView}
              color={viewColor}
            >
              <ViewIcon sx={{ fontSize: "16px" }} />
            </Button>
          </Tooltip>
        )}

        {viewDelete && (
          <Tooltip arrow placement="bottom" title={deleteTitle}>
            <Button
              variant="text"
              sx={buttonStyles}
              onClick={confirm ? () => setOpenDialog(true) : onDelete}
              disabled={disableDelete}
              color={deleteColor}
            >
              <DeleteIcon fontSize="small" sx={{ color: "red" }} />
            </Button>
          </Tooltip>
        )}
      </Stack>

      <ConfirmModal
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        title={confirmTitle}
        description={confirmDescription}
        onConfirm={onConfirm}
      />
    </>
  );
};
const buttonStyles = {
  p: "5px",
  minWidth: "27px",
};

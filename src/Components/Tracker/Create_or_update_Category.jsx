import React, { useState, useEffect } from "react";
import {
  Grid,
  TextField,
  Divider,
  Button,
  Stack,
  MenuItem,
  Box,
} from "@mui/material";
import { CustomModal } from "../../Common/CustomModal";
import {
  useAddCategoriesMutation,
  useUpdateCategoriesMutation,
} from "../../Redux/services/BudgetTrackerApi";
import { iconList } from "./dataUtils";


export default function Create_or_update_Category({
  category,
  close,
  useDetail,
  getCategories,
}) {
  const [addApi] = useAddCategoriesMutation();
  const [updateApi] = useUpdateCategoriesMutation();
  const [check, setCheck] = useState(false);
  const [categoryValue, setCategoryValue] = useState({
    name: null,
    type: null,
    color: "#012425",
    icon:iconList?.[0]?.name,
  });

  const changeHandler = (value, key) => {
    setCategoryValue((prevFormData) => ({
      ...prevFormData,
      [key]: value,
    }));
  };

  const submitForm = async () => {
    if (!categoryValue.name || !categoryValue.type || !categoryValue.icon) {
      setCheck(true);
      return;
    }
    setCheck(false);
    const apiToCall = category?.data?.id ? updateApi : addApi;
    const response = await apiToCall({
      id: category?.data?.id,
      user: useDetail.id,
      name: categoryValue.name,
      type: categoryValue.type,
      icon: categoryValue.icon,
      color: categoryValue.color,
    });

    const { data } = response;
    if (data) {
      close();
      getCategories();
    }
  };

  useEffect(() => {
    if (category.data) {
      setCategoryValue({
        name: category?.data?.name,
        type: category?.data?.type,
        color: category?.data?.color,
        icon: category?.data?.icon,
      });
    }
  }, [category.data]);

  return (
    <CustomModal
      open={category.flag}
      onClose={close}
      title={(category?.data ? "Update " : "Create ") + "Category"}
      width={800}
    >
      <Grid container spacing={2}>
        <Box sx={{ width: "25%" }}>
          <TextField
            label="Name*"
            sx={{ minWidth: "100%" }}
            value={categoryValue.name}
            onChange={(e) => changeHandler(e.target.value, "name")}
            error={!categoryValue.name && check}
            helperText={
              !categoryValue.name && check ? "Please Enter Name" : null
            }
          />
        </Box>

        <Box sx={{ width: "20%" }}>
          <TextField
            select
            sx={{ minWidth: "100%" }}
            label="Type*"
            value={categoryValue.type}
            onChange={(e) => changeHandler(e.target.value, "type")}
            error={!categoryValue.type && check}
            helperText={
              !categoryValue.type && check ? "Please Select Type" : null
            }
          >
            <MenuItem value="Income">Income</MenuItem>
            <MenuItem value="Expense">Expense</MenuItem>
          </TextField>
        </Box>

        <Box sx={{ width: "25%" }}>
          <TextField
            select
            sx={{ minWidth: "100%", marginBottom: 2 }}
            label="Icon*"
            value={categoryValue.icon}
            onChange={(e) => changeHandler(e.target.value, "icon")}
            error={!categoryValue.icon && check}
            helperText={
              !categoryValue.icon && check ? "Please Select an Icon" : null
            }
          >
            {iconList.map((icon) => {
              const IconComp = icon.IconComponent;
              return (
                <MenuItem key={icon.name} value={icon.name}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <IconComp style={{ marginRight: 8 }} />
                    <span>{icon.name}</span>
                  </div>
                </MenuItem>
              );
            })}
          </TextField>
        </Box>

        <Box sx={{ width: "20%" }}>
          <TextField
            label="Color"
            type="color"
            sx={{ minWidth: "100%" }}
            value={categoryValue.color}
            onChange={(e) => changeHandler(e.target.value, "color")}
            InputLabelProps={{ shrink: true }}
          />
        </Box>
      </Grid>
      <Divider sx={{ mt: 3 }} />
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="flex-end"
        sx={{ mt: 3 }}
      >
        <Button variant="contained" onClick={submitForm}>
          Save
        </Button>
      </Stack>
    </CustomModal>
  );
}

import React, { useState, useEffect } from "react";
import { Grid, TextField, Divider, Button, Stack, Box } from "@mui/material";
import { CustomModal } from "../../Common/CustomModal";
import {
  useAddBudgetsMutation,
  useUpdateBudgetMutation,
} from "../../Redux/services/BudgetTrackerApi";

export default function Create_or_Update_Budget({
  monthly_budget,
  close,
  useDetail,
  getBudget,
}) {
  const [addApi] = useAddBudgetsMutation();
  const [updateApi] = useUpdateBudgetMutation();
  const [check, setCheck] = useState(false);

  const [budgetValue, setBudgetValue] = useState({
    month: "",
    budget: "",
  });

  const changeHandler = (value, key) => {
    setBudgetValue((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const submitForm = async () => {
    if (!budgetValue.month || !budgetValue.budget) {
      setCheck(true);
      return;
    }

    setCheck(false);

    const apiToCall = monthly_budget?.data?.id ? updateApi : addApi;

    const response = await apiToCall({
      id: monthly_budget?.data?.id,
      user: useDetail.id,
      month: budgetValue.month,
      total_budget_amount: budgetValue.budget,
    });

    const { data } = response;
    if (data) {
      close();
      getBudget();
    }
  };

  useEffect(() => {
    if (monthly_budget.data) {
      setBudgetValue({
        month: monthly_budget.data.month || "",
        budget: monthly_budget.data.total_budget_amount || "",
      });
    }
  }, [monthly_budget.data]);

  return (
    <CustomModal
      open={monthly_budget.flag}
      onClose={close}
      title={(monthly_budget?.data ? "Update " : "Create ") + "Monthly Budget"}
      width={500}
    >
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TextField
            label="Month*"
            type="month"
            sx={{ width: "100%" }}
            value={budgetValue.month}
            onChange={(e) => changeHandler(e.target.value, "month")}
            error={!budgetValue.month && check}
            helperText={
              !budgetValue.month && check ? "Please select a month" : null
            }
            InputLabelProps={{
              shrink: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Budget*"
            type="number"
            sx={{ width: "100%" }}
            value={budgetValue.budget}
            onChange={(e) => changeHandler(e.target.value, "budget")}
            error={!budgetValue.budget && check}
            helperText={
              !budgetValue.budget && check ? "Please enter a budget amount" : null
            }
          />
        </Grid>
      </Grid>

      <Divider sx={{ mt: 3 }} />

      <Stack direction="row" justifyContent="flex-end" sx={{ mt: 3 }}>
        <Button variant="contained" onClick={submitForm}>
          Save
        </Button>
      </Stack>
    </CustomModal>
  );
}

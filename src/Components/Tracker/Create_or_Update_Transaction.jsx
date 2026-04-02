import React, { useState, useEffect } from "react";
import {
  Grid,
  Box,
  TextField,
  MenuItem,
  Divider,
  Stack,
  Button,
} from "@mui/material";
import { CustomModal } from "../../Common/CustomModal";
import {
  useAddTransactionMutation,
  useUpdateTransactionMutation,
} from "../../Redux/services/BudgetTrackerApi";

export default function Create_or_Update_Transaction({
  transaction,
  close,
  allCategory,
  useDetail,
  getTransaction,
}) {
  const [addApi] = useAddTransactionMutation();
  const [updateApi] = useUpdateTransactionMutation();
  const [check, setCheck] = useState(false);

  const [transactionValue, setTransactionValue] = useState({
    type: "",
    amount: "",
    category_id: "",
    date: "",
    description: "",
  });

  const changeHandler = (value, key) => {
    setTransactionValue((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const submitForm = async () => {
    if (
      !transactionValue.type ||
      !transactionValue.amount ||
      !transactionValue.category_id ||
      !transactionValue.date
    ) {
      setCheck(true);
      return;
    } else {
      setCheck(false);

      const apiToCall = transaction?.data?.id ? updateApi : addApi;
      const response = await apiToCall({
        id: transaction?.data?.id,
        user: useDetail.id,
        type: transactionValue.type,
        amount: transactionValue.amount,
        category: transactionValue.category_id,
        date: transactionValue.date,
        description: transactionValue.description,
      });

      const { data } = response;
      if (data) {
        close();
        getTransaction();
      }
    }
  };

  useEffect(() => {
    if (transaction.data) {
      setTransactionValue({
        type: transaction.data.type,
        amount: transaction.data.amount,
        category_id: transaction.data.category,
        date: new Date(transaction.data.date).toISOString().slice(0, 16),
        description: transaction.data.description,
      });
    }
  }, [transaction.data]);

  return (
    <CustomModal
      open={transaction.flag}
      onClose={close}
      title={(transaction?.data ? "Update " : "Create ") + "Transaction"}
      width={850}
    >
      <Grid container spacing={2}>
        <Box sx={{ width: "20%" }}>
          <TextField
            select
            label="Type*"
            sx={{ minWidth: "100%" }}
            value={transactionValue.type}
            onChange={(e) => changeHandler(e.target.value, "type")}
            error={!transactionValue.type && check}
            helperText={
              !transactionValue.type && check ? "Please Select Type" : null
            }
          >
            <MenuItem value="Income">Income</MenuItem>
            <MenuItem value="Expense">Expense</MenuItem>
          </TextField>
        </Box>

        <Box sx={{ width: "22%" }}>
          <TextField
            label="Amount*"
            type="number"
            sx={{ minWidth: "100%" }}
            value={transactionValue.amount}
            onChange={(e) => changeHandler(e.target.value, "amount")}
            error={!transactionValue.amount && check}
            helperText={
              !transactionValue.amount && check ? "Please Enter Amount" : null
            }
          />
        </Box>

        <Box sx={{ width: "22%" }}>
          <TextField
            select
            label="Category*"
            sx={{ minWidth: "100%" }}
            value={transactionValue.category_id}
            onChange={(e) => changeHandler(e.target.value, "category_id")}
            error={!transactionValue.category_id && check}
            helperText={
              !transactionValue.category_id && check
                ? "Please Select Category"
                : null
            }
          >
            {allCategory?.map((cat) => (
              <MenuItem key={cat.id} value={cat.id}>
                {cat?.name}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Box sx={{ width: "20%" }}>
          <TextField
            label="Date & Time*"
            type="datetime-local"
            sx={{ minWidth: "100%" }}
            value={transactionValue.date}
            onChange={(e) => changeHandler(e.target.value, "date")}
            InputLabelProps={{ shrink: true }}
            error={!transactionValue.date && check}
            helperText={
              !transactionValue.date && check
                ? "Please Select Date & Time"
                : null
            }
          />
        </Box>

        <Box sx={{ width: "100%", mt: 2 }}>
          <TextField
            label="Description (optional)"
            multiline
            rows={2}
            sx={{ width: "100%" }}
            value={transactionValue.description}
            onChange={(e) => changeHandler(e.target.value, "description")}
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

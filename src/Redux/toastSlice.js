import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  open: false,
  type: "success",
  message: "", 
};

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    handleToast(state, action) {
      state.open = action.payload.open;
      state.type = action.payload.type;
      state.message = action.payload.message;
    },
  },
});

export const { handleToast } = toastSlice.actions;

export default toastSlice.reducer;

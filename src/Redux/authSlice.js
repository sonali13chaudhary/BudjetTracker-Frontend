import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  user: null,
  accessToken: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    userAuthentication(state, action) {
      state.isAuthenticated = action.payload.loggedIn;
      state.user = action.payload.data.user;
      state.accessToken = action.payload.data.token;
    },

    logout(state) {
      state.isAuthenticated = false;
      state.user = null;
      state.accessToken = null;
    },
  },
});

export const { userAuthentication, logout } = authSlice.actions;

export default authSlice.reducer;

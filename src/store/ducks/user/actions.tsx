import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { IUser } from "../../../shared/api/types";

interface UserState {
  currentUser: IUser | null;
}

const initialState: UserState = {
  currentUser: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<IUser>) {
      state.currentUser = action.payload;
    },
    deleteUser(state) {
      state.currentUser = null;
    },
  },
});

export const { setUser, deleteUser } = userSlice.actions;

export default userSlice.reducer;

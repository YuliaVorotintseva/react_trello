import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserProps } from "../../shared/api/types"

interface UserState {
    currentUser: UserProps | null;
}

const initialState: UserState = {
    currentUser: null
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<UserProps>) {
            state.currentUser = action.payload;
        },
        deleteUser(state) {
            state.currentUser = null;
        }
    }
})

export const { setUser, deleteUser } = userSlice.actions;

export default userSlice.reducer;
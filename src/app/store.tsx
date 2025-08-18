import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import userReducer from "./reducers/userSlice";
import boardReducer from "./reducers/boardSlice";

const userPersistConfig = {
    key: "user",
    storage
}

const boardPersistConfig = {
    key: "board",
    storage
}

export const store = configureStore({
    reducer: {
        user: persistReducer(userPersistConfig, userReducer),
        board: persistReducer(boardPersistConfig, boardReducer)
    }
})

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import userReducer from "./userSlice";
import conversationReducer from "./conversationSlice";
import { configureStore } from "@reduxjs/toolkit";
import messageReducher from "./messageSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    conversation: conversationReducer,
    message: messageReducher,
  },
});

import { createSlice } from "@reduxjs/toolkit";

const conversationSlice = createSlice({
  name: "conversation",
  initialState: {
    conversations: [],
    selectedConversation: null,
  },
  reducers: {
    addConversation: (state, action) => {
      state.conversations.unshift(action.payload);
    },
    setConversations: (state, action) => {
      state.conversations = action.payload;
    },
    setSelectedConversation: (state, action) => {
      state.selectedConversation = action.payload;
    },
  },
});

export const {
  addConversation,
  setConversations,
  setSelectedConversation,
} = conversationSlice.actions;
export default conversationSlice.reducer;

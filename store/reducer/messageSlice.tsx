import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Message = {
  id: number;
  user_id: string;
  message: string;
  email: string;
  created_at: string;
};

interface MessageState {
  messages: Message[];
  input: string;
}

const initialState: MessageState = {
  messages: [],
  input: "",
};

const messageSlice = createSlice({
  name: "message",
  initialState,
  reducers: {
    setMessages(state, action: PayloadAction<Message[]>) {
      state.messages = action.payload;
    },
    addMessage(state, action: PayloadAction<Message>) {
      state.messages.unshift(action.payload);
    },
    updateMessage(state, action: PayloadAction<Message>) {
      state.messages = state.messages.map((m) =>
        m.id === action.payload.id ? action.payload : m
      );
    },
    deleteMessage(state, action: PayloadAction<number>) {
      state.messages = state.messages.filter((m) => m.id !== action.payload);
    },
    setInput(state, action: PayloadAction<string>) {
      state.input = action.payload;
    },
    resetInput(state) {
      state.input = "";
    },
  },
});

export const {
  setMessages,
  addMessage,
  updateMessage,
  deleteMessage,
  setInput,
  resetInput,
} = messageSlice.actions;

export default messageSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import noteReducer from "./slices/noteReducer.js";
export const store = configureStore({
  reducer: {
    notes: noteReducer,
  },
});

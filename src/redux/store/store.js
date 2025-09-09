import { configureStore } from "@reduxjs/toolkit";
import matrixReducer from "../postSlice/postSlice";

export const store = configureStore({
  reducer: {
    matrix: matrixReducer,
  },
});

import { configureStore } from "@reduxjs/toolkit";
import recruitmentReducer from "../features/recruitment/recruitmentSlice";
import loggerMiddleware from "../middleware/loggerMiddleware";
export const store = configureStore({
  reducer: {
    recruitment: recruitmentReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware)
});

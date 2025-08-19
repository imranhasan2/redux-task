import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "../features/task/taskSlice";
const store = configureStore({
  reducer: {
    todo: taskReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export default store;

import { configureStore } from "@reduxjs/toolkit";
import subjectsReducer from "./slices/subjectsSlice";

const store = configureStore({
    reducer: {
        subjects: subjectsReducer,
    }
})

export default store
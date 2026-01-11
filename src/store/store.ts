import { combineReducers, configureStore } from "@reduxjs/toolkit";
import userReduser from "./reducers/UserSlice"
import { postAPI } from '../services/PostServices';

const rootReduser = combineReducers({
    userReduser,
    [postAPI.reducerPath]: postAPI.reducer
})

export const setupStore = () => {
    return configureStore({
        reducer: rootReduser,
        middleware: (getDefaultMiddleware) => 
            getDefaultMiddleware().concat(postAPI.middleware)
    })
}

export type RootState = ReturnType<typeof rootReduser>
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore["dispatch"]
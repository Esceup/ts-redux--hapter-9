import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IUser } from "../../models/IUsers";


interface UserState {
    users: IUser[];
    isLoadind: boolean;
    error: string | any;
}

const initialState: UserState = {
    users: [],
    isLoadind: true,
    error: '',
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
       usersFetching(state) {
        state.isLoadind = true
       },
       usersFetchingSuccess(state, action: PayloadAction<IUser[]>) {
        state.isLoadind = false;
        state.error = '';
        state.users = action.payload
       },
       usersFetchingError(state, action: PayloadAction<string>) {
        state.isLoadind = false
        state.error = action.payload
       }
    }
})

export default userSlice.reducer
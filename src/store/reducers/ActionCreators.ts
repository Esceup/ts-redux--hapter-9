
import type { AppDispatch } from "../store";
import type { IUser } from "../../models/IUsers";
import { userSlice } from "./UserSlice";
import usersData from '../../data/data.json';

export const fetchUsers = async(dispatch: AppDispatch) => {
    try {   
        dispatch(userSlice.actions.usersFetching())
        await new Promise(resolve => setTimeout(resolve, 1000))
        const users: IUser[] =  usersData.map(user => ({
            id: user.id,
            title: user.title,
            email: user.email
        }))
        
        dispatch(userSlice.actions.usersFetchingSuccess(users))
    } catch (error: any) {
        dispatch(userSlice.actions.usersFetchingError(error.message))
    }
}
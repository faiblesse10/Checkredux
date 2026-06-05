import { ADDTASK, CHANGEDONE, DELETETASK } from "./ActionTypes"

export const addTask=(payload)=>{
    return(
        {
            type : ADDTASK,
            payload
        }
    )
}

export const changeDone=(payload)=>{
    return(
        {
            type : CHANGEDONE,
            payload
        }
    )
}

export const deleteTask=(payload)=>{
    return(
        {
            type : DELETETASK,
            payload
        }
    )
}